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
  /** True when caller info is still being fetched/resolved */
  isLoading?: boolean;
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
    updateAgoraIncomingCallInfo: (state, action: { payload: { callerName?: string; callerImage?: string | null; isLoading?: boolean } }) => {
      if (state.incomingCall) {
        if (action.payload.callerName !== undefined) {
          state.incomingCall.callerName = action.payload.callerName;
        }
        if (action.payload.callerImage !== undefined) {
          state.incomingCall.callerImage = action.payload.callerImage;
        }
        if (action.payload.isLoading !== undefined) {
          state.incomingCall.isLoading = action.payload.isLoading;
        }
      }
    },
    clearAgoraIncomingCall: (state) => {
      state.incomingCall = null;
    },
  },
});

export const { setAgoraIncomingCall, updateAgoraIncomingCallInfo, clearAgoraIncomingCall } = agoraCallSlice.actions;
export default agoraCallSlice.reducer;

export const selectAgoraIncomingCall = (state: RootState) => state.agoraCall?.incomingCall ?? null;
