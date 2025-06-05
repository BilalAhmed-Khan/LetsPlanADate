import {Image} from 'react-native';
import Header from '../../Components/Header';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {styles} from './styles';
import {images} from '../../Assets/Images';

const ReferAFriend = () => {
  return (
    <AppWrapper scroll contentContainerStyle={{marginTop: '15%'}}>
      <Header
        heading="Refer a Friend"
        headingSize={20}
        family="JosefinSans"
        weight="semibold"></Header>
      <Text
        size={15}
        weight="semibold"
        family="PlusJakartaSans"
        style={styles.subheader}>
        Refer your friends and earn 100 coins for each person you refer who gets
        a paid subscription
      </Text>
      <Image source={images.icons.refer} style={styles.image2} />
    </AppWrapper>
  );
};
export default ReferAFriend;
