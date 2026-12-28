# AXKART test and launch checklist

## Cloud test deployment
Follow `DEPLOY_ONLINE.md`. Vercel and Render install dependencies during their cloud build, and the backend automatically seeds the product catalogue and bootstraps the first admin from environment variables. No local `npm ci`, `npm run seed`, or `npm run bootstrap-admin` is needed for this deployment flow.

## Test-mode environment
- `NODE_ENV=production`
- `PAYMENT_MODE=test`
- `PAYMENT_KEY_ID=rzp_test_...` and `PAYMENT_KEY_SECRET=...` (optional until Razorpay checkout testing)
- `OTP_TEST_MODE=true` only for the isolated staging/test deployment when provider credentials are not configured
- `SEED_ON_STARTUP=true`
- `SEED_DEMO_DATA=false`
- `MONGO_URI`, `JWT_SECRET`, `JWT_REFRESH_SECRET`, `CORS_ORIGIN`, and `ADMIN_*` configured in Render

## Before real production launch
- Replace test Razorpay credentials with live credentials only after a separate production review; configure and test webhook signatures.
- Set `OTP_TEST_MODE=false`; configure verified Resend sender and MSG91 DLT-approved template/sender.
- Add actual storefront/admin HTTPS origins to `CORS_ORIGIN` and API URL to both Vercel projects.
- Complete Google OAuth if desired, transactional notifications, refund/return workflow, backup/monitoring, security review, and end-to-end testing.

## Verification status
- Backend JavaScript syntax checks passed after the deployment changes.
- Full frontend/admin production builds and full npm tests were not run in this environment. No deployed site, live provider delivery, or Razorpay transaction is claimed as verified.
