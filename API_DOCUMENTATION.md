# AXKART API Documentation

Base URL: `http://localhost:5001`

## Current implemented endpoints

### Health

- `GET /api/health` - returns API and MongoDB connection state.

### Authentication

- `POST /api/auth/register` - create a customer account.
- `POST /api/auth/login` - authenticate with email or phone and password.
- `GET /api/auth/me` - return the authenticated safe user payload. Requires `Authorization: Bearer <token>`.
- `PUT /api/auth/profile` - update name, email, or language. Requires authentication.

### Products

- `GET /api/products?cat=&q=&brand=&sort=&limit=` - list products with basic filtering/sorting.
- `GET /api/products/:id` - retrieve one product by numeric product ID.

### Cart

- `GET /api/cart` - retrieve the authenticated user's cart state.
- `PUT /api/cart` - replace cart collections. Product identity, pricing, stock and catalogue fields are re-read from MongoDB before persistence.
- `POST /api/cart/items` - add a product line.
- `DELETE /api/cart/items/:productId` - remove a product line.
- `DELETE /api/cart` - clear cart items.

### Addresses

- `GET /api/addresses`
- `POST /api/addresses`
- `PATCH /api/addresses/:id/default`
- `DELETE /api/addresses/:id`

### Orders

- `GET /api/orders`
- `GET /api/orders/:orderId`
- `POST /api/orders`
- `PATCH /api/orders/:orderId/cancel`

### Rewards

- `GET /api/rewards`
- `POST /api/rewards/redeem`

### Admin

All admin endpoints require `Authorization: Bearer <token>` for a user whose persisted role is `admin`, `super_admin`, or `staff`.

- `GET /api/admin/dashboard` - live product, customer, order, revenue, pending-order, and low-stock metrics plus recent orders.
- `GET /api/admin/products?page=&limit=&q=` - paginated product list.
- `POST /api/admin/products` - create a product.
- `PATCH /api/admin/products/:id` - update a product.
- `DELETE /api/admin/products/:id` - delete a product.
- `GET /api/admin/orders` - recent orders for administration.
- `PATCH /api/admin/orders/:orderId/status` - update an order status from the current allowed status set.
- `GET /api/admin/customers` - customer list without password hashes.

### Commerce extensions

- `GET /api/categories` - active categories.
- `POST /api/categories`, `PATCH /api/categories/:id`, `DELETE /api/categories/:id` - admin category management.
- `POST /api/coupons/validate` - validate a persisted coupon against a subtotal.
- `GET /api/reviews/:productId`, `POST /api/reviews` - approved review reads and authenticated submissions.
- `GET /api/notifications`, `PATCH /api/notifications/:id/read` - authenticated notification access.
- `POST /api/support`, `GET /api/support` - customer ticket creation/listing; staff can update ticket status.
- `POST /api/payments/razorpay/order` - creates a Razorpay order when live credentials are configured; otherwise returns a configuration error.
- `GET /api/payments/:orderId` - payment records for an owned order.

## Real-time events

Socket.IO connects with `{ auth: { token } }`. Authenticated users join their private `user:<id>` room. Current server events include `connection:ready`, `order:created`, and `order:updated`. REST remains authoritative.

## API status

The API is implemented for the current storefront and admin panel. Production launch still requires live Razorpay credentials/webhook configuration, deployment-specific CORS/API URLs, and end-to-end payment/inventory testing.



## OTP authentication

- `POST /api/otp/email/send` — body: `{ "email": "customer@example.com" }`
- `POST /api/otp/email/verify` — body: `{ "email": "customer@example.com", "otp": "123456" }`
- `POST /api/otp/sms/send` — body: `{ "phone": "9876543210" }`
- `POST /api/otp/sms/verify` — body: `{ "phone": "9876543210", "otp": "123456" }`

OTP codes expire after five minutes, are stored as hashes, and are limited to five verification attempts. Development mode returns `testOtp` in the send response for local testing. Production requires Resend email credentials or MSG91 credentials and does not return OTP values.
