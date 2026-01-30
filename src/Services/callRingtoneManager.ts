import { Vibration } from 'react-native';

/** Vibration pattern for incoming call when RingtoneModule is not available (repeat every 2s) */
const RING_VIBRATION_PATTERN = [0, 400, 200, 400];
let vibrationInterval: ReturnType<typeof setInterval> | null = null;

class CallRingtoneManager {
  private isRinging: boolean = false;

  /**
   * Start vibration for incoming call (sound disabled - vibration only)
   */
  startRinging(): void {
    if (this.isRinging) {
      return;
    }

    // Only use vibration, no sound
    console.log('[CallRingtoneManager] ✅ Starting vibration only (sound disabled)');
    this.startVibrationFallback();
  }

  private startVibrationFallback(): void {
    this.isRinging = true;
    try {
      Vibration.vibrate(RING_VIBRATION_PATTERN);
      vibrationInterval = setInterval(() => {
        if (this.isRinging) {
          Vibration.vibrate(RING_VIBRATION_PATTERN);
        }
      }, 2000);
    } catch (_) {
      this.isRinging = false;
    }
  }

  /**
   * Stop vibration
   */
  stopRinging(): void {
    if (!this.isRinging) {
      return;
    }

    if (vibrationInterval) {
      clearInterval(vibrationInterval);
      vibrationInterval = null;
    }
    try {
      Vibration.cancel();
    } catch (_) {}

    this.isRinging = false;
    console.log('[CallRingtoneManager] ✅ Vibration stopped');
  }

  /**
   * Check if ringtone is currently playing
   */
  getIsRinging(): boolean {
    return this.isRinging;
  }
}

// Export a singleton instance
const callRingtoneManager = new CallRingtoneManager();
export default callRingtoneManager;
