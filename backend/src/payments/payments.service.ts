/**import { Injectable,BadRequestException,NotFoundException,ServiceUnavailableException } from '@nestjs/common'; import { InjectRepository } from '@nestjs/typeorm'; import { Repository } from 'typeorm'; import { createHmac,timingSafeEqual } from 'crypto'; import Razorpay from 'razorpay'; import { Payment } from './payment.entity'; import { Bill } from '../bills/bill.entity';
@Injectable() export class PaymentsService {constructor(@InjectRepository(Payment) private payments:Repository<Payment>,@InjectRepository(Bill) private bills:Repository<Bill>){}
async createOrder(billId:string){const bill=await this.bills.findOne({where:{id:billId}});if(!bill)throw new NotFoundException('Bill not found');if(bill.paymentStatus==='Paid')throw new BadRequestException('Bill already paid');const key=process.env.RAZORPAY_KEY_ID,secret=process.env.RAZORPAY_KEY_SECRET;if(!key||!secret)throw new ServiceUnavailableException('Configure Razorpay test keys in backend .env');const client=new Razorpay({key_id:key,key_secret:secret});const order=await client.orders.create({amount:Math.round(Number(bill.totalAmount)*100),currency:'INR',receipt:bill.id});const payment=await this.payments.save(this.payments.create({billId:bill.id,razorpayOrderId:order.id,amount:Number(bill.totalAmount),status:'Created'}));return {orderId:order.id,amount:order.amount,currency:order.currency,keyId:key,paymentRecordId:payment.id};}
async verify(d:any){const payment=await this.payments.findOne({where:{razorpayOrderId:d.razorpay_order_id}});if(!payment)throw new NotFoundException('Payment order not found');const secret=process.env.RAZORPAY_KEY_SECRET;if(!secret)throw new ServiceUnavailableException('Razorpay secret is not configured');const expected=createHmac('sha256',secret).update(`${d.razorpay_order_id}|${d.razorpay_payment_id}`).digest('hex');const a=Buffer.from(expected),b=Buffer.from(String(d.razorpay_signature||''));if(a.length!==b.length||!timingSafeEqual(a,b)){payment.status='Failed';await this.payments.save(payment);throw new BadRequestException('Invalid payment signature');}payment.razorpayPaymentId=d.razorpay_payment_id;payment.razorpaySignature=d.razorpay_signature;payment.status='Paid';await this.payments.manager.transaction(async manager=>{await manager.save(payment);await manager.update(Bill,{id:payment.billId},{paymentStatus:'Paid'});});return {message:'Payment verified',status:'Paid'};}
async all(){return this.payments.find({relations:['bill'],order:{createdAt:'DESC'}});} async byBill(id:string){const rows=await this.payments.find({where:{billId:id},order:{createdAt:'DESC'}});return rows;} }
**/

import {
  Injectable,
  BadRequestException,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { createHmac, timingSafeEqual } from 'crypto';
import Razorpay from 'razorpay';
import { Payment } from './payment.entity';
import { Bill } from '../bills/bill.entity';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment)
    private payments: Repository<Payment>,
    @InjectRepository(Bill)
    private bills: Repository<Bill>,
  ) {}

  // Existing Razorpay order creation
  async createOrder(billId: string) {
    const bill = await this.bills.findOne({ where: { id: billId } });

    if (!bill) throw new NotFoundException('Bill not found');
    if (bill.paymentStatus === 'Paid')
      throw new BadRequestException('Bill already paid');

    const key = process.env.RAZORPAY_KEY_ID;
    const secret = process.env.RAZORPAY_KEY_SECRET;

    if (!key || !secret)
      throw new ServiceUnavailableException(
        'Configure Razorpay test keys in backend .env',
      );

    const client = new Razorpay({
      key_id: key,
      key_secret: secret,
    });

    const order = await client.orders.create({
      amount: Math.round(Number(bill.totalAmount) * 100),
      currency: 'INR',
      receipt: bill.id,
    });

    const payment = await this.payments.save(
      this.payments.create({
        billId: bill.id,
        razorpayOrderId: order.id,
        amount: Number(bill.totalAmount),
        status: 'Created',
      }),
    );

    return {
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: key,
      paymentRecordId: payment.id,
    };
  }

  // Existing Razorpay payment verification
  async verify(d: any) {
    const payment = await this.payments.findOne({
      where: { razorpayOrderId: d.razorpay_order_id },
    });

    if (!payment)
      throw new NotFoundException('Payment order not found');

    const secret = process.env.RAZORPAY_KEY_SECRET;

    if (!secret)
      throw new ServiceUnavailableException(
        'Razorpay secret is not configured',
      );

    const expected = createHmac('sha256', secret)
      .update(`${d.razorpay_order_id}|${d.razorpay_payment_id}`)
      .digest('hex');

    const a = Buffer.from(expected);
    const b = Buffer.from(String(d.razorpay_signature || ''));

    if (a.length !== b.length || !timingSafeEqual(a, b)) {
      payment.status = 'Failed';
      await this.payments.save(payment);
      throw new BadRequestException('Invalid payment signature');
    }

    payment.razorpayPaymentId = d.razorpay_payment_id;
    payment.razorpaySignature = d.razorpay_signature;
    payment.status = 'Paid';

    await this.payments.manager.transaction(async (manager) => {
      await manager.save(payment);
      await manager.update(
        Bill,
        { id: payment.billId },
        { paymentStatus: 'Paid' },
      );
    });

    return { message: 'Payment verified', status: 'Paid' };
  }

  // NEW: Mock payment for project demonstration only
  async mockPayment(billId: string, result: string) {
    if (!['success', 'failure'].includes(result)) {
      throw new BadRequestException('Invalid payment result');
    }

    const bill = await this.bills.findOne({
      where: { id: billId },
    });

    if (!bill) throw new NotFoundException('Bill not found');

    if (bill.paymentStatus === 'Paid') {
      throw new BadRequestException('Bill already paid');
    }

    const isSuccess = result === 'success';

    const payment = this.payments.create({
      billId: bill.id,
      amount: Number(bill.totalAmount),
      status: isSuccess ? 'Paid' : 'Failed',
    });

    await this.payments.manager.transaction(async (manager) => {
      await manager.save(payment);

      if (isSuccess) {
        await manager.update(
          Bill,
          { id: bill.id },
          { paymentStatus: 'Paid' },
        );
      }
    });

    return {
      message: isSuccess
        ? 'Mock payment successful'
        : 'Mock payment failed',
      status: isSuccess ? 'Paid' : 'Failed',
    };
  }

  async all() {
    return this.payments.find({
      relations: ['bill'],
      order: { createdAt: 'DESC' },
    });
  }

  async byBill(id: string) {
    return this.payments.find({
      where: { billId: id },
      order: { createdAt: 'DESC' },
    });
  }
}
