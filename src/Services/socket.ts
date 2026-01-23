/**
 * Socket.IO client for real-time chat
 * Simple implementation based on working GoodEye pattern
 */
import io from 'socket.io-client';

// const SOCKET_URL = 'https://custom-dev.onlinetestingserver.com:9997/';
const SOCKET_URL = 'https://custom-dev.onlinetestingserver.com:2160/';

class ChatSocket {
  socket: any = null;
  isConnected: boolean = false;
  userId: string | null = null;
  private lastNonPollingErrorAt: number | null = null;

  /**
   * Connect to the socket server
   * @param {string} userId - Current user ID
   * @param {string} authToken - Authentication token
   */
  connect(userId: string, authToken?: string) {
    // If already connected with same user, return
    if (this.socket && this.isConnected && this.userId === userId) {
      console.log('[Socket] ✅ Already connected for user:', userId);
      return;
    }

    // Disconnect existing socket if connecting with different user
    if (this.socket && this.userId !== userId) {
      console.log('[Socket] 🔄 Switching user, disconnecting old socket...');
      this.disconnect();
    }

    this.userId = userId;

    console.log('[Socket] 🔌 Connecting to:', SOCKET_URL);
    console.log('[Socket] 🔌 User ID:', userId);
    if (!authToken) {
      console.log('[Socket] ⚠️ No auth token provided, attempting unauthenticated socket connection');
    }

    try {
      // Create socket connection - mirror simple working pattern from BroadcastMessages
      this.socket = io(SOCKET_URL, {
        transports: ['websocket', 'polling'], // Websocket first, polling as fallback
        reconnection: true,
        reconnectionAttempts: 10,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
        timeout: 20000,
        // Pass token using both query and auth (common socket.io patterns)
        ...(authToken && {
          query: {
            token: authToken,
          },
          auth: {
            token: authToken,
          },
        }),
      });

      // Setup connection event listeners
      this.setupConnectionListeners();

      // Log all events for debugging
      this.socket.onAny((eventName: string, ...args: any[]) => {
        console.log('[Socket] 📡 Event:', eventName, args?.[0]);
      });
    } catch (error) {
      console.error('[Socket] ❌ Failed to create connection:', error);
      throw error;
    }
  }

  /**
   * Setup connection event listeners
   */
  setupConnectionListeners() {
    if (!this.socket) return;

    this.socket.on('connect', () => {
      this.isConnected = true;
      console.log('[Socket] ✅ Connected! ID:', this.socket.id);
      console.log('[Socket] ✅ Transport:', this.socket.io.engine.transport.name);
    });

    this.socket.on('disconnect', (reason: string) => {
      this.isConnected = false;
      console.log('[Socket] ❌ Disconnected:', reason);

      if (reason === 'io server disconnect') {
        console.log('[Socket] 🔄 Server disconnected, reconnecting...');
        this.socket.connect();
      }
    });

    this.socket.on('connect_error', (error: any) => {
      // Socket.IO often reports transient "xhr poll error" while upgrading transports.
      // This is noisy in React Native dev (red error screens) even though the socket
      // can still successfully connect or reconnect over websocket.
      if (error?.message === 'xhr poll error') {
        console.log(
          '[Socket] ⚠️ Polling transport error (non-fatal, ignoring):',
          error.message,
        );
        return;
      }

      // Throttle logging of other connection errors to avoid noisy spam
      const now = Date.now();
      if (!this.lastNonPollingErrorAt || now - this.lastNonPollingErrorAt > 5000) {
        this.lastNonPollingErrorAt = now;
        console.error('[Socket] ❌ Connection error:', error.message);
      } else {
        console.log(
          '[Socket] ⚠️ Suppressed repeated connection error:',
          error.message,
        );
      }
    });

    this.socket.on('reconnect_attempt', (attemptNumber: number) => {
      console.log('[Socket] 🔄 Reconnection attempt', attemptNumber);
    });

    this.socket.on('reconnect', (attemptNumber: number) => {
      this.isConnected = true;
      console.log('[Socket] ✅ Reconnected after', attemptNumber, 'attempts');
    });

    this.socket.on('reconnect_error', (error: any) => {
      console.error('[Socket] ❌ Reconnection error:', error.message);
    });
  }

  /**
   * Join a chat room
   * @param {string} roomId - Chat room ID
   */
  joinRoom(roomId: string) {
    if (!this.socket || !this.isConnected) {
      console.error('[Socket] ❌ Cannot join room: not connected');
      return false;
    }

    console.log('[Socket] 🚪 Joining room:', roomId);
    this.socket.emit('join', String(roomId));
    return true;
  }

  /**
   * Leave a chat room
   * @param {string} roomId - Chat room ID
   */
  leaveRoom(roomId: string) {
    if (!this.socket || !this.isConnected) {
      return false;
    }

    console.log('[Socket] 🚪 Leaving room:', roomId);
    this.socket.emit('leave', String(roomId));
    return true;
  }

  /**
   * Send a message via socket (for real-time broadcasting)
   * Note: Message should already be saved via API first
   * @param {string} message - Message text
   * @param {string} chatId - Chat ID
   * @param {string} userId - Sender user ID
   * @param {string} deviceToken - Optional device token for FCM
   */
  sendMessage(message: string, chatId: string, userId: string, deviceToken?: string) {
    if (!this.socket || !this.isConnected) {
      console.error('[Socket] ❌ Cannot send: not connected');
      console.error('[Socket]   Socket exists:', !!this.socket);
      console.error('[Socket]   Is connected:', this.isConnected);
      return false;
    }

    // Backend expects: { chat_id, text, user_id, device_token }
    const payload: any = {
      chat_id: String(chatId),
      text: String(message), // Backend uses 'text', not 'message'
      user_id: String(userId),
    };

    if (deviceToken) {
      payload.device_token = deviceToken;
    }

    console.log('[Socket] 📤 Broadcasting message via socket:', payload);
    console.log('[Socket]   Socket ID:', this.socket.id);
    console.log('[Socket]   Socket connected:', this.socket.connected);

    try {
      // Backend listens for 'sendMessage' event
      this.socket.emit('sendMessage', payload);
      console.log('[Socket] ✅ Message broadcasted via socket');
      return true;
    } catch (error) {
      console.error('[Socket] ❌ Error sending message:', error);
      return false;
    }
  }

  /**
   * Listen for incoming messages from a specific chat room
   * Backend emits to: data.chat_id event and 'newReceivedMessage' event
   * We only listen to chat_id event to avoid duplicates
   * @param {string} chatId - Chat ID to listen for
   * @param {Function} callback - Callback function
   * @returns {Function} cleanup function
   */
  onMessageReceived(chatId: string, callback: (data: any) => void) {
    if (!this.socket) {
      console.error('[Socket] ❌ Socket not initialized');
      return () => { };
    }

    const wrappedCallback = (data: any) => {
      console.log('[Socket] 📩 Message received for chat:', chatId, data);
      callback(data);
    };

    // Backend emits to two places:
    // 1. io.emit(data.chat_id, data) - chat-specific event
    // 2. io.emit("newReceivedMessage", data) - global event
    // 
    // We only listen to the chat_id event to avoid duplicates.
    // The chat_id event is more specific and reliable.
    this.socket.on(String(chatId), wrappedCallback);

    // Return cleanup function
    return () => {
      if (this.socket) {
        this.socket.off(String(chatId), wrappedCallback);
      }
    };
  }

  /**
   * Listen for any incoming messages (global listener)
   * @param {Function} callback - Callback function
   * @returns {Function} cleanup function
   */
  onAnyMessageReceived(callback: (data: any) => void) {
    if (!this.socket) {
      console.error('[Socket] ❌ Socket not initialized');
      return () => { };
    }

    const wrappedCallback = (data: any) => {
      console.log('[Socket] 📩 Any message received:', data);
      callback(data);
    };

    // Listen to global 'newReceivedMessage' event
    this.socket.on('newReceivedMessage', wrappedCallback);

    // Return cleanup function
    return () => {
      if (this.socket) {
        this.socket.off('newReceivedMessage', wrappedCallback);
      }
    };
  }

  /**
   * Disconnect from socket server
   */
  disconnect() {
    if (this.socket) {
      console.log('[Socket] 🔌 Disconnecting...');
      this.socket.removeAllListeners();
      this.socket.disconnect();
      this.socket = null;
      this.isConnected = false;
      this.userId = null;
    }
  }

  /**
   * Check if socket is connected
   */
  isSocketConnected() {
    return this.socket && this.isConnected;
  }

  /**
   * Join a watch together room
   * @param {string} chatId - Chat ID
   * @param {string} userId - User ID
   * @param {string} userName - User name
   * @param {string} userImage - User image URL
   */
  joinWatchRoom(chatId: string, userId?: string, userName?: string, userImage?: string) {
    if (!this.socket || !this.isConnected) {
      console.error('[Socket] ❌ Cannot join watch room: not connected');
      return false;
    }

    const payload: any = {
      chat_id: String(chatId),
      action: 'user_joined',
    };

    if (userId) payload.user_id = String(userId);
    if (userName) payload.user_name = userName;
    if (userImage) payload.user_image = userImage;

    console.log('[Socket] 📺 Joining watch room:', payload);
    try {
      this.socket.emit('joinWatchRoom', payload);
      // Backend should: 1) socket.join('wt-'+data.chat_id) 2) broadcast to room:
      //   socket.to('wt-'+data.chat_id).emit('wt-'+data.chat_id, { action:'user_joined', user_id, user_name, user_image, chat_id })
      //   so other clients get user_joined and we can show "X in room" / host vs guest.
      this.socket.emit('join', 'wt-' + String(chatId));
      this.joinRoom(chatId);
      return true;
    } catch (error) {
      console.error('[Socket] ❌ Error joining watch room:', error);
      return false;
    }
  }

  /**
   * Listen for watch-together events on the chatId room (fallback when backend
   * broadcasts to chatId instead of wt-{chatId}). Only forwards watch-style
   * payloads (action, video_id, or message with user_id).
   */
  onWatchRoomFallback(chatId: string, callback: (data: any) => void) {
    if (!this.socket) {
      console.error('[Socket] ❌ Socket not initialized');
      return () => {};
    }

    const eventName = String(chatId);
    const wrappedCallback = (data: any) => {
      if (!data) return;
      const isWatch =
        (data.action && ['sync', 'change_video', 'message', 'user_joined', 'user_left'].includes(data.action)) ||
        !!data.video_id ||
        !!(data.message && data.user_id);
      if (isWatch) {
        console.log('[Socket] 📺 Watch fallback (chatId) received:', data);
        callback(data);
      }
    };

    this.socket.on(eventName, wrappedCallback);

    return () => {
      if (this.socket) {
        this.socket.off(eventName, wrappedCallback);
      }
    };
  }

  /**
   * Listen for change_video / videoChange (web-style). Some backends use
   * io.to(room).emit('change_video', { chat_id, video_id }).
   */
  onWatchVideoChangeEvent(chatId: string, callback: (data: any) => void) {
    if (!this.socket) return () => {};
    const handler = (d: any) => {
      if (d && String(d.chat_id || d.chatId) === String(chatId)) {
        const videoId = d.video_id || d.videoId;
        if (videoId) {
          console.log('[Socket] 📺 change_video/videoChange received:', d);
          callback({ ...d, action: 'change_video', video_id: videoId });
        }
      }
    };
    this.socket.on('change_video', handler);
    this.socket.on('videoChange', handler);
    this.socket.on('changeVideo', handler);
    return () => {
      if (this.socket) {
        this.socket.off('change_video', handler);
        this.socket.off('videoChange', handler);
        this.socket.off('changeVideo', handler);
      }
    };
  }

  /**
   * Listen for syncVideoState / sync (web-style) for play/pause/seek.
   */
  onWatchSyncEvent(chatId: string, callback: (data: any) => void) {
    if (!this.socket) return () => {};
    const handler = (d: any) => {
      if (d && String(d.chat_id || d.chatId) === String(chatId)) {
        console.log('[Socket] 📺 syncVideoState/sync received:', d);
        callback({ ...d, action: 'sync' });
      }
    };
    this.socket.on('syncVideoState', handler);
    this.socket.on('sync', handler);
    return () => {
      if (this.socket) {
        this.socket.off('syncVideoState', handler);
        this.socket.off('sync', handler);
      }
    };
  }

  /**
   * Listen for watchMessage / watchChat (web-style) for real-time watch chat.
   */
  onWatchMessageEvent(chatId: string, callback: (data: any) => void) {
    if (!this.socket) return () => {};
    const handler = (d: any) => {
      const msg = d?.message ?? d?.text;
      if (d && String(d.chat_id || d.chatId) === String(chatId) && msg != null) {
        console.log('[Socket] 📺 watchMessage/watchChat received:', d);
        callback({
          ...d,
          action: 'message',
          message: msg,
          user_id: d.user_id || d.userId,
          user_name: d.user_name || d.userName,
        });
      }
    };
    this.socket.on('watchMessage', handler);
    this.socket.on('watchChat', handler);
    this.socket.on('sendWatchMessage', handler);
    return () => {
      if (this.socket) {
        this.socket.off('watchMessage', handler);
        this.socket.off('watchChat', handler);
        this.socket.off('sendWatchMessage', handler);
      }
    };
  }

  /**
   * Leave a watch together room
   * @param {string} chatId - Chat ID
   * @param {string} userId - User ID
   * @param {string} userName - User name
   */
  leaveWatchRoom(chatId: string, userId?: string, userName?: string) {
    if (!this.socket || !this.isConnected) {
      console.error('[Socket] ❌ Cannot leave watch room: not connected');
      return false;
    }

    const payload: any = {
      chat_id: String(chatId),
      action: 'user_left',
    };

    if (userId) payload.user_id = String(userId);
    if (userName) payload.user_name = userName;

    console.log('[Socket] 📺 Leaving watch room:', payload);
    try {
      this.socket.emit('leaveWatchRoom', payload);
      return true;
    } catch (error) {
      console.error('[Socket] ❌ Error leaving watch room:', error);
      return false;
    }
  }

  /**
   * Sync video state with other users
   * @param {string} chatId - Chat ID
   * @param {object} state - Video state
   */
  syncVideoState(chatId: string, state: {
    is_playing: boolean;
    current_time: number;
    video_id: string;
    user_id?: string;
  }) {
    if (!this.socket || !this.isConnected) {
      console.error('[Socket] ❌ Cannot sync video state: not connected');
      return false;
    }

    const payload = {
      chat_id: String(chatId),
      action: 'sync',
      is_playing: state.is_playing,
      current_time: state.current_time,
      video_id: state.video_id,
      user_id: state.user_id,
      // Also include tm for backwards compatibility
      tm: this.formatTimeForSync(state.current_time),
    };

    console.log('[Socket] 📺 Syncing video state:', payload);
    try {
      this.socket.emit('watchTogetherEvent', payload);
      // Web useSocket may use 'syncVideoState' — emit both for backend compatibility
      this.socket.emit('syncVideoState', { chat_id: String(chatId), ...state });
      return true;
    } catch (error) {
      console.error('[Socket] ❌ Error syncing video state:', error);
      return false;
    }
  }

  /**
   * Format time in seconds to "M:SS" format
   */
  private formatTimeForSync(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  /**
   * Change video for all users in the room
   * @param {string} chatId - Chat ID
   * @param {string} videoId - YouTube video ID
   * @param {string} userId - User ID who changed the video
   */
  changeVideo(chatId: string, videoId: string, userId?: string) {
    if (!this.socket || !this.isConnected) {
      console.error('[Socket] ❌ Cannot change video: not connected');
      return false;
    }

    const payload = {
      chat_id: String(chatId),
      action: 'change_video',
      video_id: videoId,
      user_id: userId,
    };

    console.log('[Socket] 📺 Changing video:', payload);
    try {
      this.socket.emit('watchTogetherEvent', payload);
      // Web useSocket may emit 'changeVideo' — emit both for backend compatibility
      this.socket.emit('changeVideo', { chat_id: String(chatId), video_id: videoId, user_id: userId });
      return true;
    } catch (error) {
      console.error('[Socket] ❌ Error changing video:', error);
      return false;
    }
  }

  /**
   * Send a chat message in watch together room
   * @param {string} chatId - Chat ID
   * @param {string} message - Message text
   * @param {string} userId - User ID
   * @param {string} userName - User name
   * @param {string} userImage - User image URL
   */
  sendWatchMessage(chatId: string, message: string, userId?: string, userName?: string, userImage?: string) {
    if (!this.socket || !this.isConnected) {
      console.error('[Socket] ❌ Cannot send watch message: not connected');
      return false;
    }

    const payload: any = {
      chat_id: String(chatId),
      action: 'message',
      message: message,
      timestamp: new Date().toISOString(),
    };

    if (userId) payload.user_id = String(userId);
    if (userName) payload.user_name = userName;
    if (userImage) payload.user_image = userImage;

    console.log('[Socket] 📺 Sending watch message:', payload);
    try {
      this.socket.emit('watchTogetherEvent', payload);
      // Web useSocket may emit 'watchMessage' — emit both for backend compatibility
      this.socket.emit('watchMessage', {
        chat_id: String(chatId),
        message,
        user_id: userId,
        user_name: userName,
        user_image: userImage,
        timestamp: payload.timestamp,
      });
      return true;
    } catch (error) {
      console.error('[Socket] ❌ Error sending watch message:', error);
      return false;
    }
  }

  /**
   * Send watch together event (time sync) - Legacy method for backwards compatibility
   * Backend expects: { chat_id, tm } where tm is time in format "M:SS" or "MM:SS"
   * @param {string} chatId - Chat ID
   * @param {string} time - Time in format "M:SS" or "MM:SS" (e.g., "1:28", "2:45")
   */
  sendWatchTogetherEvent(chatId: string, time: string) {
    if (!this.socket || !this.isConnected) {
      console.error('[Socket] ❌ Cannot send watch together event: not connected');
      return false;
    }

    const payload = {
      chat_id: Number(chatId),
      tm: String(time),
    };

    console.log('[Socket] 📺 Sending watch together event:', payload);
    try {
      this.socket.emit('watchTogetherEvent', payload);
      return true;
    } catch (error) {
      console.error('[Socket] ❌ Error sending watch together event:', error);
      return false;
    }
  }

  /**
   * Listen for watch together events from a specific chat
   * Backend emits to: wt-{chat_id} event
   * Handles: sync, change_video, message, user_joined, user_left actions
   * @param {string} chatId - Chat ID to listen for
   * @param {Function} callback - Callback function with event data
   * @returns {Function} cleanup function
   */
  onWatchTogetherEvent(chatId: string, callback: (data: any) => void) {
    if (!this.socket) {
      console.error('[Socket] ❌ Socket not initialized');
      return () => { };
    }

    const eventName = `wt-${chatId}`;
    const wrappedCallback = (data: any) => {
      console.log('[Socket] 📺 Watch together event received for chat:', chatId, data);
      callback(data);
    };

    // Backend emits to: wt-{chat_id} event
    this.socket.on(eventName, wrappedCallback);

    // Return cleanup function
    return () => {
      if (this.socket) {
        this.socket.off(eventName, wrappedCallback);
      }
    };
  }

  /**
   * Listen for global watchTogetherEvent events
   * @param {Function} callback - Callback function with event data
   * @returns {Function} cleanup function
   */
  onGlobalWatchTogetherEvent(callback: (data: any) => void) {
    if (!this.socket) {
      console.error('[Socket] ❌ Socket not initialized');
      return () => { };
    }

    const wrappedCallback = (data: any) => {
      console.log('[Socket] 📺 Global watch together event received:', data);
      callback(data);
    };

    this.socket.on('watchTogetherEvent', wrappedCallback);

    return () => {
      if (this.socket) {
        this.socket.off('watchTogetherEvent', wrappedCallback);
      }
    };
  }

  /**
   * Send a call invitation to another user
   * @param {object} payload - Call invitation data
   * @param {string} payload.callId - Unique call identifier
   * @param {string} payload.callType - 'video' or 'audio'
   * @param {string} payload.recipientUserId - User ID of the recipient
   * @param {string} payload.callerUserId - User ID of the caller
   * @param {string} payload.callerName - Name of the caller
   * @param {string} payload.callerImage - Profile image URL of the caller
   * @param {string} payload.chatId - Chat ID
   * @param {string} payload.channelName - Agora channel name
   * @returns {boolean} Success status
   */
  sendCallInvitation(payload: {
    callId: string;
    callType: 'video' | 'audio';
    recipientUserId: string;
    callerUserId: string;
    callerName: string;
    callerImage?: string;
    chatId: string;
    channelName: string;
  }) {
    if (!this.socket || !this.isConnected) {
      console.error('[Socket] ❌ Cannot send call invitation: not connected');
      return false;
    }

    console.log('[Socket] 📞 Sending call invitation:', payload);
    try {
      this.socket.emit('callInvitation', payload);
      console.log('[Socket] ✅ Call invitation sent');
      return true;
    } catch (error) {
      console.error('[Socket] ❌ Error sending call invitation:', error);
      return false;
    }
  }

  /**
   * Listen for incoming call invitations
   * @param {string} userId - Current user ID to listen for calls
   * @param {Function} callback - Callback function with call invitation data
   * @returns {Function} cleanup function
   */
  onCallInvitation(userId: string, callback: (data: any) => void) {
    if (!this.socket) {
      console.error('[Socket] ❌ Socket not initialized');
      return () => { };
    }

    const eventName = `callInvitation-${userId}`;
    const wrappedCallback = (data: any) => {
      console.log('[Socket] 📞 Call invitation received for user:', userId, data);
      callback(data);
    };

    this.socket.on(eventName, wrappedCallback);

    // Return cleanup function
    return () => {
      if (this.socket) {
        this.socket.off(eventName, wrappedCallback);
      }
    };
  }

  /**
   * Send call response (accept or reject)
   * @param {object} payload - Call response data
   * @param {string} payload.callId - Call identifier
   * @param {string} payload.response - 'accepted' or 'rejected'
   * @param {string} payload.userId - User ID responding to the call
   * @param {string} payload.callerUserId - Original caller's user ID
   * @returns {boolean} Success status
   */
  sendCallResponse(payload: {
    callId: string;
    response: 'accepted' | 'rejected';
    userId: string;
    callerUserId: string;
  }) {
    if (!this.socket || !this.isConnected) {
      console.error('[Socket] ❌ Cannot send call response: not connected');
      return false;
    }

    console.log('[Socket] 📞 Sending call response:', payload);
    try {
      this.socket.emit('callResponse', payload);
      console.log('[Socket] ✅ Call response sent');
      return true;
    } catch (error) {
      console.error('[Socket] ❌ Error sending call response:', error);
      return false;
    }
  }

  /**
   * Listen for call responses (when someone accepts/rejects your call)
   * @param {string} userId - Current user ID (caller)
   * @param {Function} callback - Callback function with response data
   * @returns {Function} cleanup function
   */
  onCallResponse(userId: string, callback: (data: any) => void) {
    if (!this.socket) {
      console.error('[Socket] ❌ Socket not initialized');
      return () => { };
    }

    const eventName = `callResponse-${userId}`;
    const wrappedCallback = (data: any) => {
      console.log('[Socket] 📞 Call response received for user:', userId, data);
      callback(data);
    };

    this.socket.on(eventName, wrappedCallback);

    // Return cleanup function
    return () => {
      if (this.socket) {
        this.socket.off(eventName, wrappedCallback);
      }
    };
  }

  /**
   * Send call ended event
   * @param {object} payload - Call end data
   * @param {string} payload.callId - Call identifier
   * @param {string} payload.userId - User ID who ended the call
   * @param {string} payload.otherUserId - Other participant's user ID
   * @returns {boolean} Success status
   */
  sendCallEnded(payload: {
    callId: string;
    userId: string;
    otherUserId: string;
  }) {
    if (!this.socket || !this.isConnected) {
      console.error('[Socket] ❌ Cannot send call ended: not connected');
      return false;
    }

    console.log('[Socket] 📞 Sending call ended:', payload);
    try {
      this.socket.emit('callEnded', payload);
      console.log('[Socket] ✅ Call ended event sent');
      return true;
    } catch (error) {
      console.error('[Socket] ❌ Error sending call ended:', error);
      return false;
    }
  }

  /**
   * Listen for call ended events
   * @param {string} userId - Current user ID
   * @param {Function} callback - Callback function with call end data
   * @returns {Function} cleanup function
   */
  onCallEnded(userId: string, callback: (data: any) => void) {
    if (!this.socket) {
      console.error('[Socket] ❌ Socket not initialized');
      return () => { };
    }

    const eventName = `callEnded-${userId}`;
    const wrappedCallback = (data: any) => {
      console.log('[Socket] 📞 Call ended received for user:', userId, data);
      callback(data);
    };

    this.socket.on(eventName, wrappedCallback);

    // Return cleanup function
    return () => {
      if (this.socket) {
        this.socket.off(eventName, wrappedCallback);
      }
    };
  }

}

// Export singleton instance
export default new ChatSocket();
