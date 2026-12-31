# KrishiHaat

KrishiHaat is a farm-to-home harvest pre-order platform for Bangladesh. Verified farmer groups list an upcoming harvest, and city buyers pre-order it by the kg before it is picked. Farmers know the demand early, and buyers get traceable produce at a fair price.

## Live site

- Client: https://krishihaat-two.vercel.app
- Server: https://krishihaat-backend-ten.vercel.app
- Client repository: https://github.com/muhtasim4you/KrishiHaat
- Server repository: https://github.com/muhtasim4you/KrishiHaat-Backend

## Test accounts

| Role | Email | Password |
| --- | --- | --- |
| Admin | _add before submitting_ | _add before submitting_ |
| Operator (verified) | rahim.operator@example.com | _add before submitting_ |
| Buyer | mina.buyer@example.com | _add before submitting_ |

Stripe runs in test mode. Pay with card `4242 4242 4242 4242`, any future expiry date and any CVC.

## Key features

- Email/password and Google login with BetterAuth, and three roles: buyer, operator and admin
- Operators must be verified by an admin before they can create or manage batches
- Harvest search, category and district filters, sorting and pagination, all on the server and kept in the URL
- Pre-orders with a live price summary and Stripe Checkout, validated on the server
- Stock drops only after a validated payment, with an atomic update that prevents overselling
- Batch status flow (open, dispatched, delivered or cancelled) that updates every order of the batch
- Buyer, operator and admin dashboards with statistics from MongoDB aggregation
- Loading, empty, error and 404 states, toasts and confirmation dialogs

## AI feature: Harvest Assistant

Buyers open the assistant from **AI Assistant** in the navbar or the chat button on any page. They can ask questions such as "I need 10 kg of mango in Dhaka this month", in Bangla or English. The Express server sends Google Gemini the question together with the current open batches and crop list, so it recommends real harvests, prices and dates. The Gemini API key stays on the server.

## Run locally

```bash
npm install
npm run dev
```

Create a `.env` file:

| Variable | Purpose |
| --- | --- |
| `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` | BetterAuth secret and the client URL |
| `MONGODB_URI`, `MONGODB_DB_NAME` | Database used by BetterAuth |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google login |
| `NEXT_PUBLIC_APP_URL` | Client URL |
| `NEXT_PUBLIC_API_URL` | Express server URL |
| `NEXT_PUBLIC_IMGBB_API_KEY` | Optional, enables image uploads through ImgBB |

## Packages

Next.js, React, BetterAuth, `@better-auth/mongo-adapter`, MongoDB, Tailwind CSS, HeroUI styles, Framer Motion, Recharts, Sonner and Lucide React.
