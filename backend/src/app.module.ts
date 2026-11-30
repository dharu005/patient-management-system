import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module'; import { PatientsModule } from './patients/patients.module'; import { BillsModule } from './bills/bills.module'; import { PaymentsModule } from './payments/payments.module';
import { User } from './auth/user.entity'; import { Patient } from './patients/patient.entity'; import { Bill } from './bills/bill.entity'; import { Payment } from './payments/payment.entity';
@Module({imports:[ConfigModule.forRoot({isGlobal:true}),TypeOrmModule.forRoot({type:'postgres',url:process.env.DATABASE_URL,entities:[User,Patient,Bill,Payment],synchronize:true,autoLoadEntities:true}),AuthModule,PatientsModule,BillsModule,PaymentsModule]}) export class AppModule {}
