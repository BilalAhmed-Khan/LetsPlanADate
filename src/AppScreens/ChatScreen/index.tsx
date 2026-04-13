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
import chatSocket from '../../Services/socket';
import useAppSelector from '../../Hooks/useAppSelector';
import { selectUser } from '../../Redux/Slice/AuthSlice';
import Button from '../../Components/Button';
import { useGetSubscriptionLogsQuery } from '../../Redux/Apis/User';
import { useTranslation } from 'react-i18next';

const ChatScreen = () => {
  const { t } = useTranslation('common');
  const authToken = useAppSelector((state: any) => state.auth?.token);
  const { data, isLoading, isError, refetch } = useGetChatListQuery({}, { refetchOnReconnect: true });
  const { data: subscriptionLogsData } = useGetSubscriptionLogsQuery();

  const currentUser = useAppSelector(selectUser) as any;
  const currentUserId = currentUser?.id ?? currentUser?.user_id ?? 0;

  useFocusEffect(
    React.useCallback(() => {
      // Connect socket if we have a user
      try {
        if (currentUserId) {
          chatSocket.connect(String(currentUserId), authToken || undefined);
        }
      } catch (e) {
        console.log('[ChatScreen] Socket connection error:', e);
      }

      // Refresh chat list on focus
      refetch();
    }, [refetch, authToken, currentUserId])
  );

  // Realtime: refresh chat list whenever a new message event arrives
  React.useEffect(() => {
    if (!currentUserId) return;

    let cleanup: (() => void) | undefined;
    let retryTimeout: NodeJS.Timeout | undefined;
    console.log('[ChatScreen] 👂 Setting up socket message listener');

    const setupListener = () => {
      // Check if socket is connected before setting up listener
      if (!chatSocket.isSocketConnected()) {
        console.log('[ChatScreen] ⏳ Socket not connected yet, retrying in 500ms...');
        retryTimeout = setTimeout(setupListener, 500);
        return;
      }

      console.log('[ChatScreen] ✅ Socket connected, setting up message listener');

      const handleAnyMessage = (payload: any) => {
        try {
          console.log('[ChatScreen] 📩 Received message event:', payload);

          // Only refresh if this message is not from the current user
          // (to avoid unnecessary refreshes when we send our own messages)
          const senderId = String(
            payload?.user_id || payload?.sender || payload?.senderId || '',
          );
          const currentUserIdStr = String(currentUserId);

          // If message is from another user, refresh the list
          if (senderId && senderId !== currentUserIdStr) {
            console.log(
              '[ChatScreen] 📩 Message from another user, refreshing list',
            );
            // Add a small delay to ensure backend has processed the message
            setTimeout(() => {
              refetch();
            }, 300);
          } else if (!senderId) {
            // If we can't determine sender, refresh anyway (better safe than sorry)
            console.log(
              '[ChatScreen] 📩 Message with unknown sender, refreshing list',
            );
            setTimeout(() => {
              refetch();
            }, 300);
          } else {
            console.log(
              '[ChatScreen] 📩 Message from current user, skipping refresh',
            );
          }
        } catch (e) {
          console.log('[ChatScreen] Error refreshing on message:', e);
        }
      };

      // Register listener once socket is connected
      cleanup = chatSocket.onAnyMessageReceived(handleAnyMessage);
    };

    // Start setting up listener (will retry if socket not ready)
    setupListener();

    return () => {
      if (retryTimeout) {
        clearTimeout(retryTimeout);
      }
      if (cleanup) {
        cleanup();
      }
    };
  }, [refetch, currentUserId]);

  // Helper function to construct image URL from filename
  // React Native Image component requires a full URL - cannot use just filenames
  const getImageSource = (image: string | null | undefined) => {
    if (!image || typeof image !== 'string' || image.trim() === '') {
      return images.icons.woman; // Fallback to default
    }

    const trimmedImage = image.trim();

    // If already a full URL (starts with http:// or https://), use it directly
    if (/^https?:\/\//.test(trimmedImage)) {
      return { uri: trimmedImage };
    }

    // Otherwise, construct the full URL from the base API URL
    // Try common Laravel storage paths
    const baseUrl = 'https://custom-dev.onlinetestingserver.com/danty-backend';

    // Common patterns (try the most common one first):
    // 1. /storage/ (Laravel's public storage symlink)
    // 2. /public/storage/
    // 3. /uploads/
    const imageUrl = `${baseUrl}/storage/${trimmedImage}`;
    return { uri: imageUrl };
  };

  // Preview text for chat list (handles JSON payloads: calls, stickers, or plain text)
  const formatMessageText = React.useCallback(
    (message: unknown): string => {
      if (message == null) {
        return '';
      }

      if (typeof message === 'object' && !Array.isArray(message)) {
        const obj = message as Record<string, unknown>;
        if (obj.type === 'call_invite' && obj.callType) {
          return obj.callType === 'audio' ? 'Audio Call' : 'Video Call';
        }
        if (obj.type === 'gift_sticker') {
          return t('chat.stickerPreview');
        }
        return '';
      }

      if (typeof message !== 'string') {
        return '';
      }

      const trimmed = message.trim();
      if (!trimmed) {
        return '';
      }

      try {
        const parsed = JSON.parse(trimmed);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          if (parsed.type === 'call_invite' && parsed.callType) {
            return parsed.callType === 'audio' ? 'Audio Call' : 'Video Call';
          }
          if (parsed.type === 'gift_sticker') {
            return t('chat.stickerPreview');
          }
        }
      } catch {
        // Not JSON — show as normal text
      }

      return trimmed;
    },
    [t],
  );

  const chats = React.useMemo(() => {
    const apiList = data?.data ?? [];
    return apiList.map((item: any) => ({
      id: String(item.id),
      name: item.name ?? 'Unknown',
      message: formatMessageText(item.last_message?.message),
      time: item.last_message?.created_at ?? '',
      unreadCount: item.unread ?? 0,
      avatar: getImageSource(item.image),
      image: item.image ?? null,
      user_id: item.user_id,
    }));
  }, [data, formatMessageText]);


  const handleChatPress = (item: any) => {
    navigate('ChatDetails', {
      chatId: item.id,
      name: item.name,
      image: item.image,
      user_id: item.user_id,
    });
  };

  // Check if user has premium subscription
  const hasPremiumSubscription = React.useMemo(() => {
    if (!subscriptionLogsData?.current_subscription) {
      return false;
    }
    const subscription = subscriptionLogsData.current_subscription;
    const subscriptionName = subscription?.subscription_name || '';
    return subscriptionName.toLowerCase().includes('premium');
  }, [subscriptionLogsData]);

  return (
    <AppWrapper scroll >
      <View style={{ width: '100%' }}>
        <Row
          style={{ width: '100%', marginVertical: 0 }}
          justify="flex-end">
          {/* <Text size={16} weight="semibold">
            {new Date().toLocaleDateString()}
          </Text> */}
          {hasPremiumSubscription && (
            <TouchableOpacity onPress={() => navigate('AppNavigation', { screen: 'AutoReply' })}>
              <Text size={14} weight="semibold" style={styles.auto}>
                {t('chat.autoReply')}
              </Text>
            </TouchableOpacity>
          )}
        </Row>
        {isLoading ? (
          <Text size={14} weight="medium">{t('chat.loading')}</Text>
        ) : isError ? (
          <Text size={14} weight="medium">{t('chat.failedToLoadChats')}</Text>
        ) : chats.length === 0 ? (
          <>
            <View />
            <AppWrapper>
              <Image source={images.icons.doublechat} style={styles.dummy} />
              <Text
                family="JosefinSans"
                size={20}
                weight="bold"
                style={{ marginTop: heightPixel(30) }}>
                {t('chat.emptyTitle')}
              </Text>
              <Text
                style={styles.chattext}
                size={15}
                family="PlusJakartaSans"
                weight="medium">
                {t('chat.emptySubtitle')}
              </Text>
              <Button
                text={t('chat.backToSwiping')}
                onPress={() => {
                  navigate('HomeStack');
                }}
              />
            </AppWrapper>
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
