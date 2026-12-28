# AXKART handover and readiness audit (26 Dec 2026)

## Included
- Customer storefront (`frontend/`), admin dashboard (`admin/`), and Express/MongoDB API (`backend/`).
- Existing customer auth, catalogue, cart, address, orders, admin, coupons/reviews/support/rewards and payment routes.
- Razorpay order creation and signature verification, webhook route, email/SMS OTP endpoints, and frontend email OTP login UI.
- Test-mode deployment configuration for Vercel (storefront + admin) and Render (API), plus MongoDB Atlas setup instructions.
- Backend startup can seed the product catalogue (`SEED_ON_STARTUP=true`) and create the initial super-admin from `ADMIN_*` variables. The hard-coded demo customer is not created unless `SEED_DEMO_DATA=true`.
- Online orders are marked `Pending Payment` until payment verification; successful verification confirms the order. Failed payment webhook restores reserved stock once.

## Deployment automation
- Vercel installs app dependencies during build; `frontend/vercel.json` and `admin/vercel.json` provide build/output/SPA rewrite settings.
- `render.yaml` deploys the API from the repository root using the backend package. No local `npm ci`, `npm run seed`, or `npm run bootstrap-admin` command is required for cloud deployment.
- Render Blueprint has `PAYMENT_MODE=test`, `SEED_ON_STARTUP=true`, and `OTP_TEST_MODE=true` defaults. The operator must still enter MongoDB, admin, CORS, and Razorpay test credentials.

## External credentials still required
- MongoDB Atlas connection URI and Atlas network access configuration.
- Render admin bootstrap email, 10-digit phone, and strong password.
- Razorpay test key ID (`rzp_test_...`) and key secret; webhook secret and webhook registration for webhook tests.
- Resend and MSG91 credentials/templates for real email/SMS OTP delivery.
- Actual Vercel domains in `CORS_ORIGIN` and `VITE_API_URL`.

## Known gaps / do not claim as complete
- Google OAuth is not configured.
- SMS OTP API exists but customer-facing SMS OTP login UI is not connected.
- Transactional order emails/SMS, password reset delivery, refund initiation UI, and full return/refund automation are not implemented or end-to-end verified.
- OTP_TEST_MODE exposes an OTP in the API response only when delivery credentials are absent. This is a staging-only testing feature; turn it off before production/live launch.
- A production build, live MongoDB run, Razorpay test transaction, and deployed browser QA have not been executed in this environment. Backend JavaScript syntax checks passed.

This package is a deployable test/staging baseline, not a certification that all live-commerce compliance, provider delivery, payment capture/refunds, security, or operational monitoring requirements have been satisfied.
