// Stripe configuration
export const STRIPE_PUBLISHABLE_KEY = "pk_test_51SDjex0ldfFPVZfZt8yiiWyvgB2ixxPTjU18ziB5J26HKQm8nbixSAQcrrQJQ9gapTHCSyyMYwVwpRVoS4rowYXE002MywgNXt";
export const STRIPE_SECRET_KEY = "sk_test_51SDjex0ldfFPVZfZk690VqERBFyo30sNkLoL0EgTZDENilwACEhAKZZpZE1h85Mm7mReXjgmB1wDBOnOrGlM17pe00EhdFX5BV";

// Stripe configuration object
export const stripeConfig = {
  publishableKey: STRIPE_PUBLISHABLE_KEY,
  merchantId: 'merchant.com.letsplanadate', // You may need to update this
  urlScheme: 'letsplanadate', // Your app's URL scheme
};
