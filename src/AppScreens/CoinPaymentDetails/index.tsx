import React, { useState } from 'react';
import { Alert, View } from 'react-native';
import { Formik } from 'formik';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Text from '../../Components/Text';
import InputFieldwhite from '../../Components/InputFieldwhite';
import Button from '../../Components/Button';
import { colors } from '../../Utils/color';
import { heightPixel, widthPixel } from '../../Utils/helpers';
import { CardField, useStripe } from '@stripe/stripe-react-native';
import { DialogBox } from '../../Components/Popups/DialogBox';
import { usePurchaseCoinsMutation } from '../../Redux/Apis/User';
import { resetWithRoutes } from '../../Utils/navigation';

const CoinPaymentDetails = ({ route }: { route: any }) => {
  const { coin_package_id, price, name } = route?.params ?? {};
  const { createPaymentMethod } = useStripe();
  const [isProcessing, setIsProcessing] = useState(false);
  const [cardComplete, setCardComplete] = useState(false);
  const [dialogVisible, setDialogVisible] = useState(false);
  const [purchaseCoins] = usePurchaseCoinsMutation();

  const handlePurchase = async (values: any) => {
    try {
      setIsProcessing(true);
      if (!cardComplete) {
        Alert.alert('Card details missing', 'Please enter complete card details.');
        return;
      }

      const { error, paymentMethod } = await createPaymentMethod({
        paymentMethodType: 'Card',
        paymentMethodData: {
          billingDetails: {
            address: { postalCode: values?.zipcode },
          },
        },
      });

      if (error) {
        Alert.alert('Payment error', error.message || 'Unable to create payment method');
        return;
      }

      if (!paymentMethod?.id) {
        Alert.alert('Payment error', 'No payment method returned');
        return;
      }

      const res = await purchaseCoins({
        coin_package_id,
        payment_method: paymentMethod.id,
      });

      // RTK Query returns an object; check for error property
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
    <Formik
      initialValues={{ zipcode: '' }}
      onSubmit={handlePurchase}
    >
      {({ handleSubmit }) => (
        <AppWrapper scroll contentContainerStyle={{ paddingTop: '2%' }}>
          <Text family="JosefinSans" weight="bold" size={20} style={{ marginBottom: heightPixel(10) }}>
            {name || 'Coins Package'}
          </Text>
          <Text family="JosefinSans" weight="bold" size={20} style={{ marginBottom: heightPixel(10) }}>
            Billing Price: ${Number(price || 0).toFixed(2)}
          </Text>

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
            }}
          >
            Card Number, Expiry, CVV *
          </Text>

          <CardField
            postalCodeEnabled={false}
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
            onCardChange={(cardDetails) => setCardComplete(!!cardDetails?.complete)}
          />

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

          <Button
            text="Pay Now"
            onPress={handleSubmit as any}
            isLoading={isProcessing}
            disabled={isProcessing}
          />

          <DialogBox
            visible={dialogVisible}
            onClose={() => {
              setDialogVisible(false);
              resetWithRoutes([
                { name: 'DrawerNavigation' },
                { name: 'CoinStore' },
              ], 1);
            }}
            heading="Successful"
            subheading="Payment successfully made!"
            status="correct"
            button={[
              {
                text: 'Ok',
                onPress: () => {
                  setDialogVisible(false);
                  resetWithRoutes([
                    { name: 'DrawerNavigation' },
                    { name: 'CoinStore' },
                  ], 1);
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


