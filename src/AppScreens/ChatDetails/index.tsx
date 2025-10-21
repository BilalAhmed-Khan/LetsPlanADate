import React, { useState, useEffect, FC } from 'react';
import { GiftedChat, Avatar, IMessage } from 'react-native-gifted-chat';
import { Image, StatusBar, TouchableOpacity, View } from 'react-native';
import {
  renderBubble,
  renderComposer,
  renderInputToolbar,
  // renderSend,
  renderMessageText,
} from './tools';
import { images } from '../../Assets/Images';
import { goBack, navigate } from '../../Utils/navigation';
import { heightPixel, vh, vw, widthPixel } from '../../Utils/helpers';
import Row from '../../Components/Row';
import Text from '../../Components/Text';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import OptionsMenu from '../../Components/MenuPopup';
import { DialogBox } from '../../Components/Popups/DialogBox';
import { ReasonBox } from '../../Components/Popups/ReasonBox';

const ChatDetails: FC<{ navigation: any; route: any }> = ({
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
  const [reportSuccessVisible, setReportSuccessVisible] = useState(false);
  const [privateContentDialogVisible, setPrivateContentDialogVisible] = useState(false);
  const [removeAccessDialogVisible, setRemoveAccessDialogVisible] = useState(false);
  const [removeAccessSuccessDialogVisible, setRemoveAccessSuccessDialogVisible] = useState(false);
  const [reasonBoxVisible, setReasonBoxVisible] = useState(false);
  const [permissionDialogVisible, setPermissionDialogVisible] = useState(false);
  const dotsRef = React.useRef<View>(null);

  const { chatId, name } = route.params;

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

    } else if (option === 'Watch together') {
      setWatchTogetherDialogVisible(true);
    } else if (option === 'Un match') {
      setUnmatchDialogVisible(true);
    }
    else if (option === 'Reminders') {
      navigate('AppNavigation', { screen: 'ReminderScreen' })
    }
    else if (option === 'Greeting cards') {
      navigate('AppNavigation', { screen: 'MyPurchase', params: { type: 'Greeting Card' } })
    }
    else if (option === 'Report user') {
      setReportDialogVisible(true);
    }
    else if (option === 'Send request for the private content') {
      setPrivateContentDialogVisible(true);
      setMenuVisible(false);
    }
    else if (option === 'Add/Remove private content access') {
      setRemoveAccessDialogVisible(true);
      setMenuVisible(false);
    }

    // etc.
  };

  const handleDotsPress = () => {
    setMenuVisible(true);
  };

  return (
    <>
      <AppWrapper contentContainerStyle={{ paddingBottom: heightPixel(30) }}>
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
            justifyContent: 'space-between',
          }}>
          <TouchableOpacity onPress={goBack}>
            <Image
              source={images.icons.back}
              style={{
                width: heightPixel(40),
                height: heightPixel(40),
                resizeMode: 'contain',
              }}
            />
          </TouchableOpacity>

          <Row style={{ flex: 1, marginLeft: widthPixel(10) }}>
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
                style={{ fontWeight: '700' }}>
                Aria
              </Text>
              <Text
                size={10}
                family="PlusJakartaSans"
                weight="medium"
                style={{ color: '#838383' }}>
                Online 24 mins ago
              </Text>
            </View>
          </Row>

          <Row style={{ gap: widthPixel(12) }}>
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
            <TouchableOpacity onPress={() => navigate('AppNavigation', { screen: 'MyPurchase' })}>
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
              <Row
                style={{
                  width: widthPixel(20),
                  height: heightPixel(20),
                }}
                align='center'
                justify='space-evenly'
              >
                <View style={{ height: heightPixel(4), width: heightPixel(4), borderRadius: heightPixel(2), backgroundColor: 'black' }} />
                <View style={{ height: heightPixel(4), width: heightPixel(4), borderRadius: heightPixel(2), backgroundColor: 'black' }} />
                <View style={{ height: heightPixel(4), width: heightPixel(4), borderRadius: heightPixel(2), backgroundColor: 'black' }} />
              </Row>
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
          renderSend={() => <View style={{ display: 'none' }}></View>}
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
            onPress: () => {
              setReportDialogVisible(false)
              setTimeout(() => {
                setReasonBoxVisible(true);
              }, 500)
            },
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
            onPress: () => {
              setBlockDialogVisible(false)
              setTimeout(() => {
                setBlockSuccessDialogVisible(true)
              }, 500)
            }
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
        heading="Successful"
        subheading="James Harper has been blocked successfully!"
        onClose={() => setBlockSuccessDialogVisible(false)}
        button={[
          {
            text: 'Ok',
            onPress: () => {
              setBlockSuccessDialogVisible(false);
              setBlockDialogVisible(false);
              navigate("DrawerNavigation", { screen: "BlockStack" })
            }
          },
        ]}
      />
      <DialogBox
        visible={watchTogetherDialogVisible}
        heading='Accept Request'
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
            text: 'Ok',
            onPress: () => {
              setWatchSuccessDialogVisible(false);
              setWatchTogetherDialogVisible(false);
              navigate("AppNavigation", { screen: "YouTubeWebView" })
            }
          },
        ]}
      />
      <DialogBox
        visible={unmatchDialogVisible}
        heading='Unmatch User'
        status="warning"
        subheading={`Are you sure you want to unmatch James Harper?`}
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
        heading="Successful"
        subheading="James Harper has been unmatched successfully!"
        onClose={() => setUnmatchSuccessDialogVisible(false)}
        button={[
          {
            text: 'Ok',
            onPress: () => {
              setUnmatchSuccessDialogVisible(false);
              setUnmatchDialogVisible(false);
            }
          },
        ]}
      />
      <DialogBox
        visible={privateContentDialogVisible}
        heading='Permission Request'
        status="warning"
        subheading="Do you want to give James Harper access to your private content?"
        onClose={() => {
          setPrivateContentDialogVisible(false);
        }}
        button={[
          {
            text: 'Yes',
            onPress: () => {
              setPrivateContentDialogVisible(false);
              setTimeout(() => {
                setPermissionDialogVisible(true)
              }, 500)
            }
          },
          {
            text: 'No',
            onPress: () => setPrivateContentDialogVisible(false),
          },
        ]}

      />
      <DialogBox
        visible={removeAccessDialogVisible}
        heading='Remove Access'
        status="warning"
        subheading="You want to remove the access of James Harper from your private content?"
        onClose={() => setRemoveAccessDialogVisible(false)}
        button={[
          {
            text: 'Yes',
            onPress: () => {
              setRemoveAccessSuccessDialogVisible(true)
              setRemoveAccessDialogVisible(false);
            }
          },
          {
            text: 'No',
            onPress: () => {
              setRemoveAccessDialogVisible(false);
              // setReasonBoxVisible(false);
            },
          },
        ]}
      />
      <ReasonBox
        visible={reasonBoxVisible}
        onClose={() => setReasonBoxVisible(false)}
        heading="Reason"
        subheading=""
        onPress={() => {
          setReasonBoxVisible(false);
          setPrivateContentDialogVisible(false);
          setTimeout(() => {
            setReportSuccessVisible(true)
          }, 500)
        }}
        button={[
          {
            text: 'Submit',
            onPress: () => {
              setReasonBoxVisible(false);
              if (privateContentDialogVisible) {
                setPrivateContentDialogVisible(false);
                setPermissionDialogVisible(true);
              } else if (!privateContentDialogVisible) {
                setRemoveAccessSuccessDialogVisible(true);
              }
            },
          },
        ]}
      />
      <DialogBox
        visible={permissionDialogVisible}
        heading='Successful'
        status="correct"
        subheading="James Harper permission was granted successfully!"
        onClose={() => setPermissionDialogVisible(false)}
        button={[
          {
            text: 'Ok',
            onPress: () => {
              setPermissionDialogVisible(false);
              setPrivateContentDialogVisible(false);
            }
          },
        ]}
      />
      <DialogBox
        visible={removeAccessSuccessDialogVisible}
        heading='Successful'
        status="correct"
        subheading="James Harper access removed successfully!"
        onClose={() => setRemoveAccessSuccessDialogVisible(false)}
        button={[
          {
            text: 'Ok',
            onPress: () => {
              setRemoveAccessSuccessDialogVisible(false);
              setReasonBoxVisible(false);
            }
          },
        ]}
      />
      <DialogBox
        visible={reportSuccessVisible}
        status="correct"
        heading="Successful"
        subheading="James Harper has been reported. Your report against this user has been submitted to the admin."
        onClose={() => setReportSuccessVisible(false)}
        button={[
          {
            text: 'Ok',
            onPress: () => {
              setReportSuccessVisible(false)
              // setBlockSuccessDialogVisible(false);
              // setBlockDialogVisible(false);
              // navigate("DrawerNavigation", { screen: "BlockStack" })
            }
          },
        ]}
      />
    </>
  );
};

export default ChatDetails;
