import { I18nManager } from 'react-native';
import RNRestart from 'react-native-restart';
import i18n from './index';
import { languageDetector } from './languageDetector';

const RTL_LANGS = ['ar'];

/**
 * Change app UI language and apply RTL for Arabic.
 * Restarts the app when switching to/from RTL so layout updates correctly.
 */
export async function changeAppLanguage(lng: string): Promise<void> {
  const nextRTL = RTL_LANGS.includes(lng);
  const currentRTL = I18nManager.isRTL;

  await i18n.changeLanguage(lng);
  if (languageDetector.cacheUserLanguage) {
    await languageDetector.cacheUserLanguage(lng);
  }

  if (nextRTL !== currentRTL) {
    I18nManager.forceRTL(nextRTL);
    RNRestart.restart();
  }
}

export function isRTL(): boolean {
  return I18nManager.isRTL;
}
