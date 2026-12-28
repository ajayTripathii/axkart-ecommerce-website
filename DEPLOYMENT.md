# AXKART Deployment Guide

## Required services

- MongoDB deployment with backups and network restrictions.
- Node.js 20+ runtime for `backend/`.
- Static hosting or a Node-capable host for `frontend/` and `admin/`.
- HTTPS in front of all public applications.

## Backend environment

Configure values from `backend/.env.example`. Required production values include `MONGO_URI`, `JWT_SECRET`, `JWT_REFRESH_SECRET`, `CORS_ORIGIN`, and `ADMIN_*` bootstrap values. Add Razorpay variables only when the merchant account is ready; `PAYMENT_WEBHOOK_SECRET` is required for `/api/payments/razorpay/webhook`. Never commit `.env` files.

## Local test setup

1. Copy `backend/.env.example` to `backend/.env` and set MongoDB plus two random JWT secrets.
2. Keep `PAYMENT_MODE=test` and add Razorpay **test** key ID and secret to exercise the checkout flow without live charges.
3. Run `npm ci` and `npm run seed` in `backend/`, then start the API with `npm run dev`.
4. Set `VITE_API_URL=http://localhost:5001` in both frontend and admin environment files, then run their Vite dev servers.
5. In development, OTP send endpoints return `testOtp` in the API response. In production, email requires `RESEND_API_KEY` / `EMAIL_FROM`; SMS requires `MSG91_AUTH_KEY` / `MSG91_TEMPLATE_ID`.

Razorpay test mode is enabled by `PAYMENT_MODE=test`; use test keys only. `PAYMENT_MODE=live` must only be enabled after the live webhook is registered and verified.

## Build and run

```powershell
cd backend
npm ci
npm start

cd ..\frontend
npm ci
npm run build

cd ..\admin
npm ci
npm run build
```

Serve the generated `frontend/dist` and `admin/dist` from their configured domains. Set `VITE_API_URL` at build time for both apps when the API is hosted on a separate domain. Copy the relevant `.env.example` values into the deployment environment and replace the local URL.

## Production controls

- Use a secrets manager, not checked-in credentials.
- Restrict `CORS_ORIGIN` to the exact customer/admin origins.
- Put the API behind TLS and a reverse proxy with request size limits.
- Enable MongoDB backups, monitoring, and least-privilege database users.
- Run the admin bootstrap once, then remove bootstrap credentials from the runtime environment.
- Configure Razorpay webhook verification before enabling online payment capture.
- Set `PAYMENT_MODE=live`, valid Razorpay key/secret values, and `PAYMENT_WEBHOOK_SECRET` only after webhook testing is complete.
- Add an external error tracker, log retention, health monitoring, and a rollback strategy.

## Known external prerequisites

Razorpay online payments require valid merchant credentials and webhook configuration. Cloudinary requires valid upload credentials if cloud image storage is enabled. These integrations must not be represented as operational until configured and tested in the target environment.
