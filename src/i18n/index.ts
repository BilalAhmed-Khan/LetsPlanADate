import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { languageDetector } from './languageDetector';

import enAuth from '../locales/en/auth.json';
import enCommon from '../locales/en/common.json';
import enProfile from '../locales/en/profile.json';
import esAuth from '../locales/es/auth.json';
import esCommon from '../locales/es/common.json';
import esProfile from '../locales/es/profile.json';
import arAuth from '../locales/ar/auth.json';
import arCommon from '../locales/ar/common.json';
import arProfile from '../locales/ar/profile.json';
import trAuth from '../locales/tr/auth.json';
import trCommon from '../locales/tr/common.json';
import trProfile from '../locales/tr/profile.json';
import enOnboarding from '../locales/en/onboarding.json';
import esOnboarding from '../locales/es/onboarding.json';
import arOnboarding from '../locales/ar/onboarding.json';
import trOnboarding from '../locales/tr/onboarding.json';

const resources = {
  en: { auth: enAuth, common: enCommon, profile: enProfile, onboarding: enOnboarding },
  es: { auth: esAuth, common: esCommon, profile: esProfile, onboarding: esOnboarding },
  ar: { auth: arAuth, common: arCommon, profile: arProfile, onboarding: arOnboarding },
  tr: { auth: trAuth, common: trCommon, profile: trProfile, onboarding: trOnboarding },
};

i18n
  .use(languageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    defaultNS: 'common',
    ns: ['auth', 'common', 'profile', 'onboarding'],
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
  });

export default i18n;
