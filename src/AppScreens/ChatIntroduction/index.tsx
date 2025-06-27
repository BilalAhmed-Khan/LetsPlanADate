import {Image, View} from 'react-native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import {images} from '../../Assets/Images';
import {styles} from './styles';
import Header from '../../Components/Header';
import Text from '../../Components/Text';
import {heightPixel} from '../../Utils/helpers';
import Button from '../../Components/Button';
import { navigate } from '../../Utils/navigation';

const ChatIntroduction = () => {
  return (
    <AppWrapper scroll contentContainerStyle={{paddingTop: '10%'}}>
      <View>
        <Header
          heading="Chat"
          headingSize={20}
          family="JosefinSans"
          weight="semibold"
        />
      </View>
      <Image source={images.icons.doublechat} style={styles.dummy} />
      <Text
        family="JosefinSans"
        size={20}
        weight="bold"
        style={{marginTop: heightPixel(30)}}>
        Find your Conversations here
      </Text>
      <Text
        style={styles.chattext}
        size={15}
        family="PlusJakartaSans"
        weight="medium">
        When someone likes your profile as well, you will be able to chat with
        them here.
      </Text>
      <Button text="Back to Swiping" onPress={() => {
        navigate('ChatStack', {screen: 'ChatScreen'})
      }}/>      
    </AppWrapper>
  );
};
export default ChatIntroduction;
