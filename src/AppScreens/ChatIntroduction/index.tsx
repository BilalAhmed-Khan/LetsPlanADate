import { Image, View } from 'react-native';
import { images } from '../../Assets/Images';
import Button from '../../Components/Button';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import { heightPixel } from '../../Utils/helpers';
import { navigate } from '../../Utils/navigation';
import { styles } from './styles';

const ChatIntroduction = () => {
  return (
    <AppWrapper scroll contentContainerStyle={{ paddingTop: '2%' }}>
      <View />
      <Image source={images.icons.doublechat} style={styles.dummy} />
      <Text
        family="JosefinSans"
        size={20}
        weight="bold"
        style={{ marginTop: heightPixel(30) }}>
        Find your conversations here
      </Text>
      <Text
        style={styles.chattext}
        size={15}
        family="PlusJakartaSans"
        weight="medium">
        When someone likes your profile as well, you will be able to chat with
        them here.
      </Text>
      {/* Back to swiping should go to Home instead of ChatScreen */}
      <Button
        text="Back To Swiping"
        onPress={() => {
          navigate('HomeStack');
        }}
      />
    </AppWrapper>
  );
};
export default ChatIntroduction;
