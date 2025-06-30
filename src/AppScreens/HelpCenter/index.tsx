import {View, FlatList} from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import PaymentCard from '../../Components/Paymentcard';
import {heightPixel} from '../../Utils/helpers';
import {navigate} from '../../Utils/navigation';

const helpCenterData = [
  { id: '1', txt: 'Contact Us', route: 'ContactUs' },
  { id: '2', txt: 'Terms Of Use', route: 'TermOfUse' },
  { id: '3', txt: "FAQ's", route: 'Faqs' },
  { id: '4', txt: 'Privacy Policy', route: 'PrivacyPolicy' },
  { id: '4', txt: 'About Us', route: 'AboutUs' },
];

const HelpCenter = () => {
  return (
    <AppWrapper contentContainerStyle={{paddingTop: '2%'}}>
      <View style={{marginTop: heightPixel(20),width:'100%'}}>
        <FlatList
          data={helpCenterData}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <PaymentCard txt={item.txt} onPress={() => navigate(item.route)} />
          )}
        />
      </View>
    </AppWrapper>
  );
};
export default HelpCenter;
