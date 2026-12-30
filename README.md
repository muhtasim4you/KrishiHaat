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

## Packages

- Next.js 16 / React 19
- BetterAuth and MongoDB adapter
- Tailwind CSS / HeroUI styles
- Framer Motion
- Recharts
- Sonner
- Lucide React
