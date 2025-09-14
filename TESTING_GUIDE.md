# WhatsApp E-commerce App Testing Guide

## 🚀 Quick Start Testing

### Prerequisites
- Node.js 18+ installed
- Docker Desktop running (for PostgreSQL)
- WhatsApp Business API credentials
- Stripe account with test keyswhat the page showing
### Step 1: Environment Setup

Create a `.env` file in the project root with the following variables:

```env
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/whatsapp_shop

# Stripe Configuration (Get from Stripe Dashboard)
STRIPE_SECRET_KEY=sk_test_your_actual_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_actual_webhook_secret

# WhatsApp Configuration (Get from Meta Developer Console)
WHATSAPP_TOKEN=your_actual_whatsapp_token
WHATSAPP_VERIFY_TOKEN=your_custom_verify_token
WHATSAPP_PHONE_NUMBER_ID=your_phone_number_id

# Application URL
APP_BASE_URL=http://localhost:3000
```

### Step 2: Database Setup

1. **Start PostgreSQL with Docker:**
   ```bash
   docker-compose up -d
   ```

2. **Generate Prisma client:**
   ```bash
   npx prisma generate
   ```

3. **Run database migrations:**
   ```bash
   npx prisma migrate dev --name init
   ```

4. **Seed sample data:**
   ```bash
   npm run seed
   ```

### Step 3: Start the Application

```bash
npm run dev
```

The server should start on `http://localhost:3000`

## 🧪 Testing the API Endpoints

### 1. Health Check
```bash
curl http://localhost:3000/health
```
**Expected Response:**
```json
{"status": "ok"}
```

### 2. API Root
```bash
curl http://localhost:3000/
```
**Expected Response:**
```json
{"name": "WhatsApp E-commerce API"}
```

### 3. WhatsApp Webhook Verification
```bash
curl "http://localhost:3000/webhook/whatsapp?hub.mode=subscribe&hub.verify_token=your_verify_token&hub.challenge=test_challenge"
```
**Expected Response:** The challenge string should be returned

### 4. Test WhatsApp Message Handling
```bash
curl -X POST http://localhost:3000/webhook/whatsapp \
  -H "Content-Type: application/json" \
  -d '{
    "entry": [{
      "changes": [{
        "value": {
          "messages": [{
            "from": "1234567890",
            "text": {"body": "catalog"}
          }]
        }
      }]
    }]
  }'
```

### 5. Test Checkout Session Creation
```bash
curl -X POST http://localhost:3000/checkout/session \
  -H "Content-Type: application/json" \
  -d '{"userId": "test-user-123"}'
```

## 🔧 WhatsApp Integration Testing

### 1. Set up ngrok (for webhook testing)
```bash
# Install ngrok if not already installed
# Then expose your local server
ngrok http 3000
```

### 2. Configure WhatsApp Webhook
1. Go to [Meta Developer Console](https://developers.facebook.com/)
2. Select your WhatsApp Business app
3. Go to WhatsApp > Configuration
4. Set webhook URL: `https://your-ngrok-url.ngrok.io/webhook/whatsapp`
5. Set verify token: `your_verify_token` (same as in .env)
6. Subscribe to `messages` field

### 3. Test WhatsApp Messages
Send these messages to your WhatsApp Business number:
- `hi` or `hello` - Should get welcome message
- `catalog` - Should get catalog message
- `support` - Should get support message
- `cart` - Should get cart message

## 💳 Stripe Integration Testing

### 1. Test Checkout Session
```bash
# First, add items to cart (this would normally be done via WhatsApp)
# Then create checkout session
curl -X POST http://localhost:3000/checkout/session \
  -H "Content-Type: application/json" \
  -d '{"userId": "test-user-123"}'
```

### 2. Test Stripe Webhook
```bash
curl -X POST http://localhost:3000/stripe/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "type": "checkout.session.completed",
    "data": {
      "object": {
        "id": "cs_test_1234567890"
      }
    }
  }'
```

## 🐛 Troubleshooting

### Common Issues:

1. **Database Connection Error:**
   - Ensure Docker is running
   - Check if PostgreSQL container is up: `docker ps`
   - Verify DATABASE_URL in .env

2. **WhatsApp API Error:**
   - Verify WHATSAPP_TOKEN is correct
   - Check if phone number ID is valid
   - Ensure webhook is properly configured

3. **Stripe Error:**
   - Verify STRIPE_SECRET_KEY is correct
   - Use test keys for development
   - Check Stripe dashboard for API key

4. **Port Already in Use:**
   - Change PORT in .env file
   - Kill existing process: `lsof -ti:3000 | xargs kill -9`

## 📊 Expected Database State After Seeding

After running `npm run seed`, you should have 3 products:
- T-shirt ($20.00)
- Mug ($12.00) 
- Cap ($15.00)

## 🔍 Testing Checklist

- [ ] Environment variables configured
- [ ] Database running and migrated
- [ ] Sample data seeded
- [ ] Server starts without errors
- [ ] Health check endpoint works
- [ ] WhatsApp webhook verification works
- [ ] WhatsApp message handling works
- [ ] Checkout session creation works
- [ ] Stripe webhook handling works

## 📝 Notes

- The app is currently in MVP state
- WhatsApp integration is basic (text-only responses)
- Cart management via WhatsApp is not fully implemented
- Stripe webhook signature verification is disabled for development
- User management is phone number-based

## 🚀 Next Steps for Full Testing

1. Implement interactive WhatsApp buttons/lists
2. Add proper cart viewing via WhatsApp
3. Implement product listing in WhatsApp
4. Add order tracking and status updates
5. Implement proper user onboarding flow
6. Add comprehensive error handling and logging
