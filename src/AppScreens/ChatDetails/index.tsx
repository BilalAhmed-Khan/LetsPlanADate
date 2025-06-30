import React, {useState, useEffect, FC} from 'react';
import {GiftedChat, Avatar, IMessage} from 'react-native-gifted-chat';
import {Image, StatusBar, TouchableOpacity, View} from 'react-native';
import {
  renderBubble,
  renderComposer,
  renderInputToolbar,
  // renderSend,
  renderMessageText,
} from './tools';
import {images} from '../../Assets/Images';
import {goBack, navigate} from '../../Utils/navigation';
import {heightPixel, vh, vw, widthPixel} from '../../Utils/helpers';
import Row from '../../Components/Row';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import OptionsMenu from '../../Components/MenuPopup';
import { DialogBox } from '../../Components/Popups/DialogBox';

const ChatDetails: FC<{navigation: any; route: any}> = ({
  navigation,
  route,
}) => {
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [text, setText] = useState('');
  const [menuVisible, setMenuVisible] = useState(false);
  const [reportDialogVisible, setReportDialogVisible] = useState(false);
  const [blockDialogVisible, setBlockDialogVisible] = useState(false);
  const [blockSuccessDialogVisible, setBlockSuccessDialogVisible] = useState(false);
  const [watchTogetherDialogVisible, setWatchTogetherDialogVisible] = useState(false);
  const [watchSuccessDialogVisible, setWatchSuccessDialogVisible] = useState(false);
  const [unmatchDialogVisible, setUnmatchDialogVisible] = useState(false);
  const [unmatchSuccessDialogVisible, setUnmatchSuccessDialogVisible] = useState(false);
  const dotsRef = React.useRef<View>(null);

  const {chatId, name} = route.params;

  useEffect(() => {
    setMessages([
      {
        _id: 1,
        text: 'Hello from service provider',
        createdAt: new Date(),
        user: {
          _id: 1,
          name: 'Service Provider',
          // avatar: images.icons.f1,
        },
      },
      {
        _id: 2,
        text: 'Hello from user',
        createdAt: new Date(),
        user: {
          _id: 2,
          name: 'User',
          // avatar: images.icons.f2,
        },
      },
    ]);
  }, []);

  const onSend = (newMessages: IMessage[] = []) => {
    setMessages(previousMessages =>
      GiftedChat.append(previousMessages, newMessages),
    );
  };

  const renderAvatar = (props: any) => (
    <Avatar
      {...props}
      containerStyle={{
        left: {
          marginLeft: vw * 1,
          marginBottom: vh * 1.5,
        },
        right: {
          marginRight: vh * 1,
          marginBottom: vh * 4.5,
        },
      }}
      imageStyle={{
        left: {
          height: vh * 5,
          width: vh * 5,
          borderRadius: vh * 2.5,
        },
        right: {
          height: vh * 5,
          width: vh * 5,
          borderRadius: vh * 2.5,
        },
      }}
    />
  );

  const handleMenuSelect = (option: string) => {
    setMenuVisible(false);
    if (option === 'Block') {
      setBlockDialogVisible(true);
      
    } else if (option === 'Watch Together') {
      setWatchTogetherDialogVisible(true);
    } else if (option === 'Un Match') {
      setUnmatchDialogVisible(true);
    }
    else if (option === 'Reminders') {
      navigate('AppNavigation', {screen: 'ReminderScreen'})
    }
    else if (option === 'Greeting Card') {
      navigate('AppNavigation', {screen: 'MyPurchase'})
    }
    else if (option === 'Report User') {
      setReportDialogVisible(true);
    }
 
    // etc.
  };

  const handleDotsPress = () => {
    setMenuVisible(true);
  };

  return (
    <>
      <AppWrapper contentContainerStyle={{paddingBottom: 0}}>
        <StatusBar
          translucent
          backgroundColor={'transparent'}
          barStyle={'dark-content'}
        />
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingTop: heightPixel(30),
            // paddingHorizontal: widthPixel(20),
            justifyContent: 'space-between',
          }}>
          <TouchableOpacity onPress={goBack}>
            <Image
              source={images.icons.back}
              style={{
                width: widthPixel(24),
                height: heightPixel(24),
                resizeMode: 'contain',
              }}
            />
          </TouchableOpacity>

          <Row style={{flex: 1, marginLeft: widthPixel(10)}}>
            <Image
              source={images.icons.woman}
              style={{
                width: widthPixel(40),
                height: heightPixel(40),
                borderRadius: widthPixel(20),
                marginRight: widthPixel(10),
              }}
            />
            <View>
              <Text
                size={15}
                family="PlusJakartaSans"
                weight="semibold"
                style={{fontWeight: '700'}}>
                Aria
              </Text>
              <Text
                size={10}
                family="PlusJakartaSans"
                weight="medium"
                style={{color: '#838383'}}>
                Online 24 mins ago
              </Text>
            </View>
          </Row>

          <Row style={{gap: widthPixel(12)}}>
            <TouchableOpacity>
              <Image
                source={images.icons.cell}
                style={{
                  width: widthPixel(20),
                  height: heightPixel(20),
                  resizeMode: 'contain',
                }}
              />
            </TouchableOpacity>
            <TouchableOpacity>
              <Image
                source={images.icons.record}
                style={{
                  width: widthPixel(20),
                  height: heightPixel(20),
                  resizeMode: 'contain',
                }}
              />
            </TouchableOpacity>
            <TouchableOpacity>
              <Image
                source={images.icons.gift}
                style={{
                  width: widthPixel(20),
                  height: heightPixel(20),
                  resizeMode: 'contain',
                }}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleDotsPress} ref={dotsRef}>
              <Image
                source={images.icons.vertical}
                style={{
                  width: widthPixel(20),
                  height: heightPixel(20),
                  resizeMode: 'contain',
                }}
              />
            </TouchableOpacity>
          </Row>
        </View>

        <GiftedChat
          text={text}
          onInputTextChanged={setText}
          messages={messages}
          onSend={onSend}
          user={{
            _id: 2,
            name: 'User',
          }}
          renderInputToolbar={props =>
            renderInputToolbar(props, text, setText, onSend)
          }
          renderSend={() => <View style={{display: 'none'}}></View>}
          renderBubble={renderBubble}
          // renderAvatar={renderAvatar}
          renderComposer={renderComposer}
          renderMessageText={renderMessageText}
          renderAvatar={() => null}
          // alwaysShowSend
          showAvatarForEveryMessage={true}
          showUserAvatar
        />
      </AppWrapper>
      <OptionsMenu
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
        onSelect={handleMenuSelect}
      />
          <DialogBox
        visible={reportDialogVisible}
        heading='Report User'
        status="warning"
        subheading="Are you sure you want to report James Harper?"
        onClose={() => setReportDialogVisible(false)}
        button={[
          {
            text: 'Yes',
            onPress: () => setReportDialogVisible(false),
          },
          {
            text: 'No',
            onPress: () => setReportDialogVisible(false),
          },
        ]}
      />
           <DialogBox
        visible={blockDialogVisible}
        heading='Block User'
        status="warning"
        subheading="Are you sure you want to block James Harper?"
        onClose={() => setBlockDialogVisible(false)}
        button={[
          {
            text: 'Yes',
            onPress: () => setBlockSuccessDialogVisible(true),
          },
          {
            text: 'No',
            onPress: () => setBlockDialogVisible(false),
          },
        ]}
      />
        <DialogBox
        visible={blockSuccessDialogVisible}
        status="correct"
          heading="Blocked User"
        subheading="James Harper has been blocked successfully!"
        onClose={() => setBlockSuccessDialogVisible(false)}    
        button={[
          {
            text: 'Done',
            onPress: () => {
              setBlockSuccessDialogVisible(false);
              setBlockDialogVisible(false);
              navigate("DrawerNavigation", { screen: "BlockedUser" })
            }
          },
        ]}
      />
               <DialogBox
          visible={watchTogetherDialogVisible}
        heading='Accept request'
        status="warning"
        subheading="There is a request to watch together from James Harper. Do you want to accept?"
        onClose={() => setWatchTogetherDialogVisible(false)}
        button={[
          {
            text: 'Yes',
            onPress: () => {
              setWatchTogetherDialogVisible(false);
                setWatchSuccessDialogVisible(true);
            }   
          },
          { 
            text: 'No',
            onPress: () => setWatchTogetherDialogVisible(false),
          },
        ]}
      />
        <DialogBox
        visible={watchSuccessDialogVisible}
        status="correct"
          heading="Watch Together"
        subheading="You are now watching together with James Harper!"
        onClose={() => setWatchSuccessDialogVisible(false)}    
        button={[
          {
            text: 'Done',           
            onPress: () => {
              setWatchSuccessDialogVisible(false);      
              setWatchTogetherDialogVisible(false);
              navigate("AppNavigation", {screen: "YouTubeWebView"})
            }
          },
        ]}
      />
             <DialogBox
          visible={unmatchDialogVisible}
        heading='Unmatch User'
        status="warning"
        subheading="Are you sure you want to unmatch James Harper?"
        onClose={() => setUnmatchDialogVisible(false)}
        button={[
          {
            text: 'Yes',
            onPress: () => {
              setUnmatchDialogVisible(false);
              setUnmatchSuccessDialogVisible(true);
              }   
          },
          { 
            text: 'No',
            onPress: () => setUnmatchDialogVisible(false),
          },
        ]}
      />
        <DialogBox
        visible={unmatchSuccessDialogVisible}
        status="correct"
          heading="Unmatched User"
        subheading="James Harper has been unmatched successfully!"
        onClose={() => setUnmatchSuccessDialogVisible(false)}    
        button={[
          {
            text: 'Done',           
            onPress: () => {
              setUnmatchSuccessDialogVisible(false);      
              setUnmatchDialogVisible(false);
            }
          },
        ]}
      />
    </>
  );
};

export default ChatDetails;
