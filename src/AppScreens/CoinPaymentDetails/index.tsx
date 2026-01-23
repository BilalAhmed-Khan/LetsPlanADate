import React, { useEffect, useState } from 'react';
import { Alert, View, ActivityIndicator, TouchableOpacity, Image } from 'react-native';
import { Formik } from 'formik';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Text from '../../Components/Text';
import Button from '../../Components/Button';
import { colors } from '../../Utils/color';
import { heightPixel } from '../../Utils/helpers';
import { useStripe } from '@stripe/stripe-react-native';
import { DialogBox } from '../../Components/Popups/DialogBox';
import { usePurchaseCoinsMutation } from '../../Redux/Apis/User';
import { goBack, resetWithRoutes } from '../../Utils/navigation';
import useAppSelector from '../../Hooks/useAppSelector';
import { images } from '../../Assets/Images';

const CoinPaymentDetails = ({ route }: { route: any }) => {
  const { coin_package_id, price, name } = route?.params ?? {};
  const token = useAppSelector((state) => state.auth.token);
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const [isProcessing, setIsProcessing] = useState(false);
  const [dialogVisible, setDialogVisible] = useState(false);
  const [paymentReady, setPaymentReady] = useState(false);
  const [paymentIntentId, setPaymentIntentId] = useState<string | null>(null);
  const [purchaseCoins] = usePurchaseCoinsMutation();

  useEffect(() => {
    initializePaymentSheet();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const initializePaymentSheet = async () => {
    try {
      setIsProcessing(true);
      if (!price) {
        Alert.alert('Error', 'Missing pricing information');
        return;
      }
      const response = await fetch('https://custom-dev.onlinetestingserver.com/danty-backend/api/user/payment-intent', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ amount: parseFloat(String(price) || '0') }),
      });
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || 'Failed to create payment intent');
      }
      const data = await response.json();
      const clientSecret: string | undefined = data?.client_secret;
      if (!clientSecret) throw new Error('No client secret received');
      const piId = clientSecret.split('_secret_')[0];
      setPaymentIntentId(piId);
      const { error } = await initPaymentSheet({
        merchantDisplayName: 'LetsPlanADate',
        paymentIntentClientSecret: clientSecret,
        allowsDelayedPaymentMethods: true,
      });
      if (error) throw new Error(error.message);
      setPaymentReady(true);
    } catch (e: any) {
      Alert.alert('Error', e?.message || 'Failed to initialize payment');
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePayment = async () => {
    try {
      setIsProcessing(true);
      const { error } = await presentPaymentSheet();
      if (error) {
        Alert.alert(`Error code: ${error.code}`, error.message);
        return;
      }
      if (!paymentIntentId) {
        Alert.alert('Error', 'Payment intent ID not found');
        return;
      }
      const res = await purchaseCoins({
        coin_package_id,
        payment_intent_id: paymentIntentId,
      });
      // @ts-ignore
      if (res?.error) {
        // @ts-ignore
        const msg = res?.error?.data?.message || 'Coin purchase failed';
        throw new Error(msg);
      }
      setDialogVisible(true);
    } catch (e: any) {
      Alert.alert('Purchase failed', e?.message || 'Please try again');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Formik initialValues={{}} onSubmit={() => {}}>
      {() => (
        <AppWrapper scroll contentContainerStyle={{paddingHorizontal: '5%' }}>
          <View style={{ alignSelf: 'stretch', flexDirection: 'row', marginBottom: heightPixel(10) }}>
            <TouchableOpacity onPress={goBack} style={{ padding: heightPixel(4) }}>
              <Image
                source={images.icons.back}
                style={{ width: heightPixel(34), height: heightPixel(34) }}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
          <Text family="JosefinSans" weight="bold" size={20} style={{ marginBottom: heightPixel(10) }}>
            {name || 'Coins Package'}
          </Text>
          <Text family="JosefinSans" weight="bold" size={20} style={{ marginBottom: heightPixel(20) }}>
            Billing Price: ${Number(price || 0).toFixed(2)}
          </Text>
          {isProcessing && !paymentReady ? (
            <View style={{ alignItems: 'center', marginVertical: heightPixel(20) }}>
              <ActivityIndicator color={colors.primary} />
              <Text family="PlusJakartaSans" size={14} style={{ marginTop: heightPixel(10) }}>Setting up payment...</Text>
            </View>
          ) : null}

          <Button
            text={paymentReady ? 'Pay Now' : 'Retry'}
            onPress={paymentReady ? handlePayment : initializePaymentSheet}
            isLoading={isProcessing}
            disabled={isProcessing}
          />

          <DialogBox
            visible={dialogVisible}
            onClose={() => {
              setDialogVisible(false);
              // Navigate to MyProfile within BottomNavigation without resetting
              // Using nested navigation to ensure correct tab is targeted
              resetWithRoutes([
                { name: 'DrawerNavigation' },
                { name: 'BottomNavigation' },
              ], 1);
              // Then navigate to Profile tab
              // Prefer direct navigate to avoid reset issues in development
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-ignore
              require('../../Utils/navigation').navigate('DrawerNavigation', {
                screen: 'BottomNavigation',
                params: { screen: 'ProfileStack' },
              });
            }}
            heading="Successful"
            subheading="Payment successfully made!"
            status="correct"
            button={[
              {
                text: 'Ok',
                onPress: () => {
                  setDialogVisible(false);
                  // Navigate to MyProfile within BottomNavigation without resetting
                  resetWithRoutes([
                    { name: 'DrawerNavigation' },
                    { name: 'BottomNavigation' },
                  ], 1);
                  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                  // @ts-ignore
                  require('../../Utils/navigation').navigate('DrawerNavigation', {
                    screen: 'BottomNavigation',
                    params: { screen: 'ProfileStack' },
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

export default CoinPaymentDetails;


