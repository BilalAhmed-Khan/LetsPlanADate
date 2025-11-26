import { Image, TouchableOpacity, View } from 'react-native';
import AppWrapper from '../../Components/Wrappers/Appwrapper';
import Header from '../../Components/Header';
import Text from '../../Components/Text';
import { styles } from './styles';
import Row from '../../Components/Row';
import { heightPixel } from '../../Utils/helpers';
import { images } from '../../Assets/Images';
import ChatListComponent from '../../Components/ChatList';
import { navigate } from '../../Utils/navigation';
import { useFocusEffect } from '@react-navigation/native';
import { useGetChatListQuery } from '../../Redux/Apis/Chat';
import React from 'react';
import socket from '../../Services/socket';
import useAppSelector from '../../Hooks/useAppSelector';
import Button from '../../Components/Button';
const ChatScreen = () => {
  const authToken = useAppSelector((state: any) => state.auth?.token);
  const { data, isLoading, isError, refetch } = useGetChatListQuery({}, { refetchOnFocus: true, refetchOnReconnect: true });

  useFocusEffect(
    React.useCallback(() => {
      // ensure socket is connected with latest auth
      try {
        if (authToken) {
          // @ts-ignore
          socket.auth = { token: authToken };
        }
        if (!socket.connected) {
          try { socket.connect(); } catch (e) {}
        }
      } catch (e) {}

      // immediate refresh on focus (no interval polling)
      refetch();
    }, [refetch, authToken])
  );

  // Realtime: refresh chat list whenever a new message event arrives
  React.useEffect(() => {
    const handleAnyMessage = (payload: any) => {
      try { refetch(); } catch {}
    };

    socket.on('new_message', handleAnyMessage);
    socket.on('message', handleAnyMessage);
    socket.on('chat_message', handleAnyMessage);
    socket.on('message_created', handleAnyMessage);

    return () => {
      socket.off('new_message', handleAnyMessage);
      socket.off('message', handleAnyMessage);
      socket.off('chat_message', handleAnyMessage);
      socket.off('message_created', handleAnyMessage);
    };
  }, [refetch]);

  const chats = React.useMemo(() => {
    const apiList = data?.data ?? [];
    return apiList.map((item: any) => ({
      id: String(item.id),
      name: item.name ?? 'Unknown',
      message: item.last_message?.message ?? '',
      time: item.last_message?.created_at ?? '',
      unreadCount: item.unread ?? 0,
      avatar: images.icons.woman,
      // image: item.image ?? null,
      user_id: item.user_id,
    }));
  }, [data]);


  const handleChatPress = (item: any) => {
    navigate('ChatDetails', {
      chatId: item.id,
      name: item.name,
      image: item.image,
    });
  };
  return (
    <AppWrapper scroll >
      <View style={{ width: '100%' }}>
        <Row
          style={{ width: '100%', marginVertical: 0 }}
          justify="space-between">
          <Text size={16} weight="semibold">
            {new Date().toLocaleDateString()}
          </Text>
          <TouchableOpacity onPress={() => navigate('AppNavigation', { screen: 'AutoReply' })}>
            <Text size={14} weight="semibold" style={styles.auto}>
              Auto Reply
            </Text>
          </TouchableOpacity>
        </Row>
        {isLoading ? (
          <Text size={14} weight="medium">Loading...</Text>
        ) : isError ? (
          <Text size={14} weight="medium">Failed to load chats</Text>
        ) : chats.length === 0 ? (
          <>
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
              When someone likes your profile as well, you will be able to chat
              with them here.
            </Text>
            <Button
              text="Back To Swiping"
              onPress={() => {
                navigate('HomeStack');
              }}
            />
          </>
        ) : (
          <ChatListComponent
            data={chats}
            onPressChat={(item: any) => {
              handleChatPress(item);
            }}
          />
        )}
      </View>
    </AppWrapper>
  );
};
export default ChatScreen;
