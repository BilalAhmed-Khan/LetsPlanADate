import { useCallback } from 'react';
import callRingtoneManager from '../Services/callRingtoneManager';

type UseCallRingtoneReturn = {
  startRinging: () => void;
  stopRinging: () => void;
  isRinging: () => boolean;
};

/**
 * Hook to manage call ringtone playback
 * Plays a looping ringtone sound when a call invite is received
 * Uses a shared singleton manager so ringtone can be stopped from anywhere
 */
const useCallRingtone = (): UseCallRingtoneReturn => {
  /**
   * Start playing the ringtone in a loop
   */
  const startRinging = useCallback(() => {
    callRingtoneManager.startRinging();
  }, []);

  /**
   * Stop playing the ringtone
   */
  const stopRinging = useCallback(() => {
    callRingtoneManager.stopRinging();
  }, []);

  /**
   * Check if ringtone is currently playing
   */
  const isRinging = useCallback(() => {
    return callRingtoneManager.getIsRinging();
  }, []);

  return {
    startRinging,
    stopRinging,
    isRinging,
  };
};

export default useCallRingtone;
