import {View} from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import PaymentCard from '../../Components/Paymentcard';
import {heightPixel} from '../../Utils/helpers';

const HelpCenter = () => {
  return (
    <AppWrapper contentContainerStyle={{paddingTop: '15%'}}>
      <View>
        <Header heading="Help Center" headingSize={20} weight="semibold" />
      </View>
      <View style={{marginTop: heightPixel(20)}}>
        <PaymentCard txt="Contact Us" onPress={() => {}} />
        <PaymentCard txt="Terms Of Use" onPress={() => {}} />
        <PaymentCard txt="FAQ's" onPress={() => {}} />
        <PaymentCard txt="Privacy Policy" onPress={() => {}} />
      </View>
    </AppWrapper>
  );
};
export default HelpCenter;
