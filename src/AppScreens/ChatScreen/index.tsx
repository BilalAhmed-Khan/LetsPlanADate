import {View} from 'react-native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Header from '../../Components/Header';

const ChatScreen = () => {
  return (
    <AppWrapper scroll contentContainerStyle={{paddingTop: '10%'}}>
      <View>
        <Header heading="Chats" headingSize={20} weight="semibold" />
      </View>
    </AppWrapper>
  );
};
export default ChatScreen;
