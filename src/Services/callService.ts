/**
 * Call Service
 * Manages call invitations, responses, and lifecycle events via Socket.IO
 */
import chatSocket from './socket';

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

    const success = chatSocket.sendCallInvitation({
        callId,
        callType: params.callType,
        recipientUserId: params.recipientUserId,
        callerUserId: params.callerUserId,
        callerName: params.callerName,
        callerImage: params.callerImage,
        chatId: params.chatId,
        channelName,
    });

    return success ? callId : null;
};

/**
 * Accept an incoming call
 */
export const acceptCall = (params: {
    callId: string;
    userId: string;
    callerUserId: string;
}): boolean => {
    return chatSocket.sendCallResponse({
        callId: params.callId,
        response: 'accepted',
        userId: params.userId,
        callerUserId: params.callerUserId,
    });
};

/**
 * Reject an incoming call
 */
export const rejectCall = (params: {
    callId: string;
    userId: string;
    callerUserId: string;
}): boolean => {
    return chatSocket.sendCallResponse({
        callId: params.callId,
        response: 'rejected',
        userId: params.userId,
        callerUserId: params.callerUserId,
    });
};

/**
 * End an active call
 */
export const endCall = (params: {
    callId: string;
    userId: string;
    otherUserId: string;
}): boolean => {
    return chatSocket.sendCallEnded({
        callId: params.callId,
        userId: params.userId,
        otherUserId: params.otherUserId,
    });
};

/**
 * Listen for incoming call invitations
 */
export const onCallInvitation = (
    userId: string,
    callback: (data: any) => void
): (() => void) => {
    return chatSocket.onCallInvitation(userId, callback);
};

/**
 * Listen for call responses (accept/reject)
 */
export const onCallResponse = (
    userId: string,
    callback: (data: any) => void
): (() => void) => {
    return chatSocket.onCallResponse(userId, callback);
};

/**
 * Listen for call ended events
 */
export const onCallEnded = (
    userId: string,
    callback: (data: any) => void
): (() => void) => {
    return chatSocket.onCallEnded(userId, callback);
};
