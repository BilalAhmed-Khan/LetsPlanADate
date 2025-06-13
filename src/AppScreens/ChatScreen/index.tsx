import {TouchableOpacity, View} from 'react-native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Header from '../../Components/Header';
import Text from '../../Components/Text';
import {styles} from './styles';
import Row from '../../Components/Row';
import {heightPixel} from '../../Utils/helpers';
import {images} from '../../Assets/Images';
import ChatListComponent from '../../Components/ChatList';
import {navigate} from '../../Utils/navigation';
const mockChatData = [
  {
    id: '1',
    name: 'Maestro Wedding',
    message: 'Good luck and take care',
    time: '1 day Ago',
    unreadCount: 3,
    avatar: images.icons.woman,
  },
  {
    id: '2',
    name: 'Rosegold Craft',
    message: 'Ok, Got it!',
    time: '2 day Ago',
    unreadCount: 1,
    avatar: images.icons.woman,
  },
  {
    id: '3',
    name: 'Rosegold Craft',
    message: 'Ok, Got it!',
    time: '32 day Ago',
    // unreadCount: 1,
    avatar: images.icons.woman,
  },
];
const ChatScreen = () => {
  const handleChatPress = () => {
    navigate('AppNavigation', {
      screen: 'ChatDetails',
      params: {chatId: '12345', name: 'John Doe'},
    });
  };
  return (
    <AppWrapper scroll contentContainerStyle={{paddingTop: '10%'}}>
      <View>
        <Header heading="Chats" headingSize={20} weight="semibold" />
      </View>
      <Row
        style={{width: '100%', marginTop: heightPixel(20)}}
        justify="space-between">
        <Text size={16} weight="semibold">
          23-03-2025
        </Text>
        <TouchableOpacity>
          <Text size={14} weight="semibold" style={styles.auto}>
            Auto Reply
          </Text>
        </TouchableOpacity>
      </Row>
      <View style={{width: '100%'}}>
        <ChatListComponent
          data={mockChatData}
          onPressChat={() => {
            handleChatPress();
          }}
        />
        <Text size={16} weight="semibold" style={styles.seconddate}>
          20-03-2025
        </Text>
        <ChatListComponent
          data={mockChatData}
          onPressChat={() => {
            handleChatPress();
          }}
        />
      </View>
    </AppWrapper>
  );
};
export default ChatScreen;
