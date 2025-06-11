import {TouchableOpacity, View} from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Text from '../../Components/Text';
import {styles} from './styles';
import InputField from '../../Components/InputField';
import {heightPixel, widthPixel} from '../../Utils/helpers';
import {colors} from '../../Utils/color';
import InputFieldwhite from '../../Components/InputFieldwhite';
import {Formik} from 'formik';
import Button from '../../Components/Button';
import {DialogBox} from '../../Components/Popups/DialogBox';
import React, {useState} from 'react';
import {navigate} from '../../Utils/navigation';
import AppNavigator from '../../Navigation/AppNavigator';

const PaymentDetails = () => {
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
        <AppWrapper scroll contentContainerStyle={{paddingTop: '15%'}}>
          <View>
            <Header
              heading="Payment Details"
              family="JosefinSans"
              headingSize={20}
              weight="semibold"
            />
          </View>
          <Text size={15} family="PlusJakartaSans" style={styles.sub}>
            Enter your credit/debit card details to proceed with payment
          </Text>
          <Text family="JosefinSans" weight="bold" size={20}>
            Billing Price: 0.00
          </Text>
          <View style={styles.whiteConatiner}>
            <InputFieldwhite
              name="CardholderName"
              label="Cardholder Name"
              placeholder="Enter Cardholder Name"
              placeholderTextColor={colors.darkBlue}
              required
            />
            <InputFieldwhite
              required
              name="CVV"
              label="CVV No."
              placeholder="Enter CVV Number"
              placeholderTextColor={colors.darkBlue}
            />
            <InputFieldwhite
              name="zipcode"
              label="Billing zip code"
              placeholder="Enter billing zip code"
              placeholderTextColor={colors.darkBlue}
              required
            />
          </View>
          <Button
            text="Pay now"
            onPress={() => {
              handlepayment();
            }}
          />
          <TouchableOpacity
            onPress={() => {
              navigate('AppNavigation', {screen: 'PaymentMethods'});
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
            heading="Success"
            subheading="Payment successfully made!"
            status="correct"
          />
        </AppWrapper>
      )}
    </Formik>
  );
};
export default PaymentDetails;
