import i18n from './index';
import { languageDetector } from './languageDetector';
import { I18nManager } from 'react-native';

/**
 * Change app UI language.
 *
 * IMPORTANT: We always keep layout Left‑To‑Right, even for Arabic.
 * Some environments flip `I18nManager` to RTL for Arabic; we explicitly
 * turn RTL off here (layout may fully apply after a reload).
 */
export async function changeAppLanguage(lng: string): Promise<void> {
  // Always lock layout to LTR at language-switch time.
  try {
    // Block RTL support going forward
    // Newer RN: allowRTL is a function; older RN: boolean property.
    // @ts-expect-error runtime type can differ
    if (typeof I18nManager.allowRTL === 'function') {
      // @ts-expect-error see above
      I18nManager.allowRTL(false);
    } else {
      // @ts-expect-error see above
      I18nManager.allowRTL = false;
    }

    if (I18nManager.isRTL) {
      I18nManager.forceRTL(false);
    }
  } catch {
    // If anything fails, we still proceed with language change.
  }

  await i18n.changeLanguage(lng);

  if (languageDetector.cacheUserLanguage) {
    await languageDetector.cacheUserLanguage(lng);
  }
}
