import AgoraRTM from 'agora-react-native-rtm';
import { AGORA_APP_ID, AGORA_SIGNALING_TOKEN } from '../config/agora';

type CallSignalType = 'callInvitation' | 'callResponse' | 'callEnded';

type CallSignalEnvelope = {
  type: CallSignalType;
  payload: any;
  sentAt: string;
  senderId?: string;
};

type CallSignalListener = (payload: any) => void;

type DebugSignalStatus = 'queued' | 'sent' | 'failed' | 'received';
type DebugSignalDirection = 'outgoing' | 'incoming';

export type DebugSignalEvent = {
  status: DebugSignalStatus;
  direction: DebugSignalDirection;
  signalType: CallSignalType;
  targetUserId?: string;
  senderId?: string;
  payload?: any;
};

const buildUserChannel = (userId: string) => `call-${String(userId)}`;

class AgoraSignalingService {
  private client: any = null;
  private currentUserId: string | null = null;
  private isLoggedIn = false;
  private hasClientListeners = false;
  private channel: any = null;
  private channelName: string | null = null;
  private pendingMessages: Array<{
    targetUserId: string;
    messageText: string;
    signalType: CallSignalType;
  }> = [];
  private connectPromise: Promise<boolean> | null = null;
  private loginPromise: Promise<void> | null = null;

  private listeners: Record<CallSignalType, Set<CallSignalListener>> = {
    callInvitation: new Set(),
    callResponse: new Set(),
    callEnded: new Set(),
  };
  private debugListeners = new Set<(event: DebugSignalEvent) => void>();

  async connect(userId: string): Promise<boolean> {
    const normalizedUserId = String(userId || '').trim();
    if (!normalizedUserId) {
      console.warn('[AgoraSignaling] Missing userId, cannot connect');
      return false;
    }

    if (this.connectPromise) {
      if (this.currentUserId === normalizedUserId) {
        return this.connectPromise;
      }
      await this.connectPromise;
    }

    this.connectPromise = this.connectInternal(normalizedUserId);
    try {
      return await this.connectPromise;
    } finally {
      this.connectPromise = null;
    }
  }

  private async connectInternal(normalizedUserId: string): Promise<boolean> {
    if (this.currentUserId && this.currentUserId !== normalizedUserId) {
      await this.disconnect();
    }

    this.currentUserId = normalizedUserId;

    await this.createClientIfNeeded();
    if (!this.client) {
      console.error('[AgoraSignaling] Failed to create RTM client');
      return false;
    }

    this.registerClientListeners();

    if (!this.isLoggedIn) {
      const token = AGORA_SIGNALING_TOKEN ? AGORA_SIGNALING_TOKEN : undefined;
      if (!this.loginPromise) {
        this.loginPromise = this.tryLogin(normalizedUserId, token);
      }

      try {
        await this.loginPromise;
        this.isLoggedIn = true;
        console.log('[AgoraSignaling] ✅ Logged in as', normalizedUserId);
      } catch (error) {
        if (this.isAlreadyLoggedInError(error)) {
          this.isLoggedIn = true;
          console.log('[AgoraSignaling] ✅ Already logged in as', normalizedUserId);
        } else {
          console.error('[AgoraSignaling] ❌ Login failed:', error);
          return false;
        }
      } finally {
        this.loginPromise = null;
      }
    }

    await this.ensureUserChannel(normalizedUserId);
    await this.flushPendingMessages();
    return true;
  }

  async disconnect(): Promise<void> {
    try {
      if (this.channel?.leave) {
        await this.channel.leave();
      }
    } catch (error) {
      console.warn('[AgoraSignaling] Channel leave error:', error);
    }

    this.channel = null;
    this.channelName = null;

    if (this.client?.logout) {
      try {
        await this.client.logout();
      } catch (error) {
        console.warn('[AgoraSignaling] Logout error:', error);
      }
    }

    if (this.client?.release) {
      try {
        await this.client.release();
      } catch (error) {
        console.warn('[AgoraSignaling] Release error:', error);
      }
    }

    this.client = null;
    this.currentUserId = null;
    this.isLoggedIn = false;
    this.hasClientListeners = false;
    this.pendingMessages = [];
    this.connectPromise = null;
    this.loginPromise = null;
  }

  onCallInvitation(listener: CallSignalListener) {
    return this.addListener('callInvitation', listener);
  }

  onCallResponse(listener: CallSignalListener) {
    return this.addListener('callResponse', listener);
  }

  onCallEnded(listener: CallSignalListener) {
    return this.addListener('callEnded', listener);
  }

  onDebug(listener: (event: DebugSignalEvent) => void) {
    this.debugListeners.add(listener);
    return () => {
      this.debugListeners.delete(listener);
    };
  }

  async sendCallInvitation(targetUserId: string, payload: any) {
    return this.sendMessage(targetUserId, {
      type: 'callInvitation',
      payload,
      sentAt: new Date().toISOString(),
      senderId: this.currentUserId ?? payload?.callerUserId,
    });
  }

  async sendCallResponse(targetUserId: string, payload: any) {
    return this.sendMessage(targetUserId, {
      type: 'callResponse',
      payload,
      sentAt: new Date().toISOString(),
      senderId: this.currentUserId ?? payload?.userId,
    });
  }

  async sendCallEnded(targetUserId: string, payload: any) {
    return this.sendMessage(targetUserId, {
      type: 'callEnded',
      payload,
      sentAt: new Date().toISOString(),
      senderId: this.currentUserId ?? payload?.userId,
    });
  }

  private addListener(type: CallSignalType, listener: CallSignalListener) {
    this.listeners[type].add(listener);
    return () => {
      this.listeners[type].delete(listener);
    };
  }

  private async createClientIfNeeded() {
    if (this.client) return;

    try {
      const AgoraRTMAny = AgoraRTM as any;

      if (AgoraRTMAny?.createInstance) {
        this.client = await AgoraRTMAny.createInstance(AGORA_APP_ID);
        return;
      }

      this.client = new AgoraRTMAny();

      if (this.client?.createClient) {
        await this.client.createClient(AGORA_APP_ID);
      }
    } catch (error) {
      console.error('[AgoraSignaling] Failed to initialize client:', error);
      this.client = null;
    }
  }

  private registerClientListeners() {
    if (!this.client?.on || this.hasClientListeners) return;

    this.hasClientListeners = true;

    this.client.on('MessageReceived', this.handleIncomingMessage);
    this.client.on('MessageFromPeer', this.handleIncomingMessage);
    this.client.on('MessageEvent', this.handleIncomingMessage);
    this.client.on('ConnectionStateChanged', (state: any, reason: any) => {
      console.log('[AgoraSignaling] Connection state:', state, 'reason:', reason);
    });
  }

  private handleIncomingMessage = (event: any, memberId?: string) => {
    const text = this.extractMessageText(event, memberId);
    if (!text) return;

    const envelope = this.parseEnvelope(text);
    if (!envelope) return;

    this.emitDebug({
      status: 'received',
      direction: 'incoming',
      signalType: envelope.type,
      senderId: envelope.senderId,
      payload: envelope.payload,
    });

    const listeners = this.listeners[envelope.type];
    listeners.forEach(listener => listener(envelope.payload));
  };

  private extractMessageText(event: any, memberId?: string): string | null {
    if (typeof event === 'string') return event;

    if (event?.text) return event.text;
    if (event?.message?.text) return event.message.text;
    if (event?.message?.data) return event.message.data;
    if (event?.data) return event.data;

    if (memberId && event?.message) {
      if (typeof event.message === 'string') return event.message;
      if (event.message?.text) return event.message.text;
    }

    return null;
  }

  private parseEnvelope(text: string): CallSignalEnvelope | null {
    try {
      const parsed = JSON.parse(text);
      if (!parsed?.type || !parsed?.payload) return null;
      return parsed as CallSignalEnvelope;
    } catch {
      return null;
    }
  }

  private async tryLogin(userId: string, token?: string) {
    if (!this.client?.login) return;

    const loginPayload = token ? { uid: userId, token } : { uid: userId };

    try {
      await this.client.login(loginPayload);
    } catch (error) {
      if (this.isAlreadyLoggedInError(error)) {
        return;
      }
      if (token && this.client?.login.length >= 2) {
        try {
          await this.client.login(token, userId);
          return;
        } catch (innerError) {
          if (this.isAlreadyLoggedInError(innerError)) {
            return;
          }
          throw innerError;
        }
      }
      throw error;
    }
  }

  private isAlreadyLoggedInError(error: any) {
    const message = String(error?.message || error || '');
    const code = String(error?.errorCode || error?.code || '');
    return message.includes('ALREADY_LOGGED_IN') || code.includes('ALREADY_LOGGED_IN');
  }

  private async ensureUserChannel(userId: string) {
    const desiredChannel = buildUserChannel(userId);
    if (this.channelName === desiredChannel) return;

    if (this.channel?.leave) {
      try {
        await this.channel.leave();
      } catch (error) {
        console.warn('[AgoraSignaling] Failed to leave channel:', error);
      }
    }

    this.channel = null;
    this.channelName = null;

    if (this.client?.subscribe) {
      try {
        await this.client.subscribe(desiredChannel, { withMessage: true });
      } catch (error) {
        await this.client.subscribe(desiredChannel);
      }
      this.channelName = desiredChannel;
      return;
    }

    if (this.client?.createChannel) {
      this.channel = this.client.createChannel(desiredChannel);
      this.channel?.on?.('ChannelMessageReceived', this.handleIncomingMessage);
      await this.channel?.join?.();
      this.channelName = desiredChannel;
    }
  }

  private async sendMessage(targetUserId: string, envelope: CallSignalEnvelope) {
    const target = String(targetUserId || '').trim();
    if (!target) {
      console.warn('[AgoraSignaling] Missing target userId for message');
      return false;
    }

    const messageText = JSON.stringify(envelope);

    if (!this.isLoggedIn) {
      this.pendingMessages.push({ targetUserId: target, messageText, signalType: envelope.type });
      this.emitDebug({
        status: 'queued',
        direction: 'outgoing',
        signalType: envelope.type,
        targetUserId: target,
        payload: envelope.payload,
      });
      return false;
    }

    const sent = await this.sendMessageToUser(target, messageText, envelope.type);
    if (!sent) {
      this.pendingMessages.push({ targetUserId: target, messageText, signalType: envelope.type });
    }
    return sent;
  }

  private async sendMessageToUser(
    targetUserId: string,
    messageText: string,
    signalType: CallSignalType,
  ) {
    if (!this.client) return false;

    if (this.client?.sendMessageToPeer) {
      const messagePayload = { text: messageText };
      try {
        await this.client.sendMessageToPeer(messagePayload, targetUserId);
        this.emitDebug({
          status: 'sent',
          direction: 'outgoing',
          signalType,
          targetUserId,
        });
        return true;
      } catch (error) {
        try {
          await this.client.sendMessageToPeer({ peerId: targetUserId, text: messageText });
          this.emitDebug({
            status: 'sent',
            direction: 'outgoing',
            signalType,
            targetUserId,
          });
          return true;
        } catch {
          console.warn('[AgoraSignaling] sendMessageToPeer failed:', error);
        }
      }
    }

    if (this.client?.publish) {
      const channelName = buildUserChannel(targetUserId);
      try {
        await this.client.publish(channelName, messageText);
        this.emitDebug({
          status: 'sent',
          direction: 'outgoing',
          signalType,
          targetUserId,
        });
        return true;
      } catch (error) {
        try {
          await this.client.publish(channelName, messageText, { customType: 'call' });
          this.emitDebug({
            status: 'sent',
            direction: 'outgoing',
            signalType,
            targetUserId,
          });
          return true;
        } catch {
          console.warn('[AgoraSignaling] publish failed:', error);
        }
      }
    }

    this.emitDebug({
      status: 'failed',
      direction: 'outgoing',
      signalType,
      targetUserId,
    });
    return false;
  }

  private async flushPendingMessages() {
    if (!this.isLoggedIn || this.pendingMessages.length === 0) return;

    const queued = [...this.pendingMessages];
    this.pendingMessages = [];

    for (const item of queued) {
      const sent = await this.sendMessageToUser(
        item.targetUserId,
        item.messageText,
        item.signalType,
      );
      if (!sent) {
        this.pendingMessages.push(item);
      }
    }
  }

  private emitDebug(event: DebugSignalEvent) {
    if (event.status === 'sent') {
      console.log(
        `[AgoraSignaling] ✅ Signal sent (${event.signalType}) → ${event.targetUserId ?? 'n/a'}`,
      );
    } else if (event.status === 'queued') {
      console.log(
        `[AgoraSignaling] ⏳ Signal queued (${event.signalType}) → ${event.targetUserId ?? 'n/a'}`,
      );
    } else if (event.status === 'failed') {
      console.warn(
        `[AgoraSignaling] ❌ Signal failed (${event.signalType}) → ${event.targetUserId ?? 'n/a'}`,
      );
    } else if (event.status === 'received') {
      console.log(
        `[AgoraSignaling] 📥 Signal received (${event.signalType}) ← ${event.senderId ?? 'n/a'}`,
      );
    }

    this.debugListeners.forEach(listener => listener(event));
  }
}

export default new AgoraSignalingService();
