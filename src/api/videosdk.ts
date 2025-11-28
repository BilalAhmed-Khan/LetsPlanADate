/**
 * VideoSDK API Helper
 * Following the official VideoSDK ILS Quick Start Guide
 * https://docs.videosdk.live/react-native/guide/video-and-audio-calling-api-sdk/quick-start-ILS
 */

import {authToken, API_BASE_URL} from '../config/videoSDK.config';

// Export the token directly - NO API CALLS
export const getToken = () => {
  return authToken;
};

// Create a new meeting - EXACTLY as per documentation
export const createMeeting = async ({token}: {token: string}) => {
  const res = await fetch(`${API_BASE_URL}/v2/rooms`, {
    method: 'POST',
    headers: {
      authorization: `${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({}),
  });
  const {roomId} = await res.json();
  return roomId;
};

// Validate meeting
export const validateMeeting = async ({
  meetingId,
  token,
}: {
  meetingId: string;
  token: string;
}) => {
  const res = await fetch(`${API_BASE_URL}/v2/rooms/validate/${meetingId}`, {
    method: 'GET',
    headers: {
      authorization: `${token}`,
      'Content-Type': 'application/json',
    },
  });
  const {roomId} = await res.json();
  return roomId === meetingId;
};
