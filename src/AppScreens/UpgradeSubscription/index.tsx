import {Image} from 'react-native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {images} from '../../Assets/Images';
import {styles} from './styles';
import Text from '../../Components/Text';
import Button from '../../Components/Button';
import {heightPixel} from '../../Utils/helpers';
import { navigate } from '../../Utils/navigation';

const UpgradeSubscription = () => {
  return (
    <AppWrapper contentContainerStyle={{paddingTop: '2%'}} scroll>
      <Image source={images.icons.people} style={styles.image} />
      <Text
        size={19}
        family="JosefinSans"
        weight="regular"
        style={styles.headers}>
        Consider Your Options Before You Go
      </Text>
      <Text
        family="PlusJakartaSans"
        weight="semibold"
        size={26}
        style={styles.sale}>
        Save 20%
      </Text>
      <Text family="PlusJakartaSans" size={15}>
        On your membership
      </Text>
      <Button
        text="Upgrade My Membership"
        onPress={() => {navigate('DrawerNavigation', { screen: 'SubscriptionStack' })}}  
        style={{marginTop: heightPixel(40)}}
      />
    </AppWrapper>
  );
};
export default UpgradeSubscription;
