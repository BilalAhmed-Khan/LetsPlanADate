import React, { useState, useEffect, FC } from 'react';
import { GiftedChat, Avatar, IMessage } from 'react-native-gifted-chat';
import { Image, StatusBar, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import chatSocket from '../../Services/socket';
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
import { useGetChatQuery, useSendMessageMutation } from '../../Redux/Apis/Chat';
import useAppSelector from '../../Hooks/useAppSelector';
import { selectUser } from '../../Redux/Slice/AuthSlice';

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

  const { chatId, name, image } = route.params;
  const [sendMessage, { isLoading: isSending }] = useSendMessageMutation();
  const currentUser = useAppSelector(selectUser) as any;
  const authToken = useAppSelector((state: any) => state.auth?.token);
  const currentUserId = currentUser?.id ?? currentUser?.user_id ?? 0;
  const { data: chatData, isLoading } = useGetChatQuery({ chat_id: String(chatId) });
  const [initialLoadDone, setInitialLoadDone] = React.useState(false);
  // Track recent message IDs and hashes to prevent duplicates
  const recentMessagesRef = React.useRef<Set<string>>(new Set());

  // Load initial messages ONLY once on mount - after that, all messages come from socket
  useEffect(() => {
    if (initialLoadDone || !chatData?.data) return;
    
    const apiMessages = chatData?.data ?? [];
    const mapped = apiMessages.map((m: any) => {
      const createdAtString = `${m.date} ${m.time}`; // e.g., 2025-11-03 10:33
      return {
        _id: m.id,
        text: m.message ?? '',
        createdAt: new Date(createdAtString),
        user: {
          _id: m.user_id,
          name: m.user_name ?? 'User',
        },
      } as IMessage;
    });

    // GiftedChat expects newest first
    mapped.sort((a: any, b: any) => (b.createdAt as any) - (a.createdAt as any));
    setMessages(mapped);
    setInitialLoadDone(true);
    console.log('[ChatDetails] Initial messages loaded from API:', mapped.length);
  }, [chatData, initialLoadDone]);

  const onSend = (newMessages: IMessage[] = []) => {
    const latest = newMessages[0];
    if (!latest?.text) {
      return;
    }

    // Optimistically add to UI immediately
    setMessages(previousMessages => GiftedChat.append(previousMessages, newMessages));

    // Step 1: Save message via API first (to persist in database)
    const form = new FormData();
    form.append('chat_id', String(chatId));
    form.append('message', latest.text);
    
    sendMessage(form)
      .then((response: any) => {
        console.log('[ChatDetails] ✅ Message saved via API:', response);
        
        // Step 2: Also send via socket for real-time delivery to other users
        if (chatSocket.isSocketConnected()) {
          // Get device token if available (for FCM notifications)
          const deviceToken = null; // You can get this from your app state if needed
          chatSocket.sendMessage(latest.text, String(chatId), String(currentUserId), deviceToken);
        } else {
          console.warn('[ChatDetails] ⚠️ Socket not connected, message saved but not broadcasted');
        }
      })
      .catch((error: any) => {
        console.error('[ChatDetails] ❌ Failed to save message via API:', error);
        // Optionally remove optimistic message on error
        // setMessages(prev => prev.filter(m => m._id !== latest._id));
      });
  };

  // Socket connection and real-time message handling
  useEffect(() => {
    if (!chatId || !currentUserId) {
      console.warn('[ChatDetails] ⚠️ Missing chatId or userId, skipping socket connection');
      return;
    }

    // Connect to socket server
    console.log('[ChatDetails] 🔌 Setting up socket for chat:', chatId, 'user:', currentUserId);
    chatSocket.connect(String(currentUserId), authToken || undefined);

    // Wait for connection before joining room
    let setupTimeout: NodeJS.Timeout | null = null;
    const setupSocket = () => {
      if (chatSocket.isSocketConnected()) {
        // Join the chat room
        console.log('[ChatDetails] 🚪 Joining chat room:', chatId);
        chatSocket.joinRoom(String(chatId));
      } else {
        // Retry after a short delay
        setupTimeout = setTimeout(setupSocket, 200);
      }
    };

    // Start setup after a short delay to ensure socket is ready
    setupTimeout = setTimeout(setupSocket, 300);

    // Handle incoming messages from socket
    const handleIncomingMessage = (data: any) => {
      if (!data) {
        console.warn('[ChatDetails] ⚠️ Received empty message data');
        return;
      }

      console.log('[ChatDetails] 📩 Processing incoming socket message:', JSON.stringify(data, null, 2));

      // Extract message data - handle the exact payload structure from backend
      // Payload structure: { id, chat_id, user_id, user_name, image, message, read_at, date, time, file }
      const messageId = data.id || data._id;
      const messageText = data.message || data.content || data.text || '';
      const senderId = data.user_id || data.sender || data.senderId || '';
      const senderName = data.user_name || data.sender_name || data.username || 'User';
      const messageChatId = data.chat_id || data.room || data.roomId || data.chatId;
      
      if (!messageText) {
        console.log('[ChatDetails] ⚠️ No message text found, ignoring');
        return;
      }
      
      if (!messageChatId) {
        console.log('[ChatDetails] ⚠️ Message has no chatId, ignoring');
        return;
      }
      
      // Check if message belongs to this chat
      if (String(messageChatId) !== String(chatId)) {
        console.log('[ChatDetails] ⚠️ Message for different chat, ignoring:', messageChatId, 'vs', chatId);
        return;
      }

      // Handle timestamp from date and time fields
      let timestamp: Date;
      if (data.date && data.time) {
        // Backend sends: date: "2024-11-29", time: "07:40"
        timestamp = new Date(`${data.date} ${data.time}`);
      } else if (data.created_at) {
        timestamp = typeof data.created_at === 'number' 
          ? new Date(data.created_at) 
          : new Date(data.created_at);
      } else if (data.timestamp) {
        timestamp = typeof data.timestamp === 'number'
          ? new Date(data.timestamp)
          : new Date(data.timestamp);
      } else {
        timestamp = new Date();
      }

      console.log('[ChatDetails] ✅ Message validation passed, adding to UI...');

      // Create a unique hash for this message to track duplicates
      // Round timestamp to nearest second to catch duplicates even with slight time differences
      const roundedTimestamp = Math.floor(timestamp.getTime() / 1000) * 1000;
      const messageHash = `${senderId}_${messageText.trim()}_${roundedTimestamp}`;
      
      // Check if we've recently processed this exact message
      if (recentMessagesRef.current.has(messageHash)) {
        console.log('[ChatDetails] ⚠️ Duplicate message detected (recent hash), skipping:', messageHash);
        return;
      }

      // Don't add duplicate messages
      setMessages(prev => {
        const isFromCurrentUser = String(senderId) === String(currentUserId);
        
        // Check for duplicates by ID first (most reliable)
        if (messageId) {
          const exists = prev.some(msg => String(msg._id) === String(messageId));
          if (exists) {
            console.log('[ChatDetails] ⚠️ Message already exists (by ID), skipping:', messageId);
            return prev;
          }
        }
        
        // Enhanced duplicate detection: check for same text, sender, and timestamp
        // This catches duplicates even if they have different IDs or no IDs
        const duplicate = prev.some(msg => {
          const sameSender = String(msg.user._id) === String(senderId);
          const sameText = msg.text.trim() === messageText.trim();
          
          if (sameSender && sameText) {
            const timeDiff = Math.abs(new Date(msg.createdAt).getTime() - timestamp.getTime());
            // If same text, same sender, and within 3 seconds, it's a duplicate
            if (timeDiff < 3000) {
              console.log('[ChatDetails] ⚠️ Duplicate message detected (same text/sender/time):', {
                existingId: msg._id,
                newId: messageId,
                timeDiff: timeDiff + 'ms'
              });
              return true;
            }
          }
          return false;
        });
        
        if (duplicate) {
          console.log('[ChatDetails] ⚠️ Duplicate message, skipping');
          return prev;
        }

        // Mark this message as processed
        recentMessagesRef.current.add(messageHash);
        
        // Clean up old hashes (keep only last 100)
        if (recentMessagesRef.current.size > 100) {
          const firstKey = recentMessagesRef.current.values().next().value;
          recentMessagesRef.current.delete(firstKey);
        }
        
        // Remove hash after 10 seconds to allow legitimate resends
        setTimeout(() => {
          recentMessagesRef.current.delete(messageHash);
        }, 10000);

        const messageToAdd: IMessage = {
          _id: messageId || `socket_${Date.now()}_${Math.random()}`,
          text: messageText,
          createdAt: timestamp,
          user: {
            _id: senderId,
            name: senderName,
          },
        };

        console.log('[ChatDetails] ✅✅ Adding new message from socket to UI:', messageToAdd);
        return GiftedChat.append(prev, [messageToAdd]);
      });
    };

    // Register event listener and get cleanup function
    console.log('[ChatDetails] 👂 Registering socket event listeners for chat:', chatId);
    const cleanupMessage = chatSocket.onMessageReceived(String(chatId), handleIncomingMessage);

    // Cleanup on unmount
    return () => {
      console.log('[ChatDetails] 🧹 Cleaning up socket listeners for chat:', chatId);
      clearTimeout(setupTimeout);
      cleanupMessage();
      chatSocket.leaveRoom(String(chatId));
    };
  }, [chatId, currentUserId, authToken]);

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
      // Find the other user's ID from messages
      const apiMessages = chatData?.data ?? [];
      const otherUser = apiMessages.find((m: any) => m.user_id !== currentUserId);
      const otherUserId = otherUser?.user_id || null;
      
      navigate('AppNavigation', { 
        screen: 'WorkTogther',
        params: {
          chatId: chatId,
          otherUserId: otherUserId,
          currentUserId: currentUserId,
        }
      });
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
      <AppWrapper scroll={false} contentContainerStyle={{ alignItems: 'stretch', paddingBottom: heightPixel(30) }}>
        <StatusBar
          translucent
          backgroundColor={'transparent'}
          barStyle={'dark-content'}
        />
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingTop: heightPixel(5),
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
              source={typeof image === 'string' && /^https?:\/\//.test(image) ? { uri: image } : images.icons.woman}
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
                {name}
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

        <View style={{ flex: 1 }}>
        <GiftedChat
          text={text}
          onInputTextChanged={setText}
          messages={messages}
          onSend={onSend}
          user={{
            _id: currentUserId || 0,
            name: currentUser?.name ?? 'You',
          }}
          // renderChatEmpty={() => (
          //   <View>
          //     <Text>No messages yet. Say hello!</Text>
          //   </View>
          // )}
          renderInputToolbar={props =>
            renderInputToolbar(props, text, setText, onSend, currentUserId, currentUser?.name)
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
        </View>
      </AppWrapper>
      {(isLoading || isSending) && (
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.2)',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <ActivityIndicator size="large" color={'#000'} />
        </View>
      )}
      <OptionsMenu
        visible={menuVisible}
        onClose={() => setMenuVisible(false)}
        onSelect={handleMenuSelect}
      />
      <DialogBox
        visible={reportDialogVisible}
        heading='Report User'
        status="warning"
        subheading={`Are you sure you want to report ${name}?`}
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
        subheading={`Are you sure you want to block ${name}?`}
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
        subheading={`${name} has been blocked successfully!`}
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
        subheading={`There is a request to watch together from ${name}. Do you want to accept?`}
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
        subheading={`You are now watching together with ${name}!`}
        onClose={() => setWatchSuccessDialogVisible(false)}
        button={[
          {
            text: 'Ok',
            onPress: () => {
              setWatchSuccessDialogVisible(false);
              setWatchTogetherDialogVisible(false);
              navigate("AppNavigation", { screen: "WorkTogther" })
            }
          },
        ]}
      />
      <DialogBox
        visible={unmatchDialogVisible}
        heading='Unmatch User'
        status="warning"
        subheading={`Are you sure you want to unmatch ${name}?`}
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
        subheading={`${name} has been unmatched successfully!`}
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
        heading='Give Permission'
        status="warning"
        subheading={`Do you want to give ${name} access to your private content?`}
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
        subheading={`You want to remove the access of ${name} from your private content?`}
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
        subheading={`${name} permission was granted successfully!`}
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
        subheading={`${name} access removed successfully!`}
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
        subheading={`${name} has been reported. Your report against this user has been submitted to the admin.`}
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
