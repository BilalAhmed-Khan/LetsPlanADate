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

const ChatDetails: FC<{navigation: any; route: any}> = ({
  navigation,
  route,
}) => {
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [text, setText] = useState('');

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
            <TouchableOpacity
              onPress={() => {
                navigate('AppNavigation', {screen: 'YouTubeWebView'});
              }}>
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
    </>
  );
};

export default ChatDetails;
