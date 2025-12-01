/**
 * Socket.IO client for real-time chat
 * Simple implementation based on working GoodEye pattern
 */
import io from 'socket.io-client';

const SOCKET_URL = 'https://custom-dev.onlinetestingserver.com:9997/';

class ChatSocket {
  socket: any = null;
  isConnected: boolean = false;
  userId: string | null = null;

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

    try {
      // Create socket connection - use polling first (more reliable for React Native)
      this.socket = io(SOCKET_URL, {
        transports: ['polling', 'websocket'], // Start with polling, upgrade to websocket
        upgrade: true,
        reconnection: true,
        reconnectionAttempts: Infinity,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
        timeout: 20000,
        forceNew: false,
        query: {
          userId: String(userId),
          ...(authToken && { token: authToken })
        },
        path: '/socket.io/',
      });

      // Setup connection event listeners
      this.setupConnectionListeners();

      // Connect the socket
      this.socket.connect();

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
      console.error('[Socket] ❌ Connection error:', error.message);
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
   * Send watch together event (time sync)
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
   * @param {string} chatId - Chat ID to listen for
   * @param {Function} callback - Callback function with payload { chat_id, tm }
   * @returns {Function} cleanup function
   */
  onWatchTogetherEvent(chatId: string, callback: (data: { chat_id: number; tm: string }) => void) {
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
