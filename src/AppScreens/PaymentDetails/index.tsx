import { TouchableOpacity, View } from 'react-native';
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
import React, { useState } from 'react';
import { navigate } from '../../Utils/navigation';
import AppNavigator from '../../Navigation/AppNavigator';

const PaymentDetails = ({ route }: { route: any }) => {
  const [isDialogVisible, setDialogVisible] = useState(false);

  const handlepayment = () => {
    setDialogVisible(true);
  };
  return (
    <Formik
      initialValues={{
        CardholderName: '',
        CVV: '',
        zipcode: '',
      }}
      onSubmit={values => console.log(values)}>
      {() => (
        <AppWrapper scroll contentContainerStyle={{ paddingTop: '2%' }}>

          <Text size={15} family="PlusJakartaSans" weight='medium' style={styles.sub}>
            Enter your credit card details to proceed with payment
          </Text>
          <Text family="JosefinSans" weight="bold" size={20}>
            Billing Price: 0.00
          </Text>
          <View style={styles.whiteConatiner}>
            <InputFieldwhite
              returnKeyType='next'
              name="CardholderName"
              label="Cardholder Name"
              placeholder="Enter cardholder name"
              placeholderTextColor={colors.darkBlue}
              required
            />
            <InputFieldwhite
              required
              returnKeyType='next'
              name="CVV"
              label="CVV No."
              placeholder="Enter CVV number"
              placeholderTextColor={colors.darkBlue}
            />
            <InputFieldwhite
              returnKeyType='done'
              name="zipcode"
              label="Billing Zip Code"
              placeholder="Enter billing zip code"
              placeholderTextColor={colors.darkBlue}
              required
            />
          </View>
          <Button
            text="Pay Now"
            onPress={() => {
              handlepayment();
            }}
          />
          <TouchableOpacity
            onPress={() => {
              navigate('AppNavigation', { screen: 'PaymentMethods' });
            }}>
            <Text
              size={16}
              family="JosefinSans"
              weight="semibold"
              style={styles.other}>
              Other payment methods
            </Text>
          </TouchableOpacity>
          <DialogBox
            visible={isDialogVisible}
            onClose={() => setDialogVisible(false)}
            heading="Successful"
            subheading="Payment successfully made!"
            status="correct"
          />
        </AppWrapper>
      )}
    </Formik>
  );
};
export default PaymentDetails;
