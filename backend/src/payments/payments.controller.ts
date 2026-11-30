/**import { Body,Controller,Get,Param,Post,UseGuards } from '@nestjs/common'; import { JwtAuthGuard } from '../common/jwt-auth.guard'; import { PaymentsService } from './payments.service';
@Controller('payments') @UseGuards(JwtAuthGuard) export class PaymentsController {constructor(private service:PaymentsService){} @Post('order') order(@Body('billId') billId:string){return this.service.createOrder(billId);} @Post('verify') verify(@Body() d:any){return this.service.verify(d);} @Get() all(){return this.service.all();} @Get('bill/:id') byBill(@Param('id') id:string){return this.service.byBill(id);} }
**/
/** 
import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { PaymentsService } from './payments.service';

@Controller('payments')
@UseGuards(JwtAuthGuard)
export class PaymentsController {
  constructor(private readonly service: PaymentsService) {}

  @Post('order')
  order(@Body('billId') billId: string) {
    return this.service.createOrder(billId);
  }

  @Post('verify')
  verify(@Body() data: any) {
    return this.service.verify(data);
  }

  @Get()
  all() {
    return this.service.all();
  }

  @Get('bill/:id')
  byBill(@Param('id') id: string) {
    return this.service.byBill(id);
  }
}
**/

import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';

import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { PaymentsService } from './payments.service';

@Controller('payments')
@UseGuards(JwtAuthGuard)
export class PaymentsController {
  constructor(private readonly service: PaymentsService) {}

  @Post('order')
  order(@Body('billId') billId: string) {
    return this.service.createOrder(billId);
  }

  @Post('verify')
  verify(@Body() data: any) {
    return this.service.verify(data);
  }

  // Mock payment API
  @Post('mock')
  mockPayment(
    @Body('billId') billId: string,
    @Body('result') result: string,
  ) {
    return this.service.mockPayment(billId, result);
  }

  @Get()
  all() {
    return this.service.all();
  }

  @Get('bill/:id')
  byBill(@Param('id') id: string) {
    return this.service.byBill(id);
  }
}
