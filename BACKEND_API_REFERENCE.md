# Backend API Reference for Stripe Implementation

## Quick Reference

This document shows exactly what your backend APIs should return for the Stripe implementation to work.

---

## 1. Payment Intent API

### Endpoint
```
POST https://custom-dev.onlinetestingserver.com/danty-backend/api/user/payment-intent
```

### Request Headers
```
Authorization: Bearer {USER_TOKEN}
Content-Type: application/json
Accept: application/json
```

### Request Body
```json
{
  "amount": 19.99
}
```

### Required Response Format
```json
{
  "client_secret": "pi_3SL8veBp49CYHHpfC8MszA76_secret_QgfHWjH0F3nsaoiDziTAQl9h2"
}
```

### Response Field Descriptions

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `client_secret` | string | Yes | PaymentIntent client secret from Stripe |

### How to Create Payment Intent (Node.js Example)

```javascript
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

app.post('/api/user/payment-intent', async (req, res) => {
  try {
    const { amount } = req.body;
    const userId = req.user.id; // From auth middleware
    
    // Create payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert dollars to cents
      currency: 'usd',
      automatic_payment_methods: {
        enabled: true,
      },
      metadata: {
        user_id: userId.toString()
      }
    });
    
    // Return client secret
    res.json({
      client_secret: paymentIntent.client_secret
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
```

**That's it!** This is the simplest implementation - no customer management needed.

### Error Responses

**400 Bad Request:**
```json
{
  "error": "Invalid amount",
  "message": "Amount must be greater than 0"
}
```

**401 Unauthorized:**
```json
{
  "error": "Unauthorized",
  "message": "Invalid or expired token"
}
```

**500 Internal Server Error:**
```json
{
  "error": "Payment intent creation failed",
  "message": "Error details here"
}
```

---

## 2. Subscribe API

### Endpoint
```
POST https://custom-dev.onlinetestingserver.com/danty-backend/api/user/subscribe
```

### Request Headers
```
Authorization: Bearer {USER_TOKEN}
Content-Type: application/json
Accept: application/json
```

### Request Body
```json
{
  "plan_slug": "basic-monthly",
  "plan_id": 1,
  "amount": 19.99
}
```

### Required Response Format (Success)
```json
{
  "success": true,
  "message": "Subscription created successfully",
  "subscription": {
    "id": "sub_xxxxxxxxxxxx",
    "status": "active",
    "current_period_start": 1734912000,
    "current_period_end": 1737590400,
    "plan_id": 1,
    "plan_name": "Basic Monthly"
  }
}
```

### Response Field Descriptions

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `success` | boolean | Yes | Whether subscription was created |
| `message` | string | No | Success message |
| `subscription.id` | string | Yes | Stripe subscription ID |
| `subscription.status` | string | Yes | Subscription status (active, trialing, etc.) |
| `subscription.current_period_end` | number | Yes | Unix timestamp |
| `subscription.plan_id` | number | Yes | Your database plan ID |

### How to Create Subscription (Node.js Example)

```javascript
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// 1. Get plan from your database
const plan = await db.plans.findOne({ slug: plan_slug });

// 2. Get user's Stripe customer ID
const stripeCustomer = await db.users.findOne({ id: userId }).stripeCustomerId;

// 3. Get the payment method attached during payment
const paymentMethods = await stripe.paymentMethods.list({
  customer: stripeCustomer,
  type: 'card',
  limit: 1
});

if (paymentMethods.data.length === 0) {
  throw new Error('No payment method found');
}

// 4. Set as default payment method
await stripe.customers.update(stripeCustomer, {
  invoice_settings: {
    default_payment_method: paymentMethods.data[0].id
  }
});

// 5. Create subscription
const subscription = await stripe.subscriptions.create({
  customer: stripeCustomer,
  items: [{
    price: plan.stripe_price_id, // e.g., "price_xxxxxxxxx"
  }],
  metadata: {
    user_id: userId.toString(),
    plan_id: plan.id.toString()
  }
});

// 6. Save to your database
await db.subscriptions.create({
  user_id: userId,
  stripe_subscription_id: subscription.id,
  plan_id: plan.id,
  status: subscription.status,
  current_period_start: subscription.current_period_start,
  current_period_end: subscription.current_period_end
});

// 7. Update user's subscription status
await db.users.update(
  { id: userId },
  { 
    is_subscribed: true,
    subscription_plan_id: plan.id,
    subscription_status: subscription.status
  }
);

// 8. Return response
return {
  success: true,
  message: 'Subscription created successfully',
  subscription: {
    id: subscription.id,
    status: subscription.status,
    current_period_start: subscription.current_period_start,
    current_period_end: subscription.current_period_end,
    plan_id: plan.id,
    plan_name: plan.name
  }
};
```

### Error Responses

**400 Bad Request:**
```json
{
  "error": "Invalid plan",
  "message": "Plan not found"
}
```

**400 Bad Request (No Payment Method):**
```json
{
  "error": "No payment method",
  "message": "Please complete payment first"
}
```

**409 Conflict:**
```json
{
  "error": "Already subscribed",
  "message": "User already has an active subscription"
}
```

---

## 3. Get Subscription Plans API (Already Working)

### Endpoint
```
GET https://custom-dev.onlinetestingserver.com/danty-backend/api/user/subscription-plans
```

### Expected Response Format
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Basic Monthly",
      "slug": "basic-monthly",
      "price": "9.99",
      "interval": "month",
      "stripe_price_id": "price_xxxxxxxxxxxxx",
      "features": [
        "Feature 1",
        "Feature 2"
      ]
    },
    {
      "id": 2,
      "name": "Basic Yearly",
      "slug": "basic-yearly",
      "price": "99.99",
      "interval": "year",
      "stripe_price_id": "price_xxxxxxxxxxxxx",
      "features": [
        "Feature 1",
        "Feature 2"
      ]
    }
  ]
}
```

**Note:** This API is already working, just ensure `stripe_price_id` and `slug` fields are included.

---

## Database Schema Recommendations

### Users Table
```sql
ALTER TABLE users ADD COLUMN stripe_customer_id VARCHAR(255);
ALTER TABLE users ADD COLUMN is_subscribed BOOLEAN DEFAULT FALSE;
ALTER TABLE users ADD COLUMN subscription_plan_id INT;
ALTER TABLE users ADD COLUMN subscription_status VARCHAR(50);
```

### Subscriptions Table (Create if doesn't exist)
```sql
CREATE TABLE subscriptions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  stripe_subscription_id VARCHAR(255) NOT NULL,
  plan_id INT NOT NULL,
  status VARCHAR(50) NOT NULL,
  current_period_start BIGINT,
  current_period_end BIGINT,
  canceled_at BIGINT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (plan_id) REFERENCES plans(id)
);
```

### Plans Table (Update if exists)
```sql
ALTER TABLE plans ADD COLUMN stripe_price_id VARCHAR(255);
ALTER TABLE plans ADD COLUMN slug VARCHAR(100) UNIQUE;
```

---

## Testing the APIs

### Using cURL

**Test Payment Intent:**
```bash
curl -X POST https://custom-dev.onlinetestingserver.com/danty-backend/api/user/payment-intent \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 19.99
  }'
```

**Test Subscribe:**
```bash
curl -X POST https://custom-dev.onlinetestingserver.com/danty-backend/api/user/subscribe \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "plan_slug": "basic-monthly",
    "plan_id": 1,
    "amount": 19.99
  }'
```

### Using Postman

1. Create a new request
2. Set method to POST
3. Enter the endpoint URL
4. Add headers:
   - `Authorization: Bearer {token}`
   - `Content-Type: application/json`
5. Add request body (raw JSON)
6. Send request
7. Verify response format matches above

---

## Common Issues & Solutions

### Issue: "No client_secret received"
**Cause:** Backend not returning required fields
**Solution:** Ensure response has all three fields: `client_secret`, `ephemeral_key`, `customer`

### Issue: "No payment method found"
**Cause:** Payment method not attached to customer
**Solution:** Ensure payment completed successfully before calling subscribe API

### Issue: "Customer not found"
**Cause:** Stripe customer wasn't created or saved
**Solution:** Check customer creation logic and database storage

### Issue: Subscription created but not in database
**Cause:** Database save failed after Stripe subscription
**Solution:** Wrap in transaction or handle rollback

---

## Webhook Setup (Recommended)

### Endpoint
```
POST https://custom-dev.onlinetestingserver.com/danty-backend/api/webhooks/stripe
```

### Events to Handle
```javascript
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

app.post('/api/webhooks/stripe', async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }
  
  switch (event.type) {
    case 'payment_intent.succeeded':
      // Payment completed successfully
      break;
      
    case 'payment_intent.payment_failed':
      // Payment failed
      break;
      
    case 'invoice.payment_succeeded':
      // Recurring payment succeeded
      break;
      
    case 'customer.subscription.deleted':
      // Subscription canceled
      await db.subscriptions.update(
        { stripe_subscription_id: event.data.object.id },
        { status: 'canceled', canceled_at: Date.now() }
      );
      break;
      
    case 'customer.subscription.updated':
      // Subscription updated (plan change, etc.)
      await db.subscriptions.update(
        { stripe_subscription_id: event.data.object.id },
        { status: event.data.object.status }
      );
      break;
  }
  
  res.json({ received: true });
});
```

---

## Environment Variables

Create a `.env` file on your backend:

```env
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

**Never commit this file to version control!**

---

## Complete Flow Diagram

```
Mobile App                          Backend                          Stripe
    |                                  |                               |
    | 1. POST /payment-intent          |                               |
    |--------------------------------->|                               |
    |    { amount, plan_id }           |                               |
    |                                  | 2. Create/Get Customer        |
    |                                  |------------------------------>|
    |                                  |<------------------------------|
    |                                  | 3. Create Ephemeral Key       |
    |                                  |------------------------------>|
    |                                  |<------------------------------|
    |                                  | 4. Create Payment Intent      |
    |                                  |------------------------------>|
    |                                  |<------------------------------|
    |<---------------------------------|                               |
    | { client_secret, ephemeral_key } |                               |
    |                                  |                               |
    | 5. Initialize Payment Sheet      |                               |
    | 6. User enters card details      |                               |
    | 7. Confirm payment               |                               |
    |----------------------------------------------------------------->|
    |<-----------------------------------------------------------------|
    | Payment confirmed                |                               |
    |                                  |                               |
    | 8. POST /subscribe               |                               |
    |--------------------------------->|                               |
    |    { plan_slug, plan_id }        |                               |
    |                                  | 9. Get payment method         |
    |                                  |------------------------------>|
    |                                  |<------------------------------|
    |                                  | 10. Create Subscription       |
    |                                  |------------------------------>|
    |                                  |<------------------------------|
    |                                  | 11. Save to database          |
    |<---------------------------------|                               |
    | { success, subscription }        |                               |
    |                                  |                               |
```

---

## Need Help?

If you need help implementing these APIs:

1. Share your current API responses (remove sensitive data)
2. Share any error messages
3. Confirm Stripe keys are correctly configured
4. Verify database schema includes required fields

## Additional Resources

- **Stripe API Docs:** https://stripe.com/docs/api
- **Payment Intents:** https://stripe.com/docs/payments/payment-intents
- **Subscriptions:** https://stripe.com/docs/billing/subscriptions/overview
- **Webhooks:** https://stripe.com/docs/webhooks

