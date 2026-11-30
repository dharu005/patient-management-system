CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
-- NestJS TypeORM synchronize:true creates these tables from entities in development.
-- Production: use TypeORM migrations instead of synchronize:true.
-- Relationships: bills.patientId -> patients.id; payments.billId -> bills.id.
