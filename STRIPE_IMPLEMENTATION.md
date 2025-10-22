# Stripe In-App Payment Implementation Guide

## Overview
This document describes the in-app Stripe payment implementation using the Stripe React Native SDK for subscription plans in the LetsPlanADate app.

## Implementation Summary

### What Was Implemented

1. **StripeProvider Configuration** (`App.tsx`)
   - Added proper Stripe configuration with publishableKey, merchantIdentifier, and urlScheme
   - This initializes the Stripe SDK globally for the app

2. **Payment Sheet Component** (`src/Components/StripeCheckout/index.tsx`)
   - Complete rewrite to use Stripe's Payment Sheet UI
   - Handles payment intent creation, initialization, and presentation
   - Beautiful, native payment UI provided by Stripe
   - Secure payment processing

3. **Plan Selection** (`src/Components/PlanCard/index.tsx`)
   - Added callback to notify parent when plan is selected
   - Stores selected plan data for checkout

4. **Subscription Screen** (`src/AppScreens/SubscrptionPlan/index.tsx`)
   - Added plan selection tracking for Basic, Standard, and Premium tiers
   - Navigation to StripeCheckout with complete plan data
   - Validation to ensure a plan is selected before checkout

## User Flow

```
1. User views subscription plans
   ↓
2. User selects a plan (Basic/Standard/Premium, Monthly/Yearly)
   ↓
3. User taps "Choose Plan" button
   ↓
4. App navigates to StripeCheckout screen with plan data
   ↓
5. StripeCheckout creates payment intent via backend API
   ↓
6. Payment Sheet initializes with client secret
   ↓
7. User enters payment details in Stripe's native UI
   ↓
8. User confirms payment
   ↓
9. Backend creates subscription
   ↓
10. Success! User is redirected to Subscription Logs
```

## Backend API Requirements

Your backend needs to support these endpoints:

### 1. Payment Intent API
**Endpoint:** `POST /api/user/payment-intent`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
Accept: application/json
```

**Request Body:**
```json
{
  "amount": 9.99,
  "plan_id": 1,
  "plan_slug": "basic-monthly"
}
```

**Response Format:**
```json
{
  "client_secret": "pi_xxxxxxxxxxxxx_secret_xxxxxxxxxxxxx",
  "ephemeral_key": "ek_test_xxxxxxxxxxxxx",
  "customer": "cus_xxxxxxxxxxxxx"
}
```

**Backend Implementation Example (Node.js):**
```javascript
const stripe = require('stripe')('YOUR_STRIPE_SECRET_KEY');

app.post('/api/user/payment-intent', async (req, res) => {
  try {
    const { amount, plan_id, plan_slug } = req.body;
    const userId = req.user.id; // From auth middleware
    
    // Get or create Stripe customer
    let customer = await getUserStripeCustomer(userId);
    if (!customer) {
      customer = await stripe.customers.create({
        email: req.user.email,
        metadata: { user_id: userId.toString() }
      });
      // Save customer.id to your database
      await saveStripeCustomerId(userId, customer.id);
    }
    
    // Create ephemeral key
    const ephemeralKey = await stripe.ephemeralKeys.create(
      { customer: customer.id },
      { apiVersion: '2024-10-28.acacia' }
    );
    
    // Create payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency: 'usd',
      customer: customer.id,
      automatic_payment_methods: {
        enabled: true,
      },
      metadata: {
        plan_id: plan_id.toString(),
        plan_slug: plan_slug,
        user_id: userId.toString()
      }
    });
    
    res.json({
      client_secret: paymentIntent.client_secret,
      ephemeral_key: ephemeralKey.secret,
      customer: customer.id
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
```

### 2. Subscribe API
**Endpoint:** `POST /api/user/subscribe`

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
Accept: application/json
```

**Request Body:**
```json
{
  "plan_slug": "basic-monthly",
  "plan_id": 1
}
```

**Response Format:**
```json
{
  "success": true,
  "subscription": {
    "id": "sub_xxxxxxxxxxxxx",
    "status": "active",
    "current_period_end": 1234567890
  }
}
```

**Backend Implementation Example (Node.js):**
```javascript
app.post('/api/user/subscribe', async (req, res) => {
  try {
    const { plan_slug, plan_id } = req.body;
    const userId = req.user.id;
    
    // Get plan details from your database
    const plan = await getPlanBySlug(plan_slug);
    const customer = await getUserStripeCustomer(userId);
    
    // Get the customer's payment method from the recent payment intent
    const paymentMethods = await stripe.paymentMethods.list({
      customer: customer.id,
      type: 'card',
      limit: 1
    });
    
    if (paymentMethods.data.length === 0) {
      throw new Error('No payment method found');
    }
    
    // Set as default payment method
    await stripe.customers.update(customer.id, {
      invoice_settings: {
        default_payment_method: paymentMethods.data[0].id
      }
    });
    
    // Create subscription
    const subscription = await stripe.subscriptions.create({
      customer: customer.id,
      items: [{ price: plan.stripe_price_id }],
      metadata: {
        plan_id: plan_id.toString(),
        user_id: userId.toString()
      }
    });
    
    // Save subscription to your database
    await saveUserSubscription(userId, {
      subscription_id: subscription.id,
      plan_id: plan_id,
      status: subscription.status,
      current_period_end: subscription.current_period_end
    });
    
    res.json({
      success: true,
      subscription: {
        id: subscription.id,
        status: subscription.status,
        current_period_end: subscription.current_period_end
      }
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
```

## Stripe Configuration

### 1. Update Stripe Keys
Edit `src/Utils/stripe.ts` with your Stripe keys:

```typescript
export const STRIPE_PUBLISHABLE_KEY = "pk_test_YOUR_KEY_HERE";
export const STRIPE_SECRET_KEY = "sk_test_YOUR_KEY_HERE"; // Only use on backend!

export const stripeConfig = {
  publishableKey: STRIPE_PUBLISHABLE_KEY,
  merchantId: 'merchant.com.letsplanadate', // iOS only
  urlScheme: 'letsplanadate', // For return URL after 3D Secure
};
```

**⚠️ IMPORTANT:** Never commit real secret keys to version control!

### 2. Stripe Dashboard Setup

1. **Create Products & Prices:**
   - Go to Stripe Dashboard → Products
   - Create products for Basic, Standard, Premium
   - Add monthly and yearly price options
   - Copy the Price IDs (they look like `price_xxxxxxxxxxxxx`)
   - Store these Price IDs in your database with your plans

2. **Enable Payment Methods:**
   - Go to Settings → Payment methods
   - Enable: Cards, Apple Pay, Google Pay
   - Configure 3D Secure settings if needed

3. **Setup Webhooks (Recommended):**
   - Go to Developers → Webhooks
   - Add endpoint: `https://yourdomain.com/api/webhooks/stripe`
   - Subscribe to events:
     - `payment_intent.succeeded`
     - `payment_intent.payment_failed`
     - `invoice.payment_succeeded`
     - `invoice.payment_failed`
     - `customer.subscription.deleted`
     - `customer.subscription.updated`

## iOS Configuration

Add to `ios/letsplanadate/Info.plist`:

```xml
<key>CFBundleURLTypes</key>
<array>
  <dict>
    <key>CFBundleURLSchemes</key>
    <array>
      <string>letsplanadate</string>
    </array>
  </dict>
</array>
```

## Android Configuration

No additional configuration needed for basic payments. The SDK handles everything.

## Testing

### Test Card Numbers

Use these cards in test mode:

| Card Number         | Description           |
|--------------------|-----------------------|
| 4242 4242 4242 4242| Success              |
| 4000 0000 0000 9995| Decline              |
| 4000 0025 0000 3155| 3D Secure required   |

- Use any future expiry date (e.g., 12/34)
- Use any 3-digit CVC
- Use any ZIP code

### Test Flow

1. Select a subscription plan
2. Tap "Choose Plan"
3. Tap "Pay Now" on checkout screen
4. Enter test card: 4242 4242 4242 4242
5. Fill in card details
6. Tap "Pay"
7. Verify success message

## Troubleshooting

### Common Issues

1. **"No client secret received"**
   - Check backend API is returning correct response format
   - Verify Authorization header is included
   - Check backend logs for errors

2. **Payment Sheet won't open**
   - Ensure StripeProvider is wrapping your app in App.tsx
   - Check that publishableKey is valid
   - Verify ephemeral_key is being created correctly

3. **"Customer not found"**
   - Backend needs to create/retrieve Stripe customer
   - Customer ID should be stored in your database

4. **Payment succeeds but subscription fails**
   - Check subscription API endpoint
   - Verify payment method is attached to customer
   - Check Stripe dashboard for subscription status

### Debug Mode

Add this to see detailed logs:

```typescript
// In StripeCheckout/index.tsx
console.log('Payment intent response:', paymentIntentData);
console.log('Payment sheet initialized');
console.log('Payment successful!', paymentOption);
```

## Security Best Practices

1. ✅ Never store secret keys in the app
2. ✅ Always validate on backend
3. ✅ Use HTTPS for all API calls
4. ✅ Verify payment status on backend
5. ✅ Implement webhook handlers
6. ✅ Use test keys during development
7. ✅ Rotate keys if compromised

## Next Steps

1. **Implement Webhooks:**
   - Handle subscription lifecycle events
   - Update user subscription status automatically
   - Handle payment failures

2. **Add Subscription Management:**
   - Cancel subscription
   - Update payment method
   - View payment history
   - Upgrade/downgrade plans

3. **Implement Trial Periods:**
   - Modify subscription creation to include trial
   - Update UI to show trial information

4. **Add Invoice Support:**
   - Email invoices to users
   - Allow downloading invoices

## Support

- **Stripe Docs:** https://stripe.com/docs/payments/accept-a-payment
- **React Native SDK:** https://stripe.dev/stripe-react-native/
- **Payment Sheet Guide:** https://stripe.com/docs/payments/accept-a-payment?platform=react-native

## Questions?

If you encounter any issues or need help with backend implementation, please provide:
1. Error messages (with sensitive data removed)
2. Backend API response format
3. Stripe dashboard configuration
4. Device/platform details

