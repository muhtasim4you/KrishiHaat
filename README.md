# KrishiHaat

KrishiHaat is a farm-to-home harvest pre-order platform for verified farmer groups and city buyers. Buyers reserve upcoming produce in kilograms, operators manage harvest batches and fulfilment, and admins manage crops and users.

## Live deployment

Add the deployed frontend URL here after deployment.

## Key features

- Responsive public marketplace with harvest search, category/district filters and pagination UI
- Batch details, live price summary and Stripe-ready pre-order flow
- BetterAuth email/password and Google login
- Buyer, operator and admin dashboard layouts
- Operator verification and batch management screens
- Admin crop, user, batch and transaction management screens
- Gemini-ready AI harvest assistant UI
- Loading, 404 and Stripe success/fail/cancel states
- Sonner toasts and role-specific mock/demo data for frontend development

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` - start Next.js development mode
- `npm run build` - create a production build
- `npm run lint` - run ESLint
- `npm run start` - start the production server

## Environment variables

Copy `.env.example` to `.env.local` for client variables and keep server secrets in `.env`. Never commit real credentials.

## Payment

The frontend uses a Stripe-ready checkout contract. SSLCommerz was replaced by Stripe for this implementation. The Express backend should create Stripe Checkout sessions from server-calculated order totals and expose success/cancel webhook handling.

## Backend API handoff

Set `NEXT_PUBLIC_API_URL` to the Express API origin. The frontend’s API helper obtains a BetterAuth JWT from `/api/auth/token` and sends protected calls as `Authorization: Bearer <token>`.

- `GET /api/batches?search=&category=&district=&sort=&page=&limit=&availableOnly=` returns `{ batches, total, page, totalPages }`. Set `availableOnly=true` to exclude batches with no remaining stock; the homepage requests six soonest available batches.
- `GET /api/batches/:id` returns a batch.
- `POST /api/orders` accepts `{ batchId, quantityKg, buyerPhone, deliveryDistrict, deliveryAddress }` and returns a Stripe `checkoutUrl`; amount and availability must be recalculated on the server.
- `GET /api/payments/stripe/session?session_id=` returns the verified order after the Stripe webhook confirms payment.
- `POST /api/ai/assistant` accepts `{ message }` and returns `{ answer }`; Gemini credentials remain on the server.
- Buyer: `GET /api/orders/my`, `GET /api/payments/my`.
- Operator: `GET /api/operator/stats`, `GET /api/batches/my`, `POST /api/batches`, `PATCH /api/batches/:id`, `DELETE /api/batches/:id`, `PATCH /api/batches/:id/status`, `GET /api/batches/:id/orders`.
- Admin: `GET/POST /api/crops`, `PATCH/DELETE /api/crops/:id`, `GET /api/admin/users`, `PATCH /api/admin/users/:id/verify`, `GET /api/admin/batches`, `GET /api/admin/payments`, `GET /api/admin/stats`.

Local sample data is only a frontend preview; real operations require these backend endpoints.

## Packages

- Next.js 16 / React 19
- BetterAuth and MongoDB adapter
- Tailwind CSS / HeroUI styles
- Framer Motion
- Recharts
- Sonner
- Lucide React
