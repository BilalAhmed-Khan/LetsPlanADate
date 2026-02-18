import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useStripe } from '@stripe/stripe-react-native';
import { navigate, resetWithRoutes } from '../../Utils/navigation';
import { colors } from '../../Utils/color';
import { heightPixel } from '../../Utils/helpers';
import Text from '../Text';
import Button from '../Button';
import { DialogBox } from '../Popups/DialogBox';
import AppWrapper from '../Wrappers/Appwrapper';
import useAppSelector from '../../Hooks/useAppSelector';
import { useTranslation } from 'react-i18next';

interface StripeCheckoutProps {
  route?: {
    params?: {
      planId?: number;
      planName?: string;
      price?: string;
      interval?: string;
      stripePriceId?: string;
      planSlug?: string;
      // Coins flow
      isCoins?: boolean;
      coin_package_id?: number;
      name?: string;
    };
  };
}

const StripeCheckout: React.FC<StripeCheckoutProps> = ({ route }) => {
  const { t } = useTranslation('common');
  const { planId, planName, price, interval, planSlug, isCoins, coin_package_id, name } = route?.params || {};
  const [loading, setLoading] = useState(false);
  const [paymentReady, setPaymentReady] = useState(false);
  const [paymentIntentId, setPaymentIntentId] = useState<string | null>(null);
  const [successVisible, setSuccessVisible] = useState(false);
  const [errorVisible, setErrorVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [errorTitle, setErrorTitle] = useState<string>('Error');
  const [paymentIntentCreatedAt, setPaymentIntentCreatedAt] = useState<number | null>(null);
  
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  
  // Get auth token from Redux store
  const token = useAppSelector((state) => state.auth.token);
  
  const getAuthToken = () => {
    return token;
  };

  // Helper function to show error in DialogBox
  const showError = (title: string, message: string) => {
    setErrorTitle(title);
    setErrorMessage(message);
    setErrorVisible(true);
    console.error(`[Stripe Error] ${title}: ${message}`);
  };

  // Check if payment intent has expired (Stripe payment intents expire after 24 hours)
  const isPaymentIntentExpired = (): boolean => {
    if (!paymentIntentCreatedAt) return false;
    const now = Date.now();
    const hoursSinceCreation = (now - paymentIntentCreatedAt) / (1000 * 60 * 60);
    return hoursSinceCreation >= 24;
  };

  // Initialize payment sheet when component mounts.
  // Delay briefly so StripeProvider's native init (initStripe) can finish first—
  // it runs in a useEffect and is async; calling initPaymentSheet too soon can
  // cause "Stripe has not been initialized" on first-ever subscription.
  useEffect(() => {
    if (!price) return;
    const timer = setTimeout(() => {
      initializePaymentSheet();
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  const initializePaymentSheet = async (retryCount = 0) => {
    try {
      setLoading(true);
      
      if (!price) {
        showError('Missing Information', 'Pricing information is missing. Please go back and try again.');
        return;
      }

      // Check if payment intent expired
      if (isPaymentIntentExpired() && paymentIntentId) {
        console.warn('Payment intent expired, creating new one...');
        setPaymentIntentId(null);
        setPaymentReady(false);
      }

      console.log('Initializing payment sheet for plan:', planName, 'Amount:', price);

      // Step 1: Create payment intent and get client secret from your backend
      let response;
      try {
        response = await fetch('https://custom-dev.onlinetestingserver.com/danty-backend/api/user/payment-intent', {
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${getAuthToken()}`,
          },
          body: JSON.stringify({
            amount: parseFloat(price || '0'),
          }),
        });
      } catch (networkError: any) {
        // Network error - could be timeout, no connection, etc.
        if (retryCount < 2) {
          console.log(`Network error, retrying... (${retryCount + 1}/2)`);
          await new Promise(resolve => setTimeout(resolve, 1000 * (retryCount + 1))); // Exponential backoff
          return initializePaymentSheet(retryCount + 1);
        }
        showError(
          'Network Error',
          'Unable to connect to payment server. Please check your internet connection and try again.'
        );
        return;
      }

      if (!response.ok) {
        let errorMessage = 'Failed to create payment intent';
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorData.error || errorMessage;
          console.error('Payment intent API error:', errorData);
        } catch {
          const errorText = await response.text();
          console.error('Payment intent error (text):', errorText);
          errorMessage = errorText || errorMessage;
        }
        
        // Retry on server errors (5xx)
        if (response.status >= 500 && retryCount < 2) {
          console.log(`Server error, retrying... (${retryCount + 1}/2)`);
          await new Promise(resolve => setTimeout(resolve, 1000 * (retryCount + 1)));
          return initializePaymentSheet(retryCount + 1);
        }
        
        showError('Payment Setup Failed', errorMessage);
        return;
      }

      const responseData = await response.json();
      console.log('Backend response:', responseData);
      
      const { client_secret } = responseData;

      if (!client_secret) {
        showError('Invalid Response', 'No payment secret received from server. Please try again.');
        return;
      }

      console.log('Payment intent created successfully');
      console.log('Client secret (first 20 chars):', client_secret.substring(0, 20) + '...');
      
      // Extract payment intent ID from client secret
      const paymentIntentId = client_secret.split('_secret_')[0];
      setPaymentIntentId(paymentIntentId);
      setPaymentIntentCreatedAt(Date.now()); // Track when payment intent was created
      
      console.log('🔍 DEBUG: Payment intent ID:', paymentIntentId);
      console.log('🔍 DEBUG: Check this ID in your Stripe dashboard!');

      // Step 2: Initialize the payment sheet with just the client secret
      const { error } = await initPaymentSheet({
        merchantDisplayName: 'LetsPlanADate',
        paymentIntentClientSecret: client_secret,
        allowsDelayedPaymentMethods: true,
        defaultBillingDetails: {
          name: 'User',
          email: 'user@example.com',
          address: {
            country: 'US',
            line1: '123 Main St',
            city: 'New York',
            state: 'NY',
            postalCode: '10001',
          },
        },
        // Remove appearance customization that might cause issues
      });

      if (error) {
        console.error('Payment sheet initialization error:', error);
        console.error('Error code:', error.code);
        console.error('Error message:', error.message);
        
        // Retry when Stripe native SDK wasn't ready yet (common on first subscription).
        // StripeProvider initializes asynchronously; we may have called initPaymentSheet too early.
        const isStripeNotReady =
          typeof error?.message === 'string' &&
          (error.message.includes('Stripe has not been initialized') ||
            error.message.includes('has not been initialized'));
        if (isStripeNotReady && retryCount < 2) {
          const delay = 350 * (retryCount + 1);
          console.log(`[Stripe] SDK not ready, retrying in ${delay}ms (attempt ${retryCount + 1}/2)`);
          await new Promise((r) => setTimeout(r, delay));
          return initializePaymentSheet(retryCount + 1);
        }

        // Check for network/DNS errors
        if (error.message?.includes('Unable to resolve host') || 
            error.message?.includes('No address associated with hostname') ||
            error.message?.includes('IOException') ||
            error.message?.includes('Network request failed')) {
          showError(
            'Connection Error',
            'Unable to connect to payment service. Please check your internet connection and try again.'
          );
        } else if (error.code === 'Failed' && error.message?.includes('No such payment_intent')) {
          showError(
            '⚠️ Configuration Error',
            'Stripe key mismatch detected!\n\n' +
            'Your backend Stripe secret key does not match your frontend publishable key.\n\n' +
            'Please contact support if this issue persists.'
          );
        } else if (error.code === 'Failed' && error.message?.includes('expired')) {
          showError(
            'Payment Expired',
            'The payment session has expired. Please try again.'
          );
          setPaymentIntentId(null);
          setPaymentReady(false);
        } else {
          showError('Payment Setup Failed', error.message || 'Failed to initialize payment sheet. Please try again.');
        }
      } else {
        console.log('✅ Payment sheet initialized successfully');
        console.log('🔍 DEBUG: Payment sheet should now be ready');
        setPaymentReady(true);
      }
    } catch (error: any) {
      console.error('Initialize payment sheet error:', error);
      const errorMsg = error.message || 'Failed to initialize payment';
      
      // Check for common error types
      if (error.message?.includes('Network request failed') || error.message?.includes('timeout')) {
        showError('Connection Error', 'Unable to connect to payment server. Please check your internet connection and try again.');
      } else {
        showError('Initialization Error', errorMsg);
      }
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = async () => {
    try {
      // Check if payment intent expired before attempting payment
      if (isPaymentIntentExpired()) {
        showError(
          'Payment Expired',
          'The payment session has expired. Please set up a new payment.'
        );
        setPaymentIntentId(null);
        setPaymentReady(false);
        return;
      }

      setLoading(true);

      console.log('Presenting payment sheet...');

      // Present the payment sheet
      const { error, paymentOption } = await presentPaymentSheet();

      if (error) {
        console.error('Payment sheet error:', error);
        console.error('Error code:', error.code);
        console.error('Error type:', error.type);
        
        // Handle specific Stripe error codes
        let errorTitle = 'Payment Failed';
        let errorMessage = error.message || 'Payment could not be processed.';
        
        // Check for network/DNS errors
        if (error.message?.includes('Unable to resolve host') || 
            error.message?.includes('No address associated with hostname') ||
            error.message?.includes('IOException') ||
            error.message?.includes('Network request failed')) {
          errorTitle = 'Connection Error';
          errorMessage = 'Unable to connect to payment service. Please check your internet connection and try again.';
        } else if (error.code === 'Canceled') {
          errorTitle = 'Payment Canceled';
          errorMessage = 'Payment was canceled. You can try again when ready.';
        } else if (error.code === 'Failed' || error.type === 'Failed') {
          errorTitle = 'Payment Failed';
          if (error.message?.includes('card')) {
            errorMessage = 'Your card was declined. Please check your card details or try a different payment method.';
          } else if (error.message?.includes('insufficient')) {
            errorMessage = 'Insufficient funds. Please use a different payment method.';
          } else if (error.message?.includes('expired')) {
            errorMessage = 'Your payment session has expired. Please try again.';
          } else {
            errorMessage = error.message || 'Payment could not be completed. Please try again.';
          }
        } else if (error.code === 'Unknown') {
          errorTitle = 'Payment Error';
          errorMessage = 'An unexpected error occurred. Please try again or contact support if the issue persists.';
        }
        
        showError(errorTitle, errorMessage);
        return;
      }

      console.log('Payment successful!', paymentOption);

      // Post-payment handling
      if (!paymentIntentId) {
        console.error('No payment intent ID available');
        showError('Payment Error', 'Payment intent ID not found. Please try again.');
        return;
      }

      // Wait a moment for the charge to be fully processed (especially important for first-time subscriptions)
      console.log('Waiting for charge to be processed...');
      await new Promise(resolve => setTimeout(resolve, 1500));

      if (isCoins) {
        // For coins, call the purchase API after successful payment
        if (!coin_package_id) {
          showError('Missing Information', 'Coin package ID not found. Please try again.');
          return;
        }

        try {
          // Call purchase API with payment intent ID
          // The backend should extract the payment method from the payment intent
          const purchaseResponse = await fetch(
            'https://custom-dev.onlinetestingserver.com/danty-backend/api/user/coins/purchase',
            {
              method: 'POST',
              headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                Authorization: `Bearer ${getAuthToken()}`,
              },
              body: JSON.stringify({
                coin_package_id: coin_package_id,
                payment_method: paymentIntentId, // Backend will extract payment method from payment intent
              }),
            },
          );

          if (!purchaseResponse.ok) {
            let errorMessage = 'Coin purchase failed';
            try {
              const errorData = await purchaseResponse.json();
              errorMessage = errorData.message || errorData.error || errorMessage;
            } catch {
              errorMessage = await purchaseResponse.text().catch(() => errorMessage);
            }
            throw new Error(errorMessage);
          }

          console.log('✅ Coin purchase successful');
          setSuccessVisible(true);
        } catch (purchaseError: any) {
          console.error('Coin purchase error:', purchaseError);
          const errorMsg = purchaseError?.message || 'Purchase failed. Please try again.';
          
          // Check if it's a network error
          if (purchaseError?.message?.includes('Network') || purchaseError?.message?.includes('fetch')) {
            showError('Connection Error', 'Unable to complete purchase. Please check your internet connection and try again.');
          } else {
            showError('Purchase Failed', errorMsg);
          }
        }
        return;
      }

      // Helper function to create subscription with retry logic
      const createSubscriptionWithRetry = async (retryCount = 0): Promise<{ success: boolean; errorMessage?: string }> => {
        const maxRetries = 3;
        const baseDelay = 1000; // Start with 1 second delay

        try {
          const subscriptionResponse = await fetch('https://custom-dev.onlinetestingserver.com/danty-backend/api/user/subscribe', {
            method: 'POST',
            headers: {
              'Accept': 'application/json',
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${getAuthToken()}`,
            },
            body: JSON.stringify({
              plan_slug: planSlug || getPlanSlug(planName || ''),
              plan_id: planId,
              payment_intent_id: paymentIntentId,
            }),
          });

          if (!subscriptionResponse.ok) {
            const contentType = subscriptionResponse.headers.get('Content-Type') || '';
            let errorMessage = 'Subscription failed';
            
            if (contentType.includes('application/json')) {
              const errJson = await subscriptionResponse.json();
              errorMessage = errJson?.message || errJson?.error || 'Subscription failed';
              
              // Check for the specific "Unable to get card details from charge" error
              // This happens when the charge isn't fully processed yet (common on first subscription)
              const isCardDetailsError = 
                errorMessage.toLowerCase().includes('unable to get card details') ||
                errorMessage.toLowerCase().includes('card details from charge') ||
                (subscriptionResponse.status === 422 && errorMessage.toLowerCase().includes('card'));

              if (isCardDetailsError && retryCount < maxRetries) {
                // Wait with exponential backoff before retrying
                const delay = baseDelay * Math.pow(2, retryCount);
                console.log(`Card details not ready yet, retrying in ${delay}ms... (attempt ${retryCount + 1}/${maxRetries})`);
                await new Promise(resolve => setTimeout(resolve, delay));
                return createSubscriptionWithRetry(retryCount + 1);
              }
              
              // Check for other specific error types
              if (errJson?.errors?.payment_intent_id) {
                errorMessage = 'Payment intent not found. The payment may have expired or been invalidated.';
              } else if (errJson?.errors?.plan_id || errJson?.errors?.plan_slug) {
                errorMessage = 'Invalid subscription plan. Please try selecting a plan again.';
              }
            } else {
              errorMessage = await subscriptionResponse.text();
            }
            
            console.error('Subscription error:', errorMessage);
            console.error('Subscription response status:', subscriptionResponse.status);
            return { success: false, errorMessage };
          } else {
            const subscriptionData = await subscriptionResponse.json();
            console.log('Subscription created:', subscriptionData);
            return { success: true };
          }
        } catch (subscriptionError: any) {
          console.error('Subscription API error:', subscriptionError);
          
          // Check for network errors
          if (subscriptionError?.message?.includes('Network') || subscriptionError?.message?.includes('fetch')) {
            return { 
              success: false, 
              errorMessage: 'Unable to connect to server. Your payment may have succeeded, but subscription setup failed. Please contact support.' 
            };
          } else {
            return { 
              success: false, 
              errorMessage: subscriptionError?.message || 'Subscription request failed. Please contact support.' 
            };
          }
        }
      };

      const subscriptionResult = await createSubscriptionWithRetry();

      if (subscriptionResult.success) {
        setSuccessVisible(true);
      } else {
        showError(
          'Subscription Failed',
          subscriptionResult.errorMessage || 
          'Unable to activate your subscription. Your payment may have succeeded, but subscription setup failed. Please contact support or try again.'
        );
      }
    } catch (error: any) {
      console.error('Payment error:', error);
      const errorMsg = error.message || 'Payment failed. Please try again.';
      
      if (error.message?.includes('Network') || error.message?.includes('fetch')) {
        showError('Connection Error', 'Unable to process payment. Please check your internet connection and try again.');
      } else {
        showError('Payment Error', errorMsg);
      }
    } finally {
      setLoading(false);
    }
  };

  const getPlanSlug = (planName: string): string => {
    const planSlugMap: { [key: string]: string } = {
      'Basic Monthly': 'basic-monthly',
      'Basic Yearly': 'basic-yearly',
      'Standard Monthly': 'standard-monthly',
      'Standard Yearly': 'standard-yearly',
      'Premium Monthly': 'premium-monthly',
      'Premium Yearly': 'premium-yearly',
    };
    
    return planSlugMap[planName] || 'basic-monthly';
  };

  // Check if we have required data
  if ((!planId || !planName) && !isCoins) {
    return (
      <AppWrapper scroll contentContainerStyle={{ paddingTop: '2%', justifyContent: 'center', alignItems: 'center', flex: 1 }}>
        <Text family="PlusJakartaSans" size={16} style={{ textAlign: 'center', color: colors.red }}>
          {t('payment.missingPlanInfo')}
        </Text>
        <Button
          text={t('payment.goBack')}
          onPress={() => navigate('AppNavigation', { screen: 'SubscrptionPlan' })}
          style={{ marginTop: heightPixel(20) }}
        />
      </AppWrapper>
    );
  }

  if (loading) {
    return (
      <AppWrapper scroll contentContainerStyle={{ paddingTop: '2%', justifyContent: 'center', alignItems: 'center', flex: 1 }}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text family="PlusJakartaSans" size={16} style={{ marginTop: heightPixel(20) }}>
          {paymentReady ? t('payment.loadingProcessing') : t('payment.loadingSettingUp')}
        </Text>
      </AppWrapper>
    );
  }

  return (
    <AppWrapper scroll contentContainerStyle={{ paddingTop: '2%', paddingHorizontal: '5%' }}>
      <View style={{ alignItems: 'center', marginBottom: heightPixel(30) }}>
        <Text size={24} family="JosefinSans" weight="bold" style={{ marginBottom: heightPixel(10), textAlign: 'center' }}>
          {isCoins ? t('payment.titleCoins') : t('payment.titleSubscription')}
        </Text>
        <Text size={14} family="PlusJakartaSans" style={{ textAlign: 'center', color: colors.gray }}>
          {t('payment.subtitleStripe')}
        </Text>
      </View>
      
      <View style={{ 
        backgroundColor: '#F8F9FA', 
        borderRadius: 12, 
        padding: heightPixel(20),
        marginBottom: heightPixel(30),
        borderWidth: 1,
        borderColor: '#E0E0E0',
        width: '100%',
      }}>
        <Text size={18} family="JosefinSans" weight="semibold" style={{ marginBottom: heightPixel(15) }}>
          {isCoins ? t('payment.orderDetails') : t('payment.subscriptionDetails')}
        </Text>
        
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: heightPixel(10) }}>
          <Text size={15} family="PlusJakartaSans" style={{ color: colors.gray }}>
            {isCoins ? t('payment.labelPackage') : t('payment.labelPlan')}
          </Text>
          <Text size={15} family="PlusJakartaSans" weight="semibold">
            {isCoins ? (name || t('payment.coinsPackageFallback')) : planName}
          </Text>
        </View>
        
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: heightPixel(10) }}>
          {!isCoins && (
          <Text size={15} family="PlusJakartaSans" style={{ color: colors.gray }}>
            {t('payment.labelBilling')}
          </Text>
          )}
          {!isCoins && (
          <Text size={15} family="PlusJakartaSans" weight="semibold">
            {interval}
          </Text>
          )}
        </View>
        
        <View style={{ 
          height: 1, 
          backgroundColor: '#E0E0E0', 
          marginVertical: heightPixel(15) 
        }} />
        
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text size={18} family="JosefinSans" weight="bold">
            {t('payment.labelTotal')}
          </Text>
          <Text size={20} family="JosefinSans" weight="bold" style={{ color: colors.black }}>
            ${price}
          </Text>
        </View>
      </View>

      <Button
        text={paymentReady ? t('payment.buttonPayNow') : t('payment.buttonRetry')}
        onPress={paymentReady ? handlePayment : initializePaymentSheet}
        disabled={loading}
        style={{ marginBottom: heightPixel(5) }}
      />

      <Button
        text={t('payment.buttonCancel')}
        secondary
        onPress={() => navigate('AppNavigation', { screen: 'SubscrptionPlan' })}
        disabled={loading}
      />

      <View style={{ marginTop: heightPixel(20), alignItems: 'center' }}>
        <Text size={12} family="PlusJakartaSans" style={{ color: colors.gray, textAlign: 'center' }}>
          {t('payment.secureLine1')}
        </Text>
        <Text size={12} family="PlusJakartaSans" style={{ color: colors.gray, textAlign: 'center', marginTop: heightPixel(5) }}>
          {t('payment.secureLine2')}
        </Text>
      </View>

      <DialogBox
        visible={successVisible}
        onClose={() => setSuccessVisible(false)}
        heading={t('payment.successTitle')}
        subheading={t('payment.successMessage')}
        status="correct"
        button={[
          {
            text: t('payment.buttonOk'),
            onPress: () => {
              setSuccessVisible(false);
              if (isCoins) {
                resetWithRoutes([
                  { name: 'DrawerNavigation' },
                  { name: 'CoinStore' },
                ], 1);
              } else {
                resetWithRoutes([
                  { name: 'DrawerNavigation' },
                  { name: 'SubscriptionLogs' },
                ], 1);
              }
            },
          },
        ]}
      />

      <DialogBox
        visible={errorVisible}
        onClose={() => setErrorVisible(false)}
        heading={errorTitle}
        subheading={errorMessage}
        status="warning"
        button={[
          {
            text: t('payment.buttonOKUpper'),
            onPress: () => {
              setErrorVisible(false);
            },
          },
          ...(errorTitle.includes('Expired') || errorTitle.includes('Connection Error') || errorTitle.includes('Network Error') ? [
            {
              text: 'Retry',
              onPress: () => {
                setErrorVisible(false);
                if (errorTitle.includes('Expired')) {
                  // Reset payment intent and reinitialize
                  setPaymentIntentId(null);
                  setPaymentReady(false);
                  initializePaymentSheet();
                } else {
                  // Retry the current operation
                  if (paymentReady) {
                    handlePayment();
                  } else {
                    initializePaymentSheet();
                  }
                }
              },
            },
          ] : []),
        ]}
      />
    </AppWrapper>
  );
};

export default StripeCheckout;
