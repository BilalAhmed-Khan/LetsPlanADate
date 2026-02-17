import { I18nManager } from 'react-native';
import RNRestart from 'react-native-restart';

/**
 * Ensures the app always uses LTR layout (no RTL). If the app was previously
 * in RTL (e.g. from an old Arabic RTL build), we persist LTR and restart once
 * so the layout is correct. Call this once at app startup.
 */
export function ensureLTRLayout(): void {
  if (I18nManager.isRTL) {
    I18nManager.forceRTL(false);
    RNRestart.restart();
  }
}
