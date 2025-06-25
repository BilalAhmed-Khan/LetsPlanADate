import {View} from 'react-native';
import {images} from '../../Assets/Images';
import Header from '../../Components/Header';
import PaymentCard from '../../Components/Paymentcard';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {heightPixel, widthPixel} from '../../Utils/helpers';
import {navigate} from '../../Utils/navigation';

const PaymentMethods = () => {
  return (
    <AppWrapper scroll contentContainerStyle={{marginTop: '10%'}}>
      <View>
        <Header
          heading="Payment Methods"
          family="JosefinSans"
          weight="semibold"
          headingSize={20}></Header>
      </View>

      <PaymentCard
        txt="Debit / Credit Card"
        source={images.icons.debit}
        onPress={() => {
          navigate('AppNavigation', {screen: 'PaymentDetails'});
        }}
        mainstyle={{
          width: widthPixel(28),
          height: heightPixel(20),
          marginLeft: widthPixel(10),
        }}
      />
      <PaymentCard
        txt="Google Pay"
        source={images.icons.google}
        mainstyle={{
          width: widthPixel(28),
          height: heightPixel(20),
          marginLeft: widthPixel(10),
          resizeMode: 'contain',
        }}
        onPress={() => {
          navigate('AppNavigation', {screen: 'WorkTogther'});
        }}
      />
      <PaymentCard
        txt="Apple Pay"
        source={images.icons.apple}
        mainstyle={{
          width: widthPixel(28),
          height: heightPixel(20),
          marginLeft: widthPixel(10),
          resizeMode: 'contain',
        }}
        onPress={() => {
          navigate('AppNavigation', {screen: 'UpgradeSubscription'});
        }}
      />
      <PaymentCard
        txt="Paypal Pay"
        source={images.icons.paypal}
        mainstyle={{
          width: widthPixel(28),
          height: heightPixel(20),
          marginLeft: widthPixel(10),
          resizeMode: 'contain',
        }}
      />
      <PaymentCard
        txt="Venmo Pay"
        source={images.icons.venmo}
        mainstyle={{
          width: widthPixel(28),
          height: heightPixel(20),
          marginLeft: widthPixel(10),
          resizeMode: 'contain',
        }}
      />
      <PaymentCard
        txt="Zelle Pay"
        onPress={() => {}}
        source={images.icons.zelle}
        mainstyle={{
          width: widthPixel(28),
          height: heightPixel(20),
          marginLeft: widthPixel(10),
          resizeMode: 'contain',
        }}
      />
    </AppWrapper>
  );
};
export default PaymentMethods;
