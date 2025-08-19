import { View } from 'react-native';
import Header from '../../Components/Header';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Text from '../../Components/Text';
import { styles } from './styles';
import { heightPixel } from '../../Utils/helpers';

const AffiliateLink = () => {
  return (
    <AppWrapper contentContainerStyle={{ paddingTop: '2%' }}>

      <View style={styles.container}>
        <Text weight="regular" size={24} style={styles.afflitaeheading}>
          Make Extra Money By Sharing<Text weight="bold" size={24}> “Let’s Plan A Date” </Text>With Others
        </Text>
        <Text
          family="PlusJakartaSans"
          size={14}
          style={styles.text2}
          weight="regular">
          Earn $5/month for every person you refer, as long as they maintain an active   subscription. Refer 20 people and earn $100/month consistently
        </Text>
        <Text style={styles.text3} size={16}>
          Affiliate Code: <Text style={styles.italicText} size={16}>abcf5678</Text>
        </Text>
        <Text size={22} style={{ marginTop: heightPixel(25) }}>
          Commission
        </Text>
        <Text size={16} style={styles.textprice}>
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
          style={{ marginTop: heightPixel(10) }}>
          Commission
        </Text>
        <Text
          family="PlusJakartaSans"
          size={13}
          style={{ marginTop: heightPixel(10) }}>
          $5
        </Text>
        <Text
          family="PlusJakartaSans"
          weight="semibold"
          style={{ marginTop: heightPixel(10) }}>
          This Month's Generated Commission:
        </Text>
        <Text
          family="PlusJakartaSans"
          size={13}
          style={{ marginTop: heightPixel(10) }}>
          $78
        </Text>
        <Text
          family="PlusJakartaSans"
          weight="semibold"
          style={{ marginTop: heightPixel(10) }}>
          Total Commission Earned till now:
        </Text>
        <Text
          family="PlusJakartaSans"
          size={13}
          style={{ marginTop: heightPixel(10) }}>
          $200
        </Text>
      </View>
    </AppWrapper>
  );
};
export default AffiliateLink;
