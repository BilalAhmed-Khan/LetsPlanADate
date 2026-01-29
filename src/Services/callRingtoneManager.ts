import { Platform, NativeModules, Vibration } from 'react-native';

const { RingtoneModule } = NativeModules;

/** Vibration pattern for incoming call when RingtoneModule is not available (repeat every 2s) */
const RING_VIBRATION_PATTERN = [0, 400, 200, 400];
let vibrationInterval: ReturnType<typeof setInterval> | null = null;

class CallRingtoneManager {
  private isRinging: boolean = false;

  /**
   * Start playing the ringtone in a loop (native ringtone or vibration fallback)
   */
  startRinging(): void {
    if (this.isRinging) {
      return;
    }

    try {
      if (RingtoneModule) {
        if (Platform.OS === 'android') {
          RingtoneModule.startRinging()
            .then(() => {
              this.isRinging = true;
              console.log('[CallRingtoneManager] ✅ Ringtone started (device default)');
            })
            .catch((error: any) => {
              console.warn('[CallRingtoneManager] Native ringtone failed, using vibration:', error);
              this.startVibrationFallback();
            });
        } else {
          RingtoneModule.startRinging()
            .then(() => {
              this.isRinging = true;
              console.log('[CallRingtoneManager] ✅ Ringtone started (iOS)');
            })
            .catch((error: any) => {
              console.warn('[CallRingtoneManager] Native ringtone failed, using vibration:', error);
              this.startVibrationFallback();
            });
        }
      } else {
        console.warn('[CallRingtoneManager] RingtoneModule not available, using vibration');
        this.startVibrationFallback();
      }
    } catch (error) {
      console.warn('[CallRingtoneManager] Ringtone init error, using vibration:', error);
      this.startVibrationFallback();
    }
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
   * Stop playing the ringtone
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

    try {
      if (RingtoneModule) {
        RingtoneModule.stopRinging()
          .then(() => {
            this.isRinging = false;
            console.log('[CallRingtoneManager] ✅ Ringtone stopped');
          })
          .catch(() => {
            this.isRinging = false;
          });
      } else {
        this.isRinging = false;
      }
    } catch (_) {
      this.isRinging = false;
    }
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
