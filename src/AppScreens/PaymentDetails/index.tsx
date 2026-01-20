import { Alert, TouchableOpacity, View } from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Text from '../../Components/Text';
import { styles } from './styles';
import InputField from '../../Components/InputField';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import { colors } from '../../Utils/color';
import InputFieldwhite from '../../Components/InputFieldwhite';
import { Formik } from 'formik';
import Button from '../../Components/Button';
import { DialogBox } from '../../Components/Popups/DialogBox';
import React, { useEffect, useState } from 'react';
import { navigate } from '../../Utils/navigation';
import { CardField, useStripe } from '@stripe/stripe-react-native';
import useAppSelector from '../../Hooks/useAppSelector';
import AppNavigator from '../../Navigation/AppNavigator';
import { resetWithRoutes } from '../../Utils/navigation';

const PaymentDetails = ({ route }: { route: any }) => {
  const [isDialogVisible, setDialogVisible] = useState(false);
  const [boostSuccessful, setBoostSuccessful] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [cardComplete, setCardComplete] = useState(false);
  const [paymentReady, setPaymentReady] = useState(false);
  const [paymentIntentId, setPaymentIntentId] = useState<string | null>(null);

  const { boost, coin_package_id, price, name } = route?.params ?? {};

  const { createPaymentMethod, initPaymentSheet, presentPaymentSheet } = useStripe();
  const token = useAppSelector((state) => state.auth.token);

  // Initialize Stripe Payment Sheet for Boost flow
  const initializeBoostPaymentSheet = async () => {
    try {
      setIsProcessing(true);

      const response = await fetch(
        'https://custom-dev.onlinetestingserver.com/danty-backend/api/user/profile/boost/intent',
        {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            amount: 50.0, // Boost profile fixed amount
          }),
        },
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || 'Failed to create payment intent for boost');
      }

      const data = await response.json();
      // API should return client secret for Stripe; support both flat and nested structures
      const clientSecret: string | undefined =
        data?.client_secret ||
        data?.data?.client_secret;

      if (!clientSecret) {
        throw new Error('No client secret received for boost payment');
      }

      const piId = clientSecret.split('_secret_')[0];
      setPaymentIntentId(piId);

      const { error } = await initPaymentSheet({
        merchantDisplayName: 'LetsPlanADate',
        paymentIntentClientSecret: clientSecret,
        allowsDelayedPaymentMethods: true,
      });

      if (error) {
        throw new Error(error.message);
      }

      setPaymentReady(true);
    } catch (e: any) {
      Alert.alert('Error', e?.message || 'Failed to initialize boost payment');
      setPaymentReady(false);
      setPaymentIntentId(null);
    } finally {
      setIsProcessing(false);
    }
  };

  useEffect(() => {
    if (boost) {
      // Prepare Stripe payment sheet as soon as user lands on Boost payment screen
      initializeBoostPaymentSheet();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [boost]);

  const handleCoinPurchase = async (values: any) => {
    try {
      setIsProcessing(true);

      if (!cardComplete) {
        Alert.alert('Card details missing', 'Please enter complete card details.');
        setIsProcessing(false);
        return;
      }

      // 1) Create a PaymentMethod from the entered card
      const { error, paymentMethod } = await createPaymentMethod({
        paymentMethodType: 'Card',
        paymentMethodData: {
          billingDetails: {
            address: {
              postalCode: values?.zipcode,
            },
          },
        },
      });

      if (error) {
        Alert.alert('Payment error', error.message || 'Unable to create payment method');
        setIsProcessing(false);
        return;
      }

      if (!paymentMethod?.id) {
        Alert.alert('Payment error', 'No payment method returned');
        setIsProcessing(false);
        return;
      }

      // 2) Call backend to purchase coins
      const res = await fetch(
        'https://custom-dev.onlinetestingserver.com/danty-backend/api/user/coins/purchase',
        {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            coin_package_id: coin_package_id,
            payment_method: paymentMethod.id,
          }),
        },
      );

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({ message: 'Coin purchase failed' }));
        throw new Error(errorData.message || errorData.error || 'Coin purchase failed');
      }

      setDialogVisible(true);
    } catch (e: any) {
      Alert.alert('Purchase failed', e?.message || 'Please try again');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleBoostPayment = async () => {
    try {
      setIsProcessing(true);

      if (!paymentReady || !paymentIntentId) {
        Alert.alert('Payment not ready', 'Payment is not ready yet. Please try again.');
        setIsProcessing(false);
        return;
      }

      // Present Stripe payment sheet
      const { error } = await presentPaymentSheet();

      if (error) {
        Alert.alert(`Payment error`, error.message || 'Payment failed. Please try again.');
        setIsProcessing(false);
        return;
      }

      // Stripe payment successful - confirm boost with backend using payment_intent_id
      if (!paymentIntentId) {
        throw new Error('Missing payment intent id for boost confirmation');
      }

      const confirmResponse = await fetch(
        'https://custom-dev.onlinetestingserver.com/danty-backend/api/user/profile/boost/confirm',
        {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            payment_intent_id: paymentIntentId,
          }),
        },
      );

      if (!confirmResponse.ok) {
        const errorData = await confirmResponse.json().catch(() => ({}));
        const message =
          errorData?.message ||
          errorData?.error ||
          'Failed to confirm boost payment. Please contact support.';
        throw new Error(message);
      }

      // Backend confirmation successful - show success modal
      setBoostSuccessful(true);
      setPaymentReady(false);
      setPaymentIntentId(null);
    } catch (e: any) {
      Alert.alert('Purchase failed', e?.message || 'Please try again');
    } finally {
      setIsProcessing(false);
    }
  };
  return (
    <Formik
      initialValues={{
        CardholderName: '',
        zipcode: '',
      }}
      onSubmit={values => {
        if (boost) {
          if (paymentReady) {
            handleBoostPayment();
          } else {
            initializeBoostPaymentSheet();
          }
        } else if (coin_package_id) {
          handleCoinPurchase(values);
        } else {
          setDialogVisible(true);
        }
      }}>
      {({ handleSubmit }) => (
        <AppWrapper scroll contentContainerStyle={{ paddingTop: '2%' }}>
          <Text size={15} family="PlusJakartaSans" weight='medium' style={styles.sub}>
            Enter your credit/debit card details to proceed with payment
          </Text>
          {coin_package_id ? (
            <>
              <Text family="JosefinSans" weight="bold" size={20} style={{ marginTop: heightPixel(10) }}>
                {name || 'Coins Package'}
              </Text>
              <Text family="JosefinSans" weight="bold" size={20} style={{ marginTop: heightPixel(6), marginBottom: heightPixel(10) }}>
                Billing Price: ${Number(price || 0).toFixed(2)}
              </Text>
            </>
          ) : boost ? (
            <Text family="JosefinSans" weight="bold" size={20} style={{ marginBottom: heightPixel(10) }}>
              Billing Price: $50.00
            </Text>
          ) : (
            <Text family="JosefinSans" weight="bold" size={20} style={{ marginBottom: heightPixel(10) }}>
              Billing Price: 0.00
            </Text>
          )}
          
          {!boost && (
            <View style={styles.whiteConatiner}>
              <Text
                family="JosefinSans"
                size={14}
                weight="bold"
                style={{ 
                  fontSize: 14,
                  color: colors.darkBlack,
                  marginTop: heightPixel(6),
                  marginLeft: widthPixel(10),
                  marginBottom: heightPixel(10),
                }}>
                Card Number, Expiry, CVV *
              </Text>
                <CardField
                postalCodeEnabled={false}
                placeholders={{
                  number: '4242 4242 4242 4242',
                  expiration: 'MM/YY',
                  cvc: 'CVC',
                }}
                cardStyle={{
                  backgroundColor: '#FFFFFF',
                  textColor: '#242E49',
                  borderWidth: 1.5,
                  borderColor: colors.lightGray,
                  borderRadius: heightPixel(16),
                  fontSize: 16,
                }}
                style={{
                  width: '100%',
                  height: heightPixel(56),
                  marginVertical: heightPixel(5),
                  borderRadius: heightPixel(16),
                  }}
                  onCardChange={(cardDetails) => {
                    setCardComplete(!!cardDetails?.complete);
                  }}
              />

              <View style={{ flexDirection: 'row', gap: widthPixel(10), marginTop: heightPixel(12) }}>
                <View style={{ flex: 1 }}>
                  <Text family="JosefinSans" size={12} style={{ marginLeft: widthPixel(10), color: colors.darkBlack }}>CVV</Text>
                  <View style={{ height: heightPixel(48), borderRadius: heightPixel(16), borderWidth: 1.5, borderColor: colors.lightGray, justifyContent: 'center', paddingHorizontal: widthPixel(14), backgroundColor: '#FFFFFF' }}>
                    <Text size={12} family="PlusJakartaSans" style={{ color: colors.placeholder }}>
                      Enter inside the card field above
                    </Text>
                  </View>
                </View>
                <View style={{ flex: 1 }}>
                  <Text family="JosefinSans" size={12} style={{ marginLeft: widthPixel(10), color: colors.darkBlack }}>Expiry Date</Text>
                  <View style={{ height: heightPixel(48), borderRadius: heightPixel(16), borderWidth: 1.5, borderColor: colors.lightGray, justifyContent: 'center', paddingHorizontal: widthPixel(14), backgroundColor: '#FFFFFF' }}>
                    <Text size={12} family="PlusJakartaSans" style={{ color: colors.placeholder }}>
                      Enter inside the card field above
                    </Text>
                  </View>
                </View>
              </View>

              <InputFieldwhite
                returnKeyType='done'
                name="zipcode"
                label="Billing Zip Code"
                placeholder="Enter billing zip code"
                placeholderTextColor={colors.darkBlue}
                required
                maxLength={6}
                keyboardType='number-pad'
              />
            </View>
          )}
          
          <Button
            text={boost ? (paymentReady ? 'Pay Now' : 'Retry') : 'Pay Now'}
            onPress={handleSubmit}
            isLoading={isProcessing}
            disabled={isProcessing}
          />
          
          {/* <TouchableOpacity
            onPress={() => {
              navigate('AppNavigation', { screen: 'PaymentMethods' });
            }}
            style={{ marginTop: heightPixel(20), alignSelf: 'center' }}>
            <Text
              size={16}
              family="JosefinSans"
              weight="semibold"
              style={styles.other}>
              Other payment methods
            </Text>
          </TouchableOpacity> */}
          
          <DialogBox
            visible={isDialogVisible}
            onClose={() => {
              setDialogVisible(false);
              if (coin_package_id) {
                resetWithRoutes([
                  { name: 'DrawerNavigation' },
                  { name: 'CoinStore' },
                ], 1);
              }
            }}
            heading="Successful"
            subheading="Payment successfully made!"
            status="correct"
            button={[
              {
                text: 'Ok',
                onPress: () => {
                  setDialogVisible(false);
                  if (coin_package_id) {
                    resetWithRoutes([
                      { name: 'DrawerNavigation' },
                      { name: 'CoinStore' },
                    ], 1);
                  }
                },
              },
            ]}
          />

          <DialogBox
            visible={boostSuccessful}
            status="correct"
            heading="Boost Successful"
            subheading="Your profile is now on Boost!"
            onClose={() => setBoostSuccessful(false)}
            button={[
              {
                text: 'Ok',
                onPress: () => {
                  setBoostSuccessful(false);
                  navigate('DrawerNavigation', {
                    screen: 'BottomNavigation',
                    params: {
                      screen: 'SettingsStack',
                    },
                  });
                },
              },
            ]}
          />
        </AppWrapper>
      )}
    </Formik>
  );
};
export default PaymentDetails;
