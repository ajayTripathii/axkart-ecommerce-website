# AXKART

AXKART is a three-application e-commerce platform:

- `frontend/` - preserved customer storefront.
- `backend/` - central Express/MongoDB API and Socket.IO server.
- `admin/` - independent React/Vite administration application.

## Local development

1. Start MongoDB.
2. Copy `backend/.env.example` to `backend/.env` and set strong secrets.
3. From `backend/`: `npm install`, optionally `npm run seed`, then `npm run dev`.
4. From `frontend/`: `npm install`, then `npm run dev`.
5. From `admin/`: `npm install`, then `npm run dev`.
6. Create the first administrator with `npm run bootstrap-admin` from `backend/` after setting `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `ADMIN_PHONE`.

Default ports are backend `5001`, customer `5199`, and admin `5174`.

## Verification

- `cd frontend && npm run build`
- `cd admin && npm run build`
- Start the backend, then `cd backend && npm run test:smoke`

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) and [DEPLOYMENT.md](./DEPLOYMENT.md) for the current API and deployment status.


## Online deployment

See [DEPLOY_ONLINE.md](./DEPLOY_ONLINE.md) for Vercel + Render + MongoDB Atlas test-mode deployment.
