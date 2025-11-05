import React, { useState, useEffect } from 'react';
import { View, Alert, ActivityIndicator } from 'react-native';
import { useStripe } from '@stripe/stripe-react-native';
import { navigate, resetWithRoutes } from '../../Utils/navigation';
import { colors } from '../../Utils/color';
import { heightPixel } from '../../Utils/helpers';
import Text from '../Text';
import Button from '../Button';
import { DialogBox } from '../Popups/DialogBox';
import AppWrapper from '../Wrappers/Appwrapper';
import useAppSelector from '../../Hooks/useAppSelector';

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
  const { planId, planName, price, interval, planSlug, isCoins, coin_package_id, name } = route?.params || {};
  const [loading, setLoading] = useState(false);
  const [paymentReady, setPaymentReady] = useState(false);
  const [paymentIntentId, setPaymentIntentId] = useState<string | null>(null);
  const [successVisible, setSuccessVisible] = useState(false);
  
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  
  // Get auth token from Redux store
  const token = useAppSelector((state) => state.auth.token);
  
  const getAuthToken = () => {
    return token;
  };

  // Initialize payment sheet when component mounts
  useEffect(() => {
    initializePaymentSheet();
  }, []);

  const initializePaymentSheet = async () => {
    try {
      setLoading(true);
      
      if (!price) {
        Alert.alert('Error', 'Missing pricing information');
        return;
      }

      console.log('Initializing payment sheet for plan:', planName, 'Amount:', price);

      // Step 1: Create payment intent and get client secret from your backend
      const response = await fetch('https://custom-dev.onlinetestingserver.com/danty-backend/api/user/payment-intent', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getAuthToken()}`,
        },
        body: JSON.stringify({
          amount: parseFloat(price || '0'),
          // Pass identifiers for backend reconciliation if needed
          plan_id: isCoins ? undefined : planId,
          plan_slug: isCoins ? 'coins' : planSlug,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Payment intent error:', errorText);
        throw new Error('Failed to create payment intent');
      }

      const responseData = await response.json();
      console.log('Backend response:', responseData);
      
      const { client_secret } = responseData;

      if (!client_secret) {
        throw new Error('No client secret received');
      }

      console.log('Payment intent created successfully');
      console.log('Client secret (first 20 chars):', client_secret.substring(0, 20) + '...');
      
      // Extract payment intent ID from client secret
      const paymentIntentId = client_secret.split('_secret_')[0];
      setPaymentIntentId(paymentIntentId);
      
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
        
        // Check for key mismatch
        if (error.code === 'Failed' && error.message?.includes('No such payment_intent')) {
          Alert.alert(
            '⚠️ Configuration Error',
            'Stripe key mismatch detected!\n\n' +
            'Your backend Stripe secret key does not match your frontend publishable key.\n\n' +
            'Please ensure your backend uses:\n' +
            'sk_test_51SDjex0ldfFPVZfZk690VqERBFyo30sNkLoL0EgTZDENilwACEhAKZZpZE1h85Mm7mReXjgmB1wDBOnOrGlM17pe00EhdFX5BV',
            [{ text: 'OK' }]
          );
        } else {
          Alert.alert('Error', error.message);
        }
      } else {
        console.log('✅ Payment sheet initialized successfully');
        console.log('🔍 DEBUG: Payment sheet should now be ready');
        setPaymentReady(true);
      }
    } catch (error: any) {
      console.error('Initialize payment sheet error:', error);
      Alert.alert('Error', error.message || 'Failed to initialize payment');
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = async () => {
    try {
      setLoading(true);

      console.log('Presenting payment sheet...');

      // Present the payment sheet
      const { error, paymentOption } = await presentPaymentSheet();

      if (error) {
        console.error('Payment sheet error:', error);
        Alert.alert(`Error code: ${error.code}`, error.message);
        return;
      }

      console.log('Payment successful!', paymentOption);

      // Post-payment handling
      if (!paymentIntentId) {
        console.error('No payment intent ID available');
        Alert.alert('Error', 'Payment intent ID not found');
        return;
      }

      if (isCoins) {
        // For coins, call the purchase API after successful payment
        if (!coin_package_id) {
          Alert.alert('Error', 'Coin package ID not found');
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
            const errorData = await purchaseResponse.json().catch(() => ({ message: 'Coin purchase failed' }));
            throw new Error(errorData.message || errorData.error || 'Coin purchase failed');
          }

          console.log('✅ Coin purchase successful');
          setSuccessVisible(true);
        } catch (purchaseError: any) {
          console.error('Coin purchase error:', purchaseError);
          Alert.alert('Purchase failed', purchaseError?.message || 'Please try again');
        }
        return;
      }

      let subscriptionSucceeded = false;
      let subscriptionErrorMessage: string | undefined;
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
          if (contentType.includes('application/json')) {
            const errJson = await subscriptionResponse.json();
            subscriptionErrorMessage = errJson?.message || errJson?.error || 'Subscription failed';
          } else {
            subscriptionErrorMessage = await subscriptionResponse.text();
          }
          console.error('Subscription error:', subscriptionErrorMessage);
        } else {
          const subscriptionData = await subscriptionResponse.json();
          console.log('Subscription created:', subscriptionData);
          subscriptionSucceeded = true;
        }
      } catch (subscriptionError) {
        console.error('Subscription API error:', subscriptionError);
        subscriptionErrorMessage = 'Subscription request failed';
      }

      if (subscriptionSucceeded) {
        setSuccessVisible(true);
      } else {
        Alert.alert(
          'Subscription failed',
          subscriptionErrorMessage || 'Unable to activate your subscription. Your payment may have succeeded, but subscription setup failed. Please contact support or try again.',
          [
            {
              text: 'OK',
            },
          ]
        );
      }
    } catch (error: any) {
      console.error('Payment error:', error);
      Alert.alert('Error', error.message || 'Payment failed. Please try again.');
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
          Missing plan information. Please go back and select a plan.
        </Text>
        <Button
          text="Go Back"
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
          {paymentReady ? 'Processing payment...' : 'Setting up payment...'}
        </Text>
      </AppWrapper>
    );
  }

  return (
    <AppWrapper scroll contentContainerStyle={{ paddingTop: '2%', paddingHorizontal: '5%' }}>
      <View style={{ alignItems: 'center', marginBottom: heightPixel(30) }}>
        <Text size={24} family="JosefinSans" weight="bold" style={{ marginBottom: heightPixel(10), textAlign: 'center' }}>
          {isCoins ? 'Complete Your Purchase' : 'Complete Your Subscription'}
        </Text>
        <Text size={14} family="PlusJakartaSans" style={{ textAlign: 'center', color: colors.gray }}>
          Secure payment powered by Stripe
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
          {isCoins ? 'Order Details' : 'Subscription Details'}
        </Text>
        
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: heightPixel(10) }}>
          <Text size={15} family="PlusJakartaSans" style={{ color: colors.gray }}>
            {isCoins ? 'Package:' : 'Plan:'}
          </Text>
          <Text size={15} family="PlusJakartaSans" weight="semibold">
            {isCoins ? (name || 'Coins Package') : planName}
          </Text>
        </View>
        
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: heightPixel(10) }}>
          {!isCoins && (
          <Text size={15} family="PlusJakartaSans" style={{ color: colors.gray }}>
            Billing:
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
            Total:
          </Text>
          <Text size={20} family="JosefinSans" weight="bold" style={{ color: colors.black }}>
            ${price}
          </Text>
        </View>
      </View>

      <Button
        text={paymentReady ? "Pay Now" : "Retry"}
        onPress={paymentReady ? handlePayment : initializePaymentSheet}
        disabled={loading}
        style={{ marginBottom: heightPixel(5) }}
      />

      <Button
        text="Cancel"
        secondary
        onPress={() => navigate('AppNavigation', { screen: 'SubscrptionPlan' })}
        disabled={loading}
      />

      <View style={{ marginTop: heightPixel(20), alignItems: 'center' }}>
        <Text size={12} family="PlusJakartaSans" style={{ color: colors.gray, textAlign: 'center' }}>
          Your payment information is secure and encrypted.
        </Text>
        <Text size={12} family="PlusJakartaSans" style={{ color: colors.gray, textAlign: 'center', marginTop: heightPixel(5) }}>
          You can cancel your subscription at any time.
        </Text>
      </View>

      <DialogBox
        visible={successVisible}
        onClose={() => setSuccessVisible(false)}
        heading="Successful"
        subheading={`Payment successfully made!`}
        status="correct"
        button={[
          {
            text: 'Ok',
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
    </AppWrapper>
  );
};

export default StripeCheckout;
