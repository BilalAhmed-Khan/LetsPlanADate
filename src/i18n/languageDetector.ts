import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'app_language';

export const languageDetector = {
  type: 'languageDetector' as const,
  async: true,
  detect: (callback: (lng: string) => void) => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then(lng => {
        if (lng) {
          callback(lng);
        } else {
          callback('en');
        }
      })
      .catch(() => callback('en'));
  },
  init: () => {},
  cacheUserLanguage: async (lng: string) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, lng);
    } catch (e) {
      // ignore
    }
  },
};
