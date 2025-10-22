# 🚀 Quick Start Guide - Stripe In-App Payments

## What's Been Done ✅

Your React Native app now has a complete in-app Stripe payment implementation using the Payment Sheet. The frontend is **100% complete**.

## What You Need to Do

### Step 1: Backend APIs (30-60 minutes)

You need to implement 2 backend endpoints. See `BACKEND_API_REFERENCE.md` for complete examples.

#### Endpoint 1: Payment Intent
```
POST /api/user/payment-intent
```
**Request body:**
```json
{
  "amount": 19.99
}
```

**Must return:**
```json
{
  "client_secret": "pi_xxx_secret_xxx"
}
```

#### Endpoint 2: Subscribe
```
POST /api/user/subscribe
```
**Must return:**
```json
{
  "success": true,
  "subscription": {
    "id": "sub_xxx",
    "status": "active",
    "current_period_end": 1234567890
  }
}
```

📖 **See:** `BACKEND_API_REFERENCE.md` for copy-paste code examples

---

### Step 2: Stripe Dashboard Setup (15 minutes)

1. **Get your Stripe keys:**
   - Go to https://dashboard.stripe.com/test/apikeys
   - Copy the "Publishable key" (starts with `pk_test_`)
   - Copy the "Secret key" (starts with `sk_test_`)

2. **Create products & prices:**
   - Go to Products → Add Product
   - Create: Basic, Standard, Premium
   - Add monthly and yearly prices for each
   - Copy the Price IDs (format: `price_xxxxx`)
   - Save these in your database `plans` table

3. **Enable payment methods:**
   - Go to Settings → Payment methods
   - Enable: Cards, Apple Pay, Google Pay

---

### Step 3: Update Keys (2 minutes)

Edit `src/Utils/stripe.ts`:

```typescript
export const STRIPE_PUBLISHABLE_KEY = "pk_test_YOUR_KEY_HERE";
export const STRIPE_SECRET_KEY = "sk_test_YOUR_SECRET_KEY"; // Backend only!
```

⚠️ **Important:** Use the secret key ONLY on your backend, never in the app!

---

### Step 4: iOS Setup (5 minutes)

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

Then run:
```bash
cd ios
pod install
cd ..
```

---

### Step 5: Test! (10 minutes)

1. **Start the app:**
   ```bash
   # Android
   yarn android

   # iOS
   yarn ios
   ```

2. **Navigate to subscriptions:**
   - Open side menu
   - Go to "Subscription Plans"
   - Select a plan (e.g., Basic Monthly)
   - Tap "Choose Plan"

3. **Complete payment:**
   - You'll see the Stripe Payment Sheet
   - Use test card: `4242 4242 4242 4242`
   - Expiry: Any future date (e.g., `12/34`)
   - CVC: Any 3 digits (e.g., `123`)
   - ZIP: Any 5 digits (e.g., `12345`)
   - Tap "Pay"

4. **Verify success:**
   - Should see success message
   - Should navigate to Subscription Logs
   - Check Stripe Dashboard → Payments to see the test payment

---

## Test Cards

| Card Number | Result |
|------------|--------|
| 4242 4242 4242 4242 | ✅ Success |
| 4000 0000 0000 9995 | ❌ Decline |
| 4000 0025 0000 3155 | 🔐 3D Secure |

---

## File Structure

```
Your App
├── App.tsx                              ✅ Updated (StripeProvider config)
├── src/
│   ├── Utils/
│   │   └── stripe.ts                    ✅ Existing (update keys)
│   ├── Components/
│   │   ├── StripeCheckout/
│   │   │   └── index.tsx                ✅ Rewritten (Payment Sheet)
│   │   └── PlanCard/
│   │       └── index.tsx                ✅ Updated (plan selection)
│   └── AppScreens/
│       └── SubscrptionPlan/
│           └── index.tsx                ✅ Updated (navigation)
│
├── QUICK_START.md                       📖 This file
├── CHANGES_SUMMARY.md                   📖 What changed
├── STRIPE_IMPLEMENTATION.md             📖 Full documentation
└── BACKEND_API_REFERENCE.md             📖 API examples
```

---

## Troubleshooting

### ❌ "No client_secret received"
- Backend API not returning correct format
- Check `BACKEND_API_REFERENCE.md` for exact response format

### ❌ Payment Sheet won't open
- Verify StripeProvider in App.tsx
- Check publishable key is valid
- Ensure backend returns all 3 fields

### ❌ "Cannot find name 'useStripe'"
- Restart Metro bundler: `yarn start --reset-cache`
- Clean build: `yarn android` or `yarn ios`

### ❌ Payment succeeds but subscription fails
- Check `/api/user/subscribe` endpoint
- Verify payment method is attached to customer
- Check Stripe Dashboard logs

---

## Video Walkthrough

### User Flow:
1. 📱 User opens app → Side menu → "Subscription Plans"
2. 📋 User sees 3 tiers: Basic, Standard, Premium
3. ✅ User selects "Basic Monthly" (card highlights)
4. 🎯 User taps "Choose Plan"
5. 📄 Payment screen shows plan details
6. 💳 User taps "Pay Now"
7. 🎨 Beautiful Stripe Payment Sheet appears
8. 📝 User enters card: 4242 4242 4242 4242
9. ✨ Payment processes
10. 🎉 Success! Redirected to Subscription Logs

---

## Next Steps (Optional)

Once basic payments work, consider adding:

### 1. Webhooks (Recommended)
Handle subscription lifecycle events automatically:
- Renewal succeeded/failed
- Subscription canceled
- Payment method updated

### 2. Subscription Management
- Cancel subscription
- Update payment method
- View payment history
- Upgrade/downgrade plans

### 3. Trial Periods
- Add 7-day or 14-day free trial
- Update UI to show trial info

### 4. Invoices
- Email invoices to users
- Allow downloading invoices

---

## Support Checklist

Before asking for help, verify:

- [ ] Backend APIs return correct format (see `BACKEND_API_REFERENCE.md`)
- [ ] Stripe keys are correct (test mode for testing)
- [ ] Products and prices created in Stripe Dashboard
- [ ] Price IDs saved in database
- [ ] Authorization token is valid
- [ ] Metro bundler is running
- [ ] Using correct test card numbers

---

## Production Checklist

Before going live:

- [ ] Switch to production Stripe keys
- [ ] Update `STRIPE_PUBLISHABLE_KEY` in `stripe.ts`
- [ ] Update `STRIPE_SECRET_KEY` on backend
- [ ] Test with real card (small amount)
- [ ] Set up webhooks for production
- [ ] Add error tracking (Sentry, etc.)
- [ ] Test on physical devices (iOS & Android)
- [ ] Submit for App Store review (mention subscriptions)
- [ ] Update privacy policy (mention Stripe)
- [ ] Test subscription cancellation
- [ ] Test subscription renewal
- [ ] Monitor Stripe Dashboard for issues

---

## Architecture Diagram

```
┌─────────────────────────────────────────────────┐
│          React Native App (Your Code)           │
│                                                  │
│  ┌──────────────┐         ┌─────────────────┐  │
│  │ Subscription │────────>│ StripeCheckout  │  │
│  │    Plans     │         │   Component     │  │
│  └──────────────┘         └─────────────────┘  │
│                                    │             │
│                                    ▼             │
│                        ┌───────────────────┐    │
│                        │ Stripe Payment    │    │
│                        │ Sheet (Native UI) │    │
│                        └───────────────────┘    │
└──────────────────┬────────────────┬─────────────┘
                   │                │
                   ▼                ▼
        ┌──────────────────┐  ┌─────────────┐
        │   Your Backend   │  │   Stripe    │
        │       API        │  │     API     │
        │                  │  │             │
        │ /payment-intent  │  │  Create     │
        │ /subscribe       │  │  Customer   │
        │                  │  │  Payment    │
        └──────────────────┘  │  Intent     │
                              │  Subscription│
                              └─────────────┘
```

---

## Documentation Files

| File | Purpose | When to Read |
|------|---------|--------------|
| **QUICK_START.md** (this file) | Get started quickly | Start here! |
| **CHANGES_SUMMARY.md** | What changed in code | To understand modifications |
| **STRIPE_IMPLEMENTATION.md** | Complete guide | For detailed information |
| **BACKEND_API_REFERENCE.md** | API specifications | When building backend |

---

## Questions?

### Frontend Questions:
- Check `CHANGES_SUMMARY.md` for what changed
- Check `STRIPE_IMPLEMENTATION.md` for troubleshooting

### Backend Questions:
- Check `BACKEND_API_REFERENCE.md` for API examples
- See Node.js code examples with Stripe SDK

### Stripe Questions:
- Stripe Docs: https://stripe.com/docs
- React Native SDK: https://stripe.dev/stripe-react-native/

---

## You're Ready! 🎉

The frontend is complete. Once you implement the 2 backend endpoints, you'll have a fully functional in-app payment system!

**Estimated time to complete:**
- Backend APIs: 30-60 minutes
- Stripe Dashboard: 15 minutes
- Testing: 10 minutes
- **Total: ~1-2 hours**

Good luck! 🚀

