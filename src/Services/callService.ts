/**
 * Call Service
 * Manages call invitations, responses, and lifecycle events via Agora Signaling
 */
import agoraSignaling from './agoraSignalingService';

// Generate a unique call ID
export const generateCallId = (): string => {
    return `call_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

// Get the Agora channel name for a chat
export const getChannelName = (chatId: string | number): string => {
    // For production, use unique channel per chat
    // For testing with temp token, you might need to use AGORA_TOKEN_CHANNEL
    return `chat_${chatId}`;
};

/**
 * Initiate a call to another user
 */
export const initiateCall = (params: {
    callType: 'video' | 'audio';
    recipientUserId: string;
    callerUserId: string;
    callerName: string;
    callerImage?: string;
    chatId: string;
}): string | null => {
    const callId = generateCallId();
    const channelName = getChannelName(params.chatId);

    void agoraSignaling.connect(params.callerUserId);
    void agoraSignaling.sendCallInvitation(params.recipientUserId, {
        callId,
        callType: params.callType,
        recipientUserId: params.recipientUserId,
        callerUserId: params.callerUserId,
        callerName: params.callerName,
        callerImage: params.callerImage,
        chatId: params.chatId,
        channelName,
    });

    return callId;
};

/**
 * Accept an incoming call
 */
export const acceptCall = (params: {
    callId: string;
    userId: string;
    callerUserId: string;
    callType?: 'video' | 'audio';
}): boolean => {
    void agoraSignaling.connect(params.userId);
    void agoraSignaling.sendCallResponse(params.callerUserId, {
        callId: params.callId,
        response: 'accepted',
        userId: params.userId,
        callerUserId: params.callerUserId,
        callType: params.callType,
    });

    return true;
};

/**
 * Reject an incoming call
 */
export const rejectCall = (params: {
    callId: string;
    userId: string;
    callerUserId: string;
    callType?: 'video' | 'audio';
}): boolean => {
    void agoraSignaling.connect(params.userId);
    void agoraSignaling.sendCallResponse(params.callerUserId, {
        callId: params.callId,
        response: 'rejected',
        userId: params.userId,
        callerUserId: params.callerUserId,
        callType: params.callType,
    });

    return true;
};

/**
 * End an active call
 */
export const endCall = (params: {
    callId: string;
    userId: string;
    otherUserId: string;
}): boolean => {
    void agoraSignaling.connect(params.userId);
    void agoraSignaling.sendCallEnded(params.otherUserId, {
        callId: params.callId,
        userId: params.userId,
        otherUserId: params.otherUserId,
    });

    return true;
};

/**
 * Listen for incoming call invitations
 */
export const onCallInvitation = (
    userId: string,
    callback: (data: any) => void
): (() => void) => {
    void agoraSignaling.connect(userId);
    return agoraSignaling.onCallInvitation(callback);
};

/**
 * Listen for call responses (accept/reject)
 */
export const onCallResponse = (
    userId: string,
    callback: (data: any) => void
): (() => void) => {
    void agoraSignaling.connect(userId);
    return agoraSignaling.onCallResponse(callback);
};

/**
 * Listen for call ended events
 */
export const onCallEnded = (
    userId: string,
    callback: (data: any) => void
): (() => void) => {
    void agoraSignaling.connect(userId);
    return agoraSignaling.onCallEnded(callback);
};
