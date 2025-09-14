## WhatsApp E‑commerce Bot (TypeScript)

A full mini‑shop inside WhatsApp: browse catalog, manage cart, pay with Stripe, create orders, and request support.

### Highlights
- **WhatsApp Cloud API** webhook verification and inbound message handling
- **Catalog, cart, orders** using Prisma + PostgreSQL
- **Stripe Checkout** session creation and (simplified) webhook processing
- **TypeScript**, structured logging, linting/formatting, and seed data

## Project Structure
```
src/
  app.ts                    Express app init and middleware
  server.ts                 HTTP server bootstrap
  config/
    env.ts                  Zod‑validated environment variables
  utils/
    logger.ts               Pino logger
    httpClient.ts           Axios instance
  clients/
    stripe.client.ts        Stripe SDK factory
    whatsapp.client.ts      WhatsApp Cloud API client
  controllers/
    checkout.controller.ts  Stripe checkout session handler
    webhook.controller.ts   WhatsApp inbound handler
  services/
    catalog.service.ts      Product listing/get
    cart.service.ts         Cart operations
    order.service.ts        Order creation/state
  middlewares/
    errorMiddleware.ts      Not‑found and error handler
  routes/
    index.ts                Route composition
    api.route.ts            API root
    health.route.ts         Health check
    webhook.route.ts        WhatsApp webhook (GET verify, POST receive)
    checkout.route.ts       Stripe checkout session
    stripe.route.ts         Stripe webhook (simplified)
prisma/
  schema.prisma             DB schema (PostgreSQL)
  seed.ts                   Seed products
.eslintrc.cjs, .prettierrc.json, tsconfig.json
```

## Requirements
- Node 18+
- PostgreSQL
- WhatsApp Cloud API app (token, verify token, phone number ID)
- Stripe account and secret key

## Environment Variables
Create a `.env` file in the project root:
```
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://user:pass@localhost:5432/whatsapp_shop

STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx

WHATSAPP_TOKEN=EAAG_xxx
WHATSAPP_VERIFY_TOKEN=some-verify-token
WHATSAPP_PHONE_NUMBER_ID=1234567890

APP_BASE_URL=http://localhost:3000
```

## Setup
1) Install dependencies
```
npm install
```

2) Generate Prisma client and run migrations
```
npx prisma generate
npx prisma migrate dev --name init
```

3) Seed sample products
```
npm run seed
```

4) Start the API (dev)
```
npm run dev
```

## WhatsApp Cloud API Configuration
1) Expose your local server (e.g., with ngrok)
```
ngrok http 3000
```

2) In Meta Developer Dashboard → WhatsApp → Configure Webhooks:
- Callback URL: `https://<your-ngrok-subdomain>/webhook/whatsapp`
- Verify Token: value of `WHATSAPP_VERIFY_TOKEN`

3) Subscribe to `messages` field. Use your test number to send messages like "catalog" or "support" to see replies.

## Stripe Integration
- Create a Stripe Checkout session via `POST /checkout/session` with body `{ "userId": "<user-id>" }`.
- Webhook listener at `POST /stripe/webhook` marks orders as paid on `checkout.session.completed`.
- For production, enable raw body parsing and verify signatures with `STRIPE_WEBHOOK_SECRET`.

## API Endpoints
- `GET /health` — service health
- `GET /webhook/whatsapp` — WhatsApp verification
- `POST /webhook/whatsapp` — inbound WhatsApp messages
- `POST /checkout/session` — create Stripe checkout for a `userId`
- `POST /stripe/webhook` — Stripe webhook (simplified)

## Scripts
- `npm run dev` — start in dev (ts-node-dev)
- `npm run build` — compile TypeScript
- `npm start` — run compiled build
- `npm run lint` — lint with ESLint
- `npm run format` — format with Prettier
- `npm run seed` — seed sample products

## Notes & Next Steps
- Implement interactive lists/buttons for catalog/cart within WhatsApp messages.
- Add full Stripe webhook signature verification with raw body.
- Enhance support flow (agent routing, email/desk integration).
- Write unit tests for services and webhook controller.


