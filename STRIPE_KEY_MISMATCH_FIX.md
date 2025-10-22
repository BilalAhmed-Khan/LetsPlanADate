# 🔴 URGENT: Stripe Key Mismatch - How to Fix

## ⚠️ The Problem

You're getting this error:
```
No such payment_intent: 'pi_3SL2VABp49CYHHpf1p49IsqB'
```

**This means your backend and frontend are using different Stripe accounts!**

---

## ✅ The Solution

Your backend MUST use the **exact same Stripe account** as your frontend.

### Frontend Keys (Already Set)
Your app is using:
```
Publishable Key: pk_test_51SDjex0ldfFPVZfZt8yiiWyvgB2ixxPTjU18ziB5J26HKQm8nbixSAQcrrQJQ9gapTHCSyyMYwVwpRVoS4rowYXE002MywgNXt
```

### Backend Key (MUST MATCH)
Your backend MUST use:
```
Secret Key: sk_test_51SDjex0ldfFPVZfZk690VqERBFyo30sNkLoL0EgTZDENilwACEhAKZZpZE1h85Mm7mReXjgmB1wDBOnOrGlM17pe00EhdFX5BV
```

**Notice both start with `51SDjex0ldfFPVZfZ` - this is the account ID.**

---

## 🔧 How to Fix on Backend

### Option 1: Update Environment Variables (Recommended)

**In your `.env` file:**
```env
STRIPE_SECRET_KEY=sk_test_51SDjex0ldfFPVZfZk690VqERBFyo30sNkLoL0EgTZDENilwACEhAKZZpZE1h85Mm7mReXjgmB1wDBOnOrGlM17pe00EhdFX5BV
```

### Option 2: Update Code Directly

**In your payment intent endpoint:**
```javascript
// ❌ WRONG - Using different account
const stripe = require('stripe')('sk_test_DIFFERENT_ACCOUNT_KEY');

// ✅ CORRECT - Use matching account
const stripe = require('stripe')('sk_test_51SDjex0ldfFPVZfZk690VqERBFyo30sNkLoL0EgTZDENilwACEhAKZZpZE1h85Mm7mReXjgmB1wDBOnOrGlM17pe00EhdFX5BV');
```

---

## 🧪 How to Verify the Fix

### Step 1: Check Your Backend Stripe Initialization
Look for where you initialize Stripe in your backend code:

```javascript
// Make sure this matches!
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
```

### Step 2: Verify the Secret Key
The secret key should start with: `sk_test_51SDjex0ldfFPVZfZ`

### Step 3: Test the API
```bash
curl -X POST https://custom-dev.onlinetestingserver.com/danty-backend/api/user/payment-intent \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"amount": 19.99}'
```

**Check the response `client_secret` - it should start with:**
```
pi_SOMETHING_secret_SOMETHING
```

### Step 4: Verify Payment Intent in Stripe Dashboard
1. Go to https://dashboard.stripe.com/test/payments
2. The payment intent should appear in YOUR dashboard
3. If you don't see it, you're still using the wrong key

---

## 🎯 Quick Checklist

- [ ] Backend secret key starts with `sk_test_51SDjex0ldfFPVZfZ`
- [ ] Frontend publishable key starts with `pk_test_51SDjex0ldfFPVZfZ`
- [ ] Both keys are from the SAME Stripe account
- [ ] Environment variables are updated
- [ ] Backend server restarted after changing keys
- [ ] Test payment intent created successfully
- [ ] Payment intent visible in Stripe dashboard

---

## 🔍 How to Find Your Correct Keys

### Method 1: From Stripe Dashboard
1. Go to https://dashboard.stripe.com/test/apikeys
2. You should see:
   - **Publishable key:** `pk_test_51SDjex...` (same as frontend)
   - **Secret key:** `sk_test_51SDjex...` (use on backend)

### Method 2: Check Your Frontend
Your frontend already has the correct account keys in:
```
src/Utils/stripe.ts
```

Just copy the secret key from there to your backend!

---

## 📊 Understanding the Error

### What Happened?
1. ✅ Your backend created a payment intent (with Account A)
2. ✅ It returned `client_secret` to your app
3. ❌ Your app tried to use it (with Account B keys)
4. ❌ Stripe said "I don't know that payment intent!"

### Why?
Payment intents are **account-specific**. A payment intent created in Account A cannot be used with Account B's keys.

### The Fix?
Make sure **both frontend and backend use the same account keys**.

---

## 🚨 Common Mistakes

### ❌ Mistake 1: Using Live Keys on One Side
```
Frontend: pk_test_... (test)
Backend:  sk_live_... (live) ← WRONG!
```

### ❌ Mistake 2: Using Different Accounts
```
Frontend: pk_test_51SDjex... (Account A)
Backend:  sk_test_51ABC123... (Account B) ← WRONG!
```

### ❌ Mistake 3: Not Restarting Backend
After changing environment variables, you MUST restart your backend server!

---

## ✅ After the Fix

Once you update the backend key, test again:

1. Open your app
2. Navigate to Subscription Plans
3. Select a plan
4. Tap "Choose Plan"
5. Payment sheet should now open successfully! 🎉

---

## 🆘 Still Not Working?

### Check 1: Print the Keys (Temporarily)
**On your backend, add this to debug:**
```javascript
console.log('Stripe key starts with:', process.env.STRIPE_SECRET_KEY.substring(0, 20));
```

Should print: `sk_test_51SDjex0ldf`

### Check 2: Verify Payment Intent Account
After creating a payment intent, log it:
```javascript
const paymentIntent = await stripe.paymentIntents.create({...});
console.log('Payment intent ID:', paymentIntent.id);
```

The ID should start with `pi_` and when you search it in your Stripe dashboard, it should appear.

### Check 3: Clear and Restart Everything
```bash
# Backend
rm -rf node_modules
npm install
# or
yarn install

# Restart server
npm start
```

---

## 📞 Need More Help?

If still not working, provide:
1. ✅ First 20 characters of your backend secret key
2. ✅ First 20 characters of your frontend publishable key
3. ✅ Payment intent ID from the error
4. ✅ Screenshot of your Stripe dashboard API keys page

**DO NOT share the full keys publicly!**

---

## 🎉 Success Indicators

You'll know it's fixed when:
- ✅ No more "No such payment_intent" errors
- ✅ Payment sheet opens successfully
- ✅ You can enter card details
- ✅ Payment processes without errors
- ✅ Payment appears in YOUR Stripe dashboard

---

## 📝 Summary

**The fix is simple:**

1. **Backend must use:** `sk_test_51SDjex0ldfFPVZfZk690VqERBFyo30sNkLoL0EgTZDENilwACEhAKZZpZE1h85Mm7mReXjgmB1wDBOnOrGlM17pe00EhdFX5BV`
2. **Update your backend `.env` file**
3. **Restart your backend server**
4. **Test again**

That's it! The error will be gone. 🚀

