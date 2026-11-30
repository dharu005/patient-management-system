# Patient Management System

Full-stack interview assignment starter: React + Redux Toolkit + NestJS + PostgreSQL + TypeORM + Razorpay test checkout.

## Demo login
- Email: `admin@demo.com`
- Password: `Admin@123`
- The backend creates this demo account on the first login. Change/remove this behavior before production.

## Prerequisites
Node.js 20+, npm, PostgreSQL. Create a database named `patient_management`.

## Run backend
```bash
cd backend
npm install
cp .env.example .env
# Edit DATABASE_URL, JWT_SECRET and Razorpay test credentials in .env
npm run start:dev
```
API base URL: `http://localhost:3000/api`.

## Run frontend (new terminal)
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Open the Vite URL printed in the terminal.

## Implemented
- Login with bcrypt password verification and JWT token.
- Protected patient, bill and payment APIs.
- Patient create/list/update/delete, name search and gender filter.
- Dashboard counts and paid/pending totals.
- Bill create/list and computed total.
- Razorpay order creation and server-side HMAC signature verification; successful verification updates payment and bill in a DB transaction.
- Redux Toolkit slices for auth, patients and billing; Axios bearer-token interceptor.

## Screenshots

### Login Page
![Login](screenshots/login.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Patients
![Patients](screenshots/patients.png)

### Billing
![Billing](screenshots/billing.png)

## API routes
All routes are prefixed with `/api`.
- `POST /auth/login` `{ "email":"admin@demo.com", "password":"Admin@123" }`
- `GET /patients?search=&gender=`; `GET /patients/:id`; `POST /patients`; `PATCH /patients/:id`; `DELETE /patients/:id`
- `GET /bills`; `GET /bills/:id`; `POST /bills`; `PATCH /bills/:id`; `DELETE /bills/:id`
- `POST /payments/order` `{ "billId":"..." }`; `POST /payments/verify` with Razorpay checkout response; `GET /payments`; `GET /payments/bill/:id`

## Razorpay setup
Create a Razorpay account and use TEST mode keys only. Put `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` in `backend/.env`. The secret is read only by NestJS. Never commit `.env`. The frontend receives only the public key ID from the backend order response. Test checkout requires a valid Razorpay test account and configured keys.

## Important notes before interview submission
- `synchronize:true` is enabled for quick local development; disable it and use migrations in production.
- Add rate limiting, stronger DTOs for every bill/payment input, ownership/role checks, audit logs, and Razorpay webhooks before production use.
- Payment failure/cancel handling and bill edit/delete UI can be extended; this is an interview MVP, not a production medical system.
- Patient email uniqueness is not enforced in this MVP. Add a unique index if required by the evaluator.
- Do not store real patient or health information in a demo deployment.
