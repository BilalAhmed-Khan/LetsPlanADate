import { createSlice } from '@reduxjs/toolkit';
import type { RootState } from '../../Store';

export type AgoraIncomingCallPayload = {
  callerId: string;
  callerName: string;
  callType: 'audio' | 'video';
  chatId: string;
  channelId?: string;
  /** 'agora' = Agora RTM (accept/refuse via SDK); 'socket' = socket call_invite (just navigate) */
  source?: 'agora' | 'socket';
  callId?: string;
  callerImage?: string | null;
} | null;

const initialState: { incomingCall: AgoraIncomingCallPayload } = {
  incomingCall: null,
};

const agoraCallSlice = createSlice({
  name: 'agoraCall',
  initialState,
  reducers: {
    setAgoraIncomingCall: (state, action: { payload: AgoraIncomingCallPayload }) => {
      state.incomingCall = action.payload;
    },
    clearAgoraIncomingCall: (state) => {
      state.incomingCall = null;
    },
  },
});

export const { setAgoraIncomingCall, clearAgoraIncomingCall } = agoraCallSlice.actions;
export default agoraCallSlice.reducer;

export const selectAgoraIncomingCall = (state: RootState) => state.agoraCall?.incomingCall ?? null;
