import i18n from './index';
import { languageDetector } from './languageDetector';

/**
 * Change app UI language (translated text only; RTL is not applied).
 */
export async function changeAppLanguage(lng: string): Promise<void> {
  await i18n.changeLanguage(lng);
  if (languageDetector.cacheUserLanguage) {
    await languageDetector.cacheUserLanguage(lng);
  }
}
