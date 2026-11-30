/**import { Module } from '@nestjs/common'; import { TypeOrmModule } from '@nestjs/typeorm'; import { JwtModule } from '@nestjs/jwt'; import { Payment } from './payment.entity'; import { Bill } from '../bills/bill.entity'; import { PaymentsController } from './payments.controller'; import { PaymentsService } from './payments.service';
@Module({imports:[TypeOrmModule.forFeature([Payment,Bill]),JwtModule.register({secret:process.env.JWT_SECRET||'dev_only_change_me'})],controllers:[PaymentsController],providers:[PaymentsService]}) export class PaymentsModule {}
**/

import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';

import { Payment } from './payment.entity';
import { Bill } from '../bills/bill.entity';
import { PaymentsController } from './payments.controller';
import { PaymentsService } from './payments.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Payment, Bill]),
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'dev_only_change_me',
    }),
  ],
  controllers: [PaymentsController],
  providers: [PaymentsService],
})
export class PaymentsModule {}
