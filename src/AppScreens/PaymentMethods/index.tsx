import { images } from '../../Assets/Images';
import PaymentCard from '../../Components/Paymentcard';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { navigate } from '../../Utils/navigation';

const PaymentMethods = () => {
  return (
    <AppWrapper scroll contentContainerStyle={{ marginTop: '2%' }}>
      <PaymentCard
        txt="Debit / Credit Card"
        source={images.icons.debit}
        onPress={() => {
          navigate('AppNavigation', { screen: 'PaymentDetails' });
        }}
      />
      <PaymentCard
        txt="Google Pay"
        source={images.icons.google}
        onPress={() => { }}
      />
      <PaymentCard
        txt="Apple Pay"
        source={images.icons.apple}
        onPress={() => {
        }}
      />
      <PaymentCard
        txt="Paypal Pay"
        source={images.icons.paypal}
      />
      <PaymentCard
        txt="Venmo Pay"
        source={images.icons.venmo}
      />
      <PaymentCard
        txt="Zelle Pay"
        onPress={() => { }}
        source={images.icons.zelle}
      />
    </AppWrapper>
  );
};
export default PaymentMethods;
