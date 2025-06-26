import {View} from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Text from '../../Components/Text';
import {styles} from './styles';
import {heightPixel} from '../../Utils/helpers';

const AffiliateLink = () => {
  return (
    <AppWrapper contentContainerStyle={{paddingTop: '15%'}}>
      <View>
        <Header heading="Affiliate Link" headingSize={20} weight="semibold" />
      </View>
      <View style={styles.container}>
        <Text weight="regular" size={24} style={styles.afflitaeheading}>
          Make extra money by sharing Let’s Plan A Date with others
        </Text>
        <Text
          family="PlusJakartaSans"
          size={14}
          style={styles.text2}
          weight="regular">
          Commission is $5 per month for every person you are responsible for
          getting as long as that customer has an active subscription.  Sign up
          20 people and get $100 per month.
        </Text>
        <Text style={styles.text3} size={16}>
          Affiliate Code: abcf5678
        </Text>
        <Text size={22} style={{marginTop: heightPixel(10)}}>
          Commission
        </Text>
        <Text size={16} style={styles.text3}>
          $5 per subscription
        </Text>
      </View>
      <View style={styles.whiteConatiner}>
        <Text weight="semibold" size={18}>
          My Earned Commission
        </Text>
        <Text
          weight="semibold"
          size={14}
          family="PlusJakartaSans"
          style={{marginTop: heightPixel(10)}}>
          Commission
        </Text>
        <Text
          family="PlusJakartaSans"
          size={13}
          style={{marginTop: heightPixel(10)}}>
          $5
        </Text>
        <Text
          family="PlusJakartaSans"
          weight="semibold"
          style={{marginTop: heightPixel(10)}}>
          This month generated Commission:
        </Text>
        <Text
          family="PlusJakartaSans"
          size={13}
          style={{marginTop: heightPixel(10)}}>
          $78
        </Text>
        <Text
          family="PlusJakartaSans"
          weight="semibold"
          style={{marginTop: heightPixel(10)}}>
          Total Commission till now:
        </Text>
        <Text
          family="PlusJakartaSans"
          size={13}
          style={{marginTop: heightPixel(10)}}>
          $200
        </Text>
      </View>
    </AppWrapper>
  );
};
export default AffiliateLink;
