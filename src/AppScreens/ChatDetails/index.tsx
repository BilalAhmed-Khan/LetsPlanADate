import React, {useState, useEffect, useCallback, FC} from 'react';
import {GiftedChat, Avatar, IMessage} from 'react-native-gifted-chat';
import {Image, StatusBar, TouchableOpacity, View, ActivityIndicator, Platform, ScrollView} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import chatSocket from '../../Services/socket';
import agoraRtmCallService from '../../Services/agoraRtmCallService';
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
import {DialogBox} from '../../Components/Popups/DialogBox';
import {ReasonBox} from '../../Components/Popups/ReasonBox';
import IncomingCallModal from '../../Components/IncomingCallModal';
import Toast from 'react-native-toast-message';
import {useGetChatQuery, useSendMessageMutation} from '../../Redux/Apis/Chat';
import {
  useBlockUserMutation,
  useLazyUnmatchUserQuery,
} from '../../Redux/Apis/User';
import useAppSelector from '../../Hooks/useAppSelector';
import {selectUser} from '../../Redux/Slice/AuthSlice';
import { colors } from '../../Utils/color';
import { useTranslation } from 'react-i18next';

const MENU_OPTION_KEYS = [
  'reportUser',
  'playGame',
  'unmatch',
  'greetingCards',
  'block',
  'reminders',
  'sendPrivateRequest',
  'addRemovePrivateAccess',
  'watchTogether',
] as const;

const ChatDetails: FC<{navigation: any; route: any}> = ({
  navigation,
  route,
}) => {
  const { t } = useTranslation('common');
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [text, setText] = useState('');
  const [menuVisible, setMenuVisible] = useState(false);
  const [reportDialogVisible, setReportDialogVisible] = useState(false);
  const [blockDialogVisible, setBlockDialogVisible] = useState(false);
  const [blockSuccessDialogVisible, setBlockSuccessDialogVisible] =
    useState(false);
  const [watchTogetherDialogVisible, setWatchTogetherDialogVisible] =
    useState(false);
  const [watchSuccessDialogVisible, setWatchSuccessDialogVisible] =
    useState(false);
  const [unmatchDialogVisible, setUnmatchDialogVisible] = useState(false);
  const [unmatchSuccessDialogVisible, setUnmatchSuccessDialogVisible] =
    useState(false);
  const [unmatchErrorDialogVisible, setUnmatchErrorDialogVisible] =
    useState(false);
  const [unmatchErrorMessage, setUnmatchErrorMessage] = useState('');
  const [unmatchSuccessMessage, setUnmatchSuccessMessage] = useState('');
  const [reportSuccessVisible, setReportSuccessVisible] = useState(false);
  const [isReporting, setIsReporting] = useState(false);
  const [privateContentDialogVisible, setPrivateContentDialogVisible] =
    useState(false);
  const [removeAccessDialogVisible, setRemoveAccessDialogVisible] =
    useState(false);
  const [
    removeAccessSuccessDialogVisible,
    setRemoveAccessSuccessDialogVisible,
  ] = useState(false);
  const [reasonBoxVisible, setReasonBoxVisible] = useState(false);
  const [permissionDialogVisible, setPermissionDialogVisible] = useState(false);
  const [blockErrorDialogVisible, setBlockErrorDialogVisible] = useState(false);
  const [blockErrorMessage, setBlockErrorMessage] = useState('');
  const [blockSuccessMessage, setBlockSuccessMessage] = useState('');
  const [isBlocked, setIsBlocked] = useState(false);
  const dotsRef = React.useRef<View>(null);

  // Call invitation state
  const [incomingCall, setIncomingCall] = useState<any>(null);
  const [isOutgoingCall, setIsOutgoingCall] = useState(false);
  const [currentCallId, setCurrentCallId] = useState<string | null>(null);

  const {chatId, name, image, user_id} = route.params;
  const [sendMessage, {isLoading: isSending}] = useSendMessageMutation();
  const [blockUser, {isLoading: isBlocking}] = useBlockUserMutation();
  const [unmatchUser, {isLoading: isUnmatching}] = useLazyUnmatchUserQuery();
  const currentUser = useAppSelector(selectUser) as any;
  const authToken = useAppSelector((state: any) => state.auth?.token);
  // Normalize to string for consistent comparison with GiftedChat
  const currentUserId = String(currentUser?.id ?? currentUser?.user_id ?? 0);
  const {
    data: chatData,
    isLoading,
    refetch,
  } = useGetChatQuery(
    {chat_id: String(chatId)},
    {refetchOnFocus: true, refetchOnReconnect: true},
  );
  const [initialLoadDone, setInitialLoadDone] = React.useState(false);
  // Track recent message IDs and hashes to prevent duplicates
  const recentMessagesRef = React.useRef<Set<string>>(new Set());
  const previousChatIdRef = React.useRef<string | null>(null);

  // Simple helpers to map API image field into a usable URI
  const getGiftImageUri = React.useCallback((image: any): string => {
    if (typeof image === 'string' && image.trim() !== '') {
      return image;
    }
    if (
      image &&
      typeof image === 'object' &&
      typeof image.path === 'string' &&
      image.path.trim() !== ''
    ) {
      return image.path;
    }
    return '';
  }, []);

  const handleOpenGiftPicker = () => {
    if (isBlocked) {
      return;
    }
    navigate('AppNavigation', {
      screen: 'StickerPicker',
      params: {chatId, name, image, user_id},
    });
  };

  (renderInputToolbar as any).plusHandler = handleOpenGiftPicker;

  // Reset initialLoadDone when chatId changes
  useEffect(() => {
    if (
      previousChatIdRef.current !== null &&
      previousChatIdRef.current !== String(chatId)
    ) {
      console.log('[ChatDetails] Chat ID changed, resetting messages');
      setInitialLoadDone(false);
      setMessages([]);
      recentMessagesRef.current.clear();
    }
    previousChatIdRef.current = String(chatId);
  }, [chatId]);

  // Reload messages when screen is focused
  useFocusEffect(
    React.useCallback(() => {
      console.log('[ChatDetails] Screen focused, reloading messages from API');
      refetch();
      // Reset to allow fresh load from API
      setInitialLoadDone(false);
    }, [refetch]),
  );

  // Load messages from API - this is the source of truth
  useEffect(() => {
    if (!chatData?.data) return;

    const apiMessages = chatData?.data ?? [];
    const mapped = apiMessages.map((m: any) => {
      const createdAtString = `${m.date} ${m.time}`; // e.g., 2025-11-03 10:33
      // Normalize user_id to string to match currentUserId format
      const messageUserId = String(m.user_id ?? 0);
      
      // Check if message is a call_invite JSON string and format it
      // Chat bubbles for calls should always stay in English ("Audio Call"/"Video Call"),
      // regardless of the app's current language.
      let displayText = m.message ?? '';
      try {
        const parsed = JSON.parse(displayText);
        if (parsed?.type === 'call_invite' && parsed?.callType) {
          displayText = parsed.callType === 'audio' ? 'Audio Call' : 'Video Call';
        }
      } catch (e) {
        // Not a JSON message, use as-is
      }
      
      return {
        _id: String(m.id),
        text: displayText,
        createdAt: new Date(createdAtString),
        user: {
          _id: messageUserId,
          name: m.user_name ?? t('chatDetails.user'),
        },
      } as IMessage;
    });

    // GiftedChat expects newest first
    mapped.sort(
      (a: any, b: any) => (b.createdAt as any) - (a.createdAt as any),
    );

    // Always use API messages as source of truth
    // This ensures persisted messages are always shown correctly
    console.log('[ChatDetails] Loading messages from API:', mapped.length);
    console.log('[ChatDetails] Current User ID:', currentUserId);
    console.log(
      '[ChatDetails] Message user IDs:',
      mapped.map((m: IMessage) => m.user._id),
    );

    if (!initialLoadDone) {
      // Initial load: set messages directly
      setMessages(mapped);
      setInitialLoadDone(true);
      // Clear recent messages ref when initially loading
      recentMessagesRef.current.clear();
    } else {
      // On refetch: merge API messages with recent optimistic messages
      // Keep optimistic messages that are very recent (< 3 seconds) and from current user
      setMessages(prev => {
        const now = Date.now();
        const optimisticMessages = prev.filter((msg: IMessage) => {
          const msgTime = new Date(msg.createdAt).getTime();
          const isRecent = now - msgTime < 3000; // Less than 3 seconds old
          const isFromCurrentUser =
            String(msg.user._id) === String(currentUserId);
          // Check if this message already exists in API response
          const existsInApi = mapped.some((apiMsg: IMessage) => {
            // Match by text and user (in case ID hasn't been assigned yet)
            return (
              apiMsg.text.trim() === msg.text.trim() &&
              String(apiMsg.user._id) === String(msg.user._id)
            );
          });
          return isRecent && isFromCurrentUser && !existsInApi;
        });

        // Combine API messages (source of truth) with recent optimistic messages
        const combined = [...mapped, ...optimisticMessages];
        // Remove duplicates by ID
        const uniqueById = new Map();
        combined.forEach(msg => {
          const id = String(msg._id);
          if (!uniqueById.has(id)) {
            uniqueById.set(id, msg);
          }
        });
        const final = Array.from(uniqueById.values());
        // Sort by date (newest first)
        final.sort(
          (a: any, b: any) => (b.createdAt as any) - (a.createdAt as any),
        );
        return final;
      });
    }
  }, [chatData, initialLoadDone, currentUserId, t]);

  // Generate a unique call ID
  const generateCallId = useCallback((): string => {
    return `call_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }, []);

  // Helper function to send a call message via chat
  const sendCallMessage = useCallback(async (
    callType: 'audio' | 'video',
    callId: string,
    recipientName: string
  ) => {
    const callMessage = t('chatDetails.youCalled', { name: recipientName });
    const callMessageWithMetadata = JSON.stringify({
      type: 'call_invite',
      message: callMessage,
      callId,
      callType,
      chatId: String(chatId),
    });

    const form = new FormData();
    form.append('chat_id', String(chatId));
    form.append('message', callMessageWithMetadata);

    try {
      await sendMessage(form).unwrap();
      if (chatSocket.isSocketConnected()) {
        chatSocket.sendMessage(
          callMessageWithMetadata,
          String(chatId),
          currentUserId,
          undefined,
        );
        console.log('[ChatDetails] 📞 Call message sent via chat:', callMessageWithMetadata);
      }
    } catch (error) {
      console.error('[ChatDetails] ❌ Failed to send call message:', error);
    }
  }, [chatId, currentUserId, sendMessage, t]);

  const onSend = async (newMessages: IMessage[] = []) => {
    if (isBlocked) {
      console.warn('[ChatDetails] Cannot send message: user is blocked');
      return;
    }
    const latest = newMessages[0];
    if (!latest?.text || !latest.text.trim()) {
      console.warn('[ChatDetails] ⚠️ Cannot send empty message');
      return;
    }

    const tempMessageId = latest._id;
    const messageText = latest.text.trim();
    console.log('[ChatDetails] 📤 Sending message:', messageText);

    // Add message hash to recent messages to prevent socket echo duplicates
    const messageHash = `${String(
      currentUserId,
    )}_${messageText.toLowerCase()}_${Date.now()}`;
    recentMessagesRef.current.add(messageHash);

    // Clean up old hashes (keep only last 50)
    if (recentMessagesRef.current.size > 50) {
      const firstKey = recentMessagesRef.current.values().next().value;
      if (firstKey) {
        recentMessagesRef.current.delete(firstKey);
      }
    }

    // Optimistically add to UI immediately with correct user ID
    // Ensure the message has the correct user._id so it appears on the right side
    const optimisticMessage = {
      ...newMessages[0],
      user: {
        _id: currentUserId,
        name: currentUser?.name ?? t('chatDetails.you'),
      },
    };
    setMessages(previousMessages =>
      GiftedChat.append(previousMessages, [optimisticMessage]),
    );

    // Step 1: Save message via API first (to persist in database)
    const form = new FormData();
    form.append('chat_id', String(chatId));
    form.append('message', messageText);

    try {
      console.log('[ChatDetails] 💾 Saving message to API...');

      const response = await sendMessage(form).unwrap();
      console.log(
        '[ChatDetails] ✅ Message saved via API successfully:',
        response,
      );

      // Step 2: Send via socket for real-time delivery to other users
      // The API save ensures persistence, socket ensures real-time delivery
      if (chatSocket.isSocketConnected()) {
        const deviceToken = undefined; // You can get this from your app state if needed
        chatSocket.sendMessage(
          messageText,
          String(chatId),
          currentUserId,
          deviceToken,
        );
        console.log('[ChatDetails] 📡 Message broadcasted via socket');
      } else {
        console.warn(
          '[ChatDetails] ⚠️ Socket not connected, message saved but not broadcasted',
        );
      }

      // Step 3: Refetch after a short delay to get the server version with proper ID
      // This ensures the optimistic message is replaced with the persisted one
      setTimeout(async () => {
        await refetch();
      }, 500);

      // Remove hash after 5 seconds to allow legitimate resends
      setTimeout(() => {
        recentMessagesRef.current.delete(messageHash);
      }, 5000);
    } catch (error: any) {
      console.error('[ChatDetails] ❌ Failed to save message via API:', error);
      console.error('[ChatDetails] Error details:', {
        status: error?.status,
        data: error?.data,
        message: error?.message,
      });

      // Remove optimistic message on error
      setMessages(prev =>
        prev.filter(m => String(m._id) !== String(tempMessageId)),
      );

      // Remove hash on error
      recentMessagesRef.current.delete(messageHash);

      // Show error to user (optional - you can add a toast/alert here)
      console.error('[ChatDetails] Message failed to save. Please try again.');
    }
  };

  // Socket connection and real-time message handling
  useEffect(() => {
    if (!chatId || !currentUserId) {
      console.warn(
        '[ChatDetails] ⚠️ Missing chatId or userId, skipping socket connection',
      );
      return;
    }

    // Connect to socket server (single attempt, no manual retry loop)
    console.log(
      '[ChatDetails] 🔌 Setting up socket for chat:',
      chatId,
      'user:',
      currentUserId,
    );
    chatSocket.connect(String(currentUserId), authToken || undefined);

    // Join the chat room once after a short delay to give the socket time to connect.
    // If it isn't connected yet, we simply log and skip instead of endlessly retrying.
    const joinTimeout: NodeJS.Timeout = setTimeout(() => {
      if (chatSocket.isSocketConnected()) {
        console.log('[ChatDetails] 🚪 Joining chat room:', chatId);
        chatSocket.joinRoom(String(chatId));
      } else {
        console.log(
          '[ChatDetails] ⚠️ Socket not connected when attempting to join room; skipping join (no retries)',
        );
      }
    }, 300);

    // Handle incoming messages from socket
    const handleIncomingMessage = (data: any) => {
      if (!data) {
        console.warn('[ChatDetails] ⚠️ Received empty message data');
        return;
      }

      console.log(
        '[ChatDetails] 📩 Processing incoming socket message:',
        JSON.stringify(data, null, 2),
      );

      // Extract message data - handle the exact payload structure from backend
      // Payload structure: { id, chat_id, user_id, user_name, image, message, read_at, date, time, file }
      const messageId = data.id || data._id;
      const messageText = data.message || data.content || data.text || '';
      // Normalize sender ID to string for consistent comparison
      const senderId = String(
        data.user_id || data.sender || data.senderId || '',
      );
      const senderName =
        data.user_name || data.sender_name || data.username || 'User';
      const messageChatId =
        data.chat_id || data.room || data.roomId || data.chatId;
      // currentUserId is already normalized to string
      const currentUserIdStr = currentUserId;

      console.log('[ChatDetails] 🔍 Message check:', {
        senderId,
        currentUserId: currentUserIdStr,
        messageText: messageText.substring(0, 20),
        match: senderId === currentUserIdStr,
      });

      // IMPORTANT: Ignore messages from current user - we already added them optimistically
      // The socket broadcast is only for the other user to receive the message
      if (
        senderId === currentUserIdStr ||
        senderId === String(currentUserIdStr)
      ) {
        console.log(
          '[ChatDetails] ⚠️ Ignoring message from current user (already added optimistically):',
          {
            senderId,
            currentUserId: currentUserIdStr,
            messageText: messageText.substring(0, 30),
          },
        );
        return;
      }

      // Additional check: If we recently sent a message with the same text, ignore it
      // This catches cases where user_id might not match exactly or socket echoes
      const trimmedText = messageText.trim().toLowerCase();
      const recentSentMessage = Array.from(recentMessagesRef.current).some(
        hash => {
          // Check if hash contains our user ID and the message text
          const hashLower = hash.toLowerCase();
          return (
            hashLower.includes(currentUserIdStr) &&
            hashLower.includes(trimmedText)
          );
        },
      );

      if (recentSentMessage) {
        console.log(
          '[ChatDetails] ⚠️ Ignoring message - matches recently sent message (socket echo):',
          trimmedText,
        );
        return;
      }

      // Also check if this exact message already exists in our messages list
      // This prevents duplicates even if hash check fails
      const messageExists = messages.some(msg => {
        const msgText = msg.text.trim().toLowerCase();
        const msgUserId = String(msg.user._id);
        return msgText === trimmedText && msgUserId === currentUserIdStr;
      });

      if (messageExists) {
        console.log(
          '[ChatDetails] ⚠️ Ignoring message - already exists in messages list:',
          trimmedText,
        );
        return;
      }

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
        console.log(
          '[ChatDetails] ⚠️ Message for different chat, ignoring:',
          messageChatId,
          'vs',
          chatId,
        );
        return;
      }

      // Handle timestamp from date and time fields
      let timestamp: Date;
      if (data.date && data.time) {
        // Backend sends: date: "2024-11-29", time: "07:40"
        timestamp = new Date(`${data.date} ${data.time}`);
      } else if (data.created_at) {
        timestamp =
          typeof data.created_at === 'number'
            ? new Date(data.created_at)
            : new Date(data.created_at);
      } else if (data.timestamp) {
        timestamp =
          typeof data.timestamp === 'number'
            ? new Date(data.timestamp)
            : new Date(data.timestamp);
      } else {
        timestamp = new Date();
      }

      console.log(
        '[ChatDetails] ✅ Message validation passed, adding to UI...',
      );

      // Create a unique hash for this message to track duplicates
      // Round timestamp to nearest second to catch duplicates even with slight time differences
      const roundedTimestamp = Math.floor(timestamp.getTime() / 1000) * 1000;
      const messageHash = `${senderId}_${messageText.trim()}_${roundedTimestamp}`;

      // Check if we've recently processed this exact message
      if (recentMessagesRef.current.has(messageHash)) {
        console.log(
          '[ChatDetails] ⚠️ Duplicate message detected (recent hash), skipping:',
          messageHash,
        );
        return;
      }

      // Check if this is a call invitation message BEFORE adding to messages
      let callData: any = null;
      console.log('[ChatDetails] 🔍 Checking message for call invitation:', {
        messageText: messageText.substring(0, 100),
        senderId,
        currentUserId: currentUserIdStr,
      });
      
      try {
        const parsed = JSON.parse(messageText);
        console.log('[ChatDetails] 📋 Parsed message:', parsed);
        
        if (parsed?.type === 'call_invite' && parsed?.callId && parsed?.callType) {
          callData = parsed;
          console.log('[ChatDetails] ✅ Call invitation detected in message:', callData);
          
          // Show toast notification for incoming call IMMEDIATELY
          const callerName = senderName || t('chatDetails.unknown');
          
          console.log(`[ChatDetails] 🍞 About to show toast: Incoming ${callData.callType === 'audio' ? 'Audio' : 'Video'} Call from ${callerName}`);
          
          // Use setTimeout to ensure toast shows after current execution
          setTimeout(() => {
            try {
              Toast.show({
                type: 'info',
                text1: callData.callType === 'audio' ? t('chatDetails.incomingAudioCall') : t('chatDetails.incomingVideoCall'),
                text2: t('chatDetails.callerCallingYou', { name: callerName }),
                position: 'top',
                visibilityTime: 10000,
                autoHide: true,
                topOffset: 60,
                onPress: () => {
                  console.log('[ChatDetails] 🍞 Toast pressed, navigating to call screen');
                  // Navigate to appropriate call screen (receiver)
                  const screenName = callData.callType === 'audio' ? 'AudioCallScreen' : 'CallScreen';
                  navigate('AppNavigation', {
                    screen: screenName,
                    params: {
                      chatId: callData.chatId || chatId,
                      callType: callData.callType === 'video' ? 'video' : undefined,
                      name: callerName,
                      image: image,
                      otherUserId: senderId,
                      callId: callData.callId,
                      isReceiver: true, // Joining as receiver from notification/toast
                    },
                  });
                  Toast.hide();
                },
              });
              console.log('[ChatDetails] ✅ Toast.show() called successfully');
            } catch (toastError) {
              console.error('[ChatDetails] ❌ Error showing toast:', toastError);
            }
          }, 100);
        } else {
          console.log('[ChatDetails] Message parsed but not a call invitation:', parsed);
        }
      } catch (e) {
        // Not a JSON call message, continue normally
        console.log('[ChatDetails] Message is not JSON (not a call invitation):', messageText.substring(0, 50));
      }

      // Don't add duplicate messages
      // Note: We already filtered out messages from current user above, so this is only for other users' messages
      setMessages(prev => {
        // Check for duplicates by ID first (most reliable)
        if (messageId) {
          const existsById = prev.some(
            msg => String(msg._id) === String(messageId),
          );
          if (existsById) {
            console.log(
              '[ChatDetails] ⚠️ Message already exists (by ID), skipping:',
              messageId,
            );
            return prev;
          }
        }

        // Check if this message matches a recently sent message (socket echo prevention)
        const trimmedText = messageText.trim().toLowerCase();
        const isRecentSent = Array.from(recentMessagesRef.current).some(
          hash => {
            const hashLower = hash.toLowerCase();
            return (
              hashLower.includes(currentUserIdStr) &&
              hashLower.includes(trimmedText)
            );
          },
        );

        if (isRecentSent) {
          console.log(
            '[ChatDetails] ⚠️ Message matches recently sent message (socket echo), skipping',
          );
          return prev;
        }

        // Enhanced duplicate detection: check for same text, sender, and timestamp
        // This catches duplicates even if they have different IDs or no IDs
        const duplicate = prev.some(msg => {
          const sameSender = String(msg.user._id) === String(senderId);
          const sameText = msg.text.trim().toLowerCase() === trimmedText;

          if (sameSender && sameText) {
            const timeDiff = Math.abs(
              new Date(msg.createdAt).getTime() - timestamp.getTime(),
            );
            // If same text, same sender, and within 5 seconds, it's a duplicate
            if (timeDiff < 5000) {
              console.log(
                '[ChatDetails] ⚠️ Duplicate message detected (same text/sender/time):',
                {
                  existingId: msg._id,
                  newId: messageId,
                  timeDiff: timeDiff + 'ms',
                },
              );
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
          if (firstKey) {
            recentMessagesRef.current.delete(firstKey);
          }
        }

        // Remove hash after 10 seconds to allow legitimate resends
        setTimeout(() => {
          recentMessagesRef.current.delete(messageHash);
        }, 10000);

        // For call_invite messages, show call type instead of message text.
        // These should remain English-only in the chat history.
        let displayText = messageText;
        if (callData && callData.type === 'call_invite') {
          displayText = callData.callType === 'audio' ? 'Audio Call' : 'Video Call';
        }

        const messageToAdd: IMessage = {
          _id: messageId || `socket_${Date.now()}_${Math.random()}`,
          text: displayText,
          createdAt: timestamp,
          user: {
            _id: senderId,
            name: senderName,
          },
        };

        console.log(
          '[ChatDetails] ✅✅ Adding new message from socket to UI:',
          messageToAdd,
        );
        return GiftedChat.append(prev, [messageToAdd]);
      });
    };

    // Register event listener and get cleanup function
    // Wait for socket to be connected before setting up listener
    let cleanupMessage: (() => void) | undefined;
    let listenerTimeout: NodeJS.Timeout | undefined;
    
    const setupListener = () => {
      if (!chatSocket.isSocketConnected()) {
        console.log('[ChatDetails] ⏳ Socket not connected yet, retrying listener setup in 500ms...');
        listenerTimeout = setTimeout(setupListener, 500);
        return;
      }

      console.log(
        '[ChatDetails] ✅ Socket connected, registering event listeners for chat:',
        chatId,
      );
      cleanupMessage = chatSocket.onMessageReceived(
        String(chatId),
        handleIncomingMessage,
      );
    };

    // Handle incoming call requests from socket
    const handleIncomingCallRequest = (data: any) => {
      if (!data) {
        console.warn('[ChatDetails] ⚠️ Received empty call request data');
        return;
      }

      console.log('[ChatDetails] 📞 Processing incoming call request:', data);

      // Verify chat_id matches current chat
      const requestChatId = data.chat_id || data.chatId;
      if (String(requestChatId) !== String(chatId)) {
        console.log(
          '[ChatDetails] ⚠️ Call request for different chat, ignoring:',
          requestChatId,
          'vs',
          chatId,
        );
        return;
      }

      // Extract caller information from route params (the other user in the chat)
      const callerName = name || t('chatDetails.unknown');
      const callerImage = image;
      const callerUserId = user_id;

      // Determine call type - default to 'video' if not specified
      // You may want to add callType to the payload or infer from context
      const callType = data.callType || 'video';

      // Generate callId if not provided in payload
      const callId = data.callId || generateCallId();

      console.log('[ChatDetails] 📞 Setting up incoming call:', {
        callId,
        callType,
        callerName,
        callerUserId,
        chatId,
      });

      // Set incoming call state to trigger IncomingCallModal
      setIncomingCall({
        callId,
        callType,
        callerName,
        callerImage,
        callerUserId,
        chatId: String(chatId),
      });
    };

    // Setup call request listener
    let cleanupCallRequest: (() => void) | undefined;
    let callRequestListenerTimeout: NodeJS.Timeout | undefined;

    const setupCallRequestListener = () => {
      if (!chatSocket.isSocketConnected()) {
        console.log('[ChatDetails] ⏳ Socket not connected yet, retrying call request listener setup in 500ms...');
        callRequestListenerTimeout = setTimeout(setupCallRequestListener, 500);
        return;
      }

      console.log(
        '[ChatDetails] ✅ Socket connected, registering call request listener for chat:',
        chatId,
      );
      cleanupCallRequest = chatSocket.onCallRequest(
        String(chatId),
        handleIncomingCallRequest,
      );
    };

    // Start setting up call request listener
    setupCallRequestListener();

    // Start setting up listener (will retry if socket not ready)
    setupListener();

    // Cleanup on unmount
    return () => {
      console.log(
        '[ChatDetails] 🧹 Cleaning up socket listeners for chat:',
        chatId,
      );
      clearTimeout(joinTimeout);
      if (listenerTimeout) {
        clearTimeout(listenerTimeout);
      }
      if (callRequestListenerTimeout) {
        clearTimeout(callRequestListenerTimeout);
      }
      if (cleanupMessage) {
        cleanupMessage();
      }
      if (cleanupCallRequest) {
        cleanupCallRequest();
      }
      chatSocket.leaveRoom(String(chatId));
    };
  }, [chatId, currentUserId, authToken, t]);

  // Call invitations are now handled via chat messages (see handleIncomingMessage)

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
    if (option === 'block') {
      setBlockDialogVisible(true);
    } else if (option === 'watchTogether') {
      // Find the other user's ID from messages
      const apiMessages = chatData?.data ?? [];
      const otherUser = apiMessages.find(
        (m: any) => m.user_id !== currentUserId,
      );
      const otherUserId = otherUser?.user_id || null;

      navigate('AppNavigation', {
        screen: 'WorkTogther',
        params: {
          chatId: chatId,
          otherUserId: otherUserId,
          currentUserId: currentUserId,
        },
      });
    } else if (option === 'unmatch') {
      setUnmatchDialogVisible(true);
    } else if (option === 'playGame') {
      // Navigate to Unity game screen - uses @azesmway/react-native-unity
      const apiMessages = chatData?.data ?? [];
      const otherUser = apiMessages.find(
        (m: any) => m.user_id !== currentUserId,
      );
      const otherUserId = otherUser?.user_id || null;

      navigation.push('Unity', {
        chatId: chatId,
        otherUserId,
        currentUserId,
        unitySessionKey: Date.now(),
      });
    } else if (option === 'reminders') {
      navigate('AppNavigation', {screen: 'ReminderScreen'});
    } else if (option === 'greetingCards') {
      navigate('AppNavigation', {
        screen: 'MyPurchase',
        params: {type: 'Greeting Card'},
      });
    } else if (option === 'reportUser') {
      setReportDialogVisible(true);
    } else if (option === 'sendPrivateRequest') {
      setPrivateContentDialogVisible(true);
      setMenuVisible(false);
    } else if (option === 'addRemovePrivateAccess') {
      setRemoveAccessDialogVisible(true);
      setMenuVisible(false);
    }

    // etc.
  };

  const handleDotsPress = () => {
    setMenuVisible(prev => !prev);
  };

  return (
    <>
      <AppWrapper
        scroll={false}
        contentContainerStyle={{
          alignItems: 'stretch',
          // paddingBottom: heightPixel(30),
        }}>
        <StatusBar
          translucent
          backgroundColor={'transparent'}
          barStyle={'dark-content'}
        />
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingTop: heightPixel(20),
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

          <Row style={{flex: 1, marginLeft: widthPixel(10)}}>
            <Image
              source={
                typeof image === 'string' && /^https?:\/\//.test(image)
                  ? {uri: image}
                  : images.icons.woman
              }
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
                {name}
              </Text>
              <Text
                size={10}
                family="PlusJakartaSans"
                weight="medium"
                style={{color: '#838383'}}>
                {isBlocked ? t('chatDetails.statusUserBlocked') : t('chatDetails.statusOnline')}
              </Text>
            </View>
          </Row>

          <Row style={{gap: widthPixel(12)}}>
            <TouchableOpacity
              onPress={() => {
                // Use user_id from route params (the other user's ID)
                const otherUserId = user_id;

                if (!otherUserId) {
                  console.warn(
                    '[ChatDetails] Cannot initiate call: no other user found',
                  );
                  return;
                }

                // Generate call ID
                const callId = generateCallId();
                
                // Send call message via chat
                sendCallMessage('audio', callId, name || 'User');

                // Send Agora RTM call invitation so callee gets incoming call signal (channelId must be ≤64 bytes)
                agoraRtmCallService.sendLocalInvitation(String(otherUserId), {
                  chatId,
                  content: JSON.stringify({
                    chatId: String(chatId),
                    callType: 'audio',
                    name: name || 'User',
                  }),
                }).catch((err) => {
                  console.warn('[ChatDetails] Agora RTM invite (audio) failed:', err);
                });

                // Send callRequest socket event
                if (chatSocket.isSocketConnected()) {
                  chatSocket.sendCallRequest({
                    chat_id: chatId,
                    extraD: 'Calling...',
                    callType: 'audio',
                    callId: callId,
                  });
                }

                // Show toast for caller
                Toast.show({
                  type: 'info',
                  text1: t('chatDetails.calling'),
                  text2: t('chatDetails.callingUser', { name: name || t('chatDetails.user') }),
                  position: 'top',
                  visibilityTime: 3000,
                  autoHide: true,
                  topOffset: 60,
                });

                console.log('[ChatDetails] 📞 Audio call initiated:', callId);
                setCurrentCallId(callId);
                setIsOutgoingCall(true);

                // Navigate to AudioCallScreen immediately (caller side)
                navigate('AppNavigation', {
                  screen: 'AudioCallScreen',
                  params: {
                    chatId: chatId,
                    name: name,
                    image: image,
                    otherUserId: otherUserId,
                    callId: callId,
                    callType: 'audio',
                    disableCameraOnJoin: true,
                  },
                });
              }}>
              <Image
                source={images.icons.cell}
                style={{
                  width: widthPixel(20),
                  height: heightPixel(20),
                  resizeMode: 'contain',
                }}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                // Use user_id from route params (the other user's ID)
                const otherUserId = user_id;

                if (!otherUserId) {
                  console.warn(
                    '[ChatDetails] Cannot initiate call: no other user found',
                  );
                  return;
                }

                // Generate call ID
                const callId = generateCallId();
                
                // Send call message via chat
                sendCallMessage('video', callId, name || 'User');

                // Send Agora RTM call invitation so callee gets incoming call signal (channelId must be ≤64 bytes)
                agoraRtmCallService.sendLocalInvitation(String(otherUserId), {
                  chatId,
                  content: JSON.stringify({
                    chatId: String(chatId),
                    callType: 'video',
                    name: name || 'User',
                  }),
                }).catch((err) => {
                  console.warn('[ChatDetails] Agora RTM invite (video) failed:', err);
                });

                // Send callRequest socket event
                if (chatSocket.isSocketConnected()) {
                  chatSocket.sendCallRequest({
                    chat_id: chatId,
                    extraD: 'Calling...',
                    callType: 'video',
                    callId: callId,
                  });
                }

                // Show toast for caller
                Toast.show({
                  type: 'info',
                  text1: t('chatDetails.calling'),
                  text2: t('chatDetails.callingUser', { name: name || t('chatDetails.user') }),
                  position: 'top',
                  visibilityTime: 3000,
                  autoHide: true,
                  topOffset: 60,
                });

                console.log('[ChatDetails] 📞 Video call initiated:', callId);
                setCurrentCallId(callId);
                setIsOutgoingCall(true);

                // Navigate to CallScreen immediately (caller side)
                navigate('AppNavigation', {
                  screen: 'CallScreen',
                  params: {
                    chatId: chatId,
                    callType: 'video',
                    name: name,
                    image: image,
                    otherUserId: otherUserId,
                    callId: callId,
                    isReceiver: false, // Initiating call as caller
                  },
                });
              }}>
              <Image
                source={images.icons.record}
                style={{
                  width: widthPixel(20),
                  height: heightPixel(20),
                  resizeMode: 'contain',
                }}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => navigate('AppNavigation', {screen: 'MyPurchase'})}>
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
                align="center"
                justify="space-evenly">
                <View
                  style={{
                    height: heightPixel(4),
                    width: heightPixel(4),
                    borderRadius: heightPixel(2),
                    backgroundColor: 'black',
                  }}
                />
                <View
                  style={{
                    height: heightPixel(4),
                    width: heightPixel(4),
                    borderRadius: heightPixel(2),
                    backgroundColor: 'black',
                  }}
                />
                <View
                  style={{
                    height: heightPixel(4),
                    width: heightPixel(4),
                    borderRadius: heightPixel(2),
                    backgroundColor: 'black',
                  }}
                />
              </Row>
            </TouchableOpacity>
          </Row>
        </View>

        <View style={{flex: 1}}>
          {isBlocked && (
            <View
              style={{paddingVertical: heightPixel(10), alignItems: 'center'}}>
              <Text
                size={12}
                family="PlusJakartaSans"
                weight="medium"
                style={{color: '#838383', textAlign: 'center'}}>
                {t('chatDetails.blockedMessage')}
              </Text>
            </View>
          )}
          <GiftedChat
            text={text}
            onInputTextChanged={setText}
            messages={messages}
            onSend={onSend}
            user={{
              _id: currentUserId,
              name: currentUser?.name ?? t('chatDetails.you'),
            }}
            // renderChatEmpty={() => (
            //   <View>
            //     <Text>No messages yet. Say hello!</Text>
            //   </View>
            // )}
            renderInputToolbar={props =>
              isBlocked
                ? null
                : renderInputToolbar(
                    props,
                    text,
                    setText,
                    onSend,
                    currentUserId,
                    currentUser?.name,
                  )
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
        </View>
      </AppWrapper>

      {/* Dropdown-style options menu anchored to the header three-dots icon */}
      {menuVisible && (
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setMenuVisible(false)}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            justifyContent: 'flex-start',
            alignItems: 'flex-end',
          }}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => {}}
            style={{
              // Position dropdown clearly below the header (no overlap)
              marginTop:
                Platform.OS === 'ios' ? heightPixel(100) : heightPixel(90),
              marginRight: widthPixel(20),
            }}>
            <View
              style={{
                backgroundColor: '#fff',
                borderRadius: widthPixel(10),
                padding: widthPixel(10),
                width: widthPixel(150),
                maxHeight: heightPixel(350),
              }}>
              <ScrollView showsVerticalScrollIndicator={false}>
                {MENU_OPTION_KEYS.map((optionKey, index) => (
                  <TouchableOpacity
                    key={optionKey}
                    onPress={() => handleMenuSelect(optionKey)}
                    style={{
                      paddingVertical: heightPixel(6),
                      borderBottomWidth:
                        index < MENU_OPTION_KEYS.length - 1 ? 1.5 : 0,
                      borderBottomColor: '#2022264D',
                    }}>
                    <Text
                      style={{textAlign: 'center', color: colors.black}}
                      family="PlusJakartaSans"
                      size={11}
                      weight="semibold">
                      {t(`chatDetails.menu.${optionKey}`)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </TouchableOpacity>
        </TouchableOpacity>
      )}

      {(isLoading || isSending || isBlocking || isUnmatching) && (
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
          }}>
          <ActivityIndicator size="large" color={'#000'} />
        </View>
      )}
      <DialogBox
        visible={blockErrorDialogVisible}
        heading={t('chatDetails.dialogs.blockFailed')}
        status="warning"
        subheading={blockErrorMessage}
        onClose={() => setBlockErrorDialogVisible(false)}
        button={[
          {
            text: t('chatDetails.buttons.ok'),
            onPress: () => setBlockErrorDialogVisible(false),
          },
        ]}
      />
      <DialogBox
        visible={reportDialogVisible}
        heading={t('chatDetails.dialogs.reportUser')}
        status="warning"
        subheading={t('chatDetails.dialogs.reportConfirm', { name: name || '' })}
        onClose={() => {
          if (!isReporting) {
            setReportDialogVisible(false);
          }
        }}
        button={[
          {
            text: t('chatDetails.buttons.yes'),
            isLoading: isReporting,
            onPress: () => {
              setIsReporting(true);
              setTimeout(() => {
                setIsReporting(false);
                setReportDialogVisible(false);
                setTimeout(() => {
                  setReportSuccessVisible(true);
                }, 500);
              }, 2000);
            },
          },
          {
            text: t('chatDetails.buttons.no'),
            onPress: () => {
              if (!isReporting) {
                setReportDialogVisible(false);
              }
            },
          },
        ]}
      />
      <DialogBox
        visible={blockDialogVisible}
        heading={t('chatDetails.dialogs.blockUser')}
        status="warning"
        subheading={t('chatDetails.dialogs.blockConfirm', { name: name || '' })}
        onClose={() => setBlockDialogVisible(false)}
        button={[
          {
            text: t('chatDetails.buttons.yes'),
            onPress: async () => {
              setBlockDialogVisible(false);

              try {
                if (!user_id) {
                  setBlockErrorMessage(
                    t('chatDetails.errors.userIdMissingBlock'),
                  );
                  setBlockErrorDialogVisible(true);
                  return;
                }
                const response = await blockUser({user_id: user_id}).unwrap();
                const successMessage =
                  response?.data?.message ||
                  response?.message ||
                  `${name} has been blocked successfully!`;

                // Mark this chat as blocked locally so user cannot send more messages
                setIsBlocked(true);

                // Store API success message for dialog (e.g. "User already blocked")
                setBlockSuccessMessage(successMessage);
                setBlockSuccessDialogVisible(true);
              } catch (error: any) {
                const apiMessage =
                  error?.data?.message ||
                  error?.data?.error ||
                  error?.message ||
                  t('chatDetails.errors.blockFailed');
                setBlockErrorMessage(apiMessage);
                setBlockErrorDialogVisible(true);
              }
            },
          },
          {
            text: t('chatDetails.buttons.no'),
            onPress: () => setBlockDialogVisible(false),
          },
        ]}
      />
      <DialogBox
        visible={blockSuccessDialogVisible}
        status="correct"
        heading={t('chatDetails.dialogs.successful')}
        subheading={
          blockSuccessMessage || t('chatDetails.dialogs.blockSuccess', { name: name || '' })
        }
        onClose={() => setBlockSuccessDialogVisible(false)}
        button={[
          {
            text: t('chatDetails.buttons.ok'),
            onPress: () => {
              setBlockSuccessDialogVisible(false);
              setBlockDialogVisible(false);
              navigate('DrawerNavigation', {screen: 'BlockStack'});
            },
          },
        ]}
      />
      <DialogBox
        visible={watchTogetherDialogVisible}
        heading={t('chatDetails.dialogs.acceptRequest')}
        status="warning"
        subheading={t('chatDetails.dialogs.watchTogetherRequest', { name: name || '' })}
        onClose={() => setWatchTogetherDialogVisible(false)}
        button={[
          {
            text: t('chatDetails.buttons.yes'),
            onPress: () => {
              setWatchTogetherDialogVisible(false);
              setWatchSuccessDialogVisible(true);
            },
          },
          {
            text: t('chatDetails.buttons.no'),
            onPress: () => setWatchTogetherDialogVisible(false),
          },
        ]}
      />
      <DialogBox
        visible={watchSuccessDialogVisible}
        status="correct"
        heading={t('chatDetails.dialogs.watchTogether')}
        subheading={t('chatDetails.dialogs.watchTogetherSuccess', { name: name || '' })}
        onClose={() => setWatchSuccessDialogVisible(false)}
        button={[
          {
            text: t('chatDetails.buttons.ok'),
            onPress: () => {
              setWatchSuccessDialogVisible(false);
              setWatchTogetherDialogVisible(false);
              navigate('AppNavigation', {
                screen: 'WorkTogther',
                params: {
                  chatId: chatId,
                  otherUserId: user_id,
                  currentUserId: currentUserId,
                },
              });
            },
          },
        ]}
      />
      <DialogBox
        visible={unmatchDialogVisible}
        heading={t('chatDetails.dialogs.unmatchUser')}
        status="warning"
        subheading={t('chatDetails.dialogs.unmatchConfirm', { name: name || '' })}
        onClose={() => setUnmatchDialogVisible(false)}
        button={[
          {
            text: t('chatDetails.buttons.yes'),
            onPress: async () => {
              setUnmatchDialogVisible(false);

              try {
                if (!user_id) {
                  setUnmatchErrorMessage(
                    t('chatDetails.errors.userIdMissingUnmatch'),
                  );
                  setUnmatchErrorDialogVisible(true);
                  return;
                }
                const result = await unmatchUser({user_id: user_id});
                if (result.error) {
                  throw result.error;
                }
                const response = result.data;
                const successMessage =
                  response?.data?.message ||
                  response?.message ||
                  `${name} has been unmatched successfully!`;

                // Store API success message for dialog
                setUnmatchSuccessMessage(successMessage);
                setUnmatchSuccessDialogVisible(true);
              } catch (error: any) {
                const apiMessage =
                  error?.data?.message ||
                  error?.data?.error ||
                  error?.message ||
                  t('chatDetails.errors.unmatchFailed');
                setUnmatchErrorMessage(apiMessage);
                setUnmatchErrorDialogVisible(true);
              }
            },
          },
          {
            text: t('chatDetails.buttons.no'),
            onPress: () => setUnmatchDialogVisible(false),
          },
        ]}
      />
      <DialogBox
        visible={unmatchSuccessDialogVisible}
        status="correct"
        heading={t('chatDetails.dialogs.successful')}
        subheading={
          unmatchSuccessMessage || t('chatDetails.dialogs.unmatchSuccess', { name: name || '' })
        }
        onClose={() => setUnmatchSuccessDialogVisible(false)}
        button={[
          {
            text: t('chatDetails.buttons.ok'),
            onPress: () => {
              setUnmatchSuccessDialogVisible(false);
              setUnmatchDialogVisible(false);
              goBack();
            },
          },
        ]}
      />
      <DialogBox
        visible={unmatchErrorDialogVisible}
        heading={t('chatDetails.dialogs.unmatchFailed')}
        status="warning"
        subheading={unmatchErrorMessage}
        onClose={() => setUnmatchErrorDialogVisible(false)}
        button={[
          {
            text: t('chatDetails.buttons.ok'),
            onPress: () => setUnmatchErrorDialogVisible(false),
          },
        ]}
      />
      <DialogBox
        visible={privateContentDialogVisible}
        heading={t('chatDetails.dialogs.givePermission')}
        status="warning"
        subheading={t('chatDetails.dialogs.givePermissionConfirm', { name: name || '' })}
        onClose={() => {
          setPrivateContentDialogVisible(false);
        }}
        button={[
          {
            text: t('chatDetails.buttons.yes'),
            onPress: () => {
              setPrivateContentDialogVisible(false);
              setTimeout(() => {
                setPermissionDialogVisible(true);
              }, 500);
            },
          },
          {
            text: t('chatDetails.buttons.no'),
            onPress: () => setPrivateContentDialogVisible(false),
          },
        ]}
      />
      <DialogBox
        visible={removeAccessDialogVisible}
        heading={t('chatDetails.dialogs.removeAccess')}
        status="warning"
        subheading={t('chatDetails.dialogs.removeAccessConfirm', { name: name || '' })}
        onClose={() => setRemoveAccessDialogVisible(false)}
        button={[
          {
            text: t('chatDetails.buttons.yes'),
            onPress: () => {
              setRemoveAccessSuccessDialogVisible(true);
              setRemoveAccessDialogVisible(false);
            },
          },
          {
            text: t('chatDetails.buttons.no'),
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
        heading={t('chatDetails.dialogs.reason')}
        subheading=""
        onPress={() => {
          setReasonBoxVisible(false);
          setPrivateContentDialogVisible(false);
          setTimeout(() => {
            setReportSuccessVisible(true);
          }, 500);
        }}
        button={[
          {
            text: t('chatDetails.buttons.submit'),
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
        heading={t('chatDetails.dialogs.successful')}
        status="correct"
        subheading={t('chatDetails.dialogs.permissionGranted', { name: name || '' })}
        onClose={() => setPermissionDialogVisible(false)}
        button={[
          {
            text: t('chatDetails.buttons.ok'),
            onPress: () => {
              setPermissionDialogVisible(false);
              setPrivateContentDialogVisible(false);
            },
          },
        ]}
      />
      <DialogBox
        visible={removeAccessSuccessDialogVisible}
        heading={t('chatDetails.dialogs.successful')}
        status="correct"
        subheading={t('chatDetails.dialogs.removeAccessSuccess', { name: name || '' })}
        onClose={() => setRemoveAccessSuccessDialogVisible(false)}
        button={[
          {
            text: t('chatDetails.buttons.ok'),
            onPress: () => {
              setRemoveAccessSuccessDialogVisible(false);
              setReasonBoxVisible(false);
            },
          },
        ]}
      />
      <DialogBox
        visible={reportSuccessVisible}
        status="correct"
        heading={t('chatDetails.dialogs.successful')}
        subheading={t('chatDetails.dialogs.reportSuccess', { name: name || '' })}
        onClose={() => setReportSuccessVisible(false)}
        button={[
          {
            text: t('chatDetails.buttons.ok'),
            onPress: () => {
              setReportSuccessVisible(false);
              // setBlockSuccessDialogVisible(false);
              // setBlockDialogVisible(false);
              // navigate("DrawerNavigation", { screen: "BlockStack" })
            },
          },
        ]}
      />
      <IncomingCallModal
        visible={!!incomingCall}
        callerName={incomingCall?.callerName || t('chatDetails.unknown')}
        callerImage={incomingCall?.callerImage}
        callType={incomingCall?.callType || 'video'}
        onAccept={() => {
          if (incomingCall) {
            console.log(
              '[ChatDetails] 📞 Accepting call:',
              incomingCall.callId,
            );

            // Navigate to appropriate call screen based on call type (receiver)
            const screenName = incomingCall.callType === 'audio' ? 'AudioCallScreen' : 'CallScreen';
            navigate('AppNavigation', {
              screen: screenName,
              params: {
                chatId: incomingCall.chatId,
                callType: incomingCall.callType === 'video' ? 'video' : undefined,
                name: incomingCall.callerName,
                image: incomingCall.callerImage,
                otherUserId: incomingCall.callerUserId,
                callId: incomingCall.callId,
                isReceiver: true, // Joining as receiver from modal
              },
            });

            setIncomingCall(null);
          }
        }}
        onDecline={() => {
          if (incomingCall) {
            console.log(
              '[ChatDetails] 📞 Declining call:',
              incomingCall.callId,
            );
            setIncomingCall(null);
          }
        }}
      />
    </>
  );
};

export default ChatDetails;
