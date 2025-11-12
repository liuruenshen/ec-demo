import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import translation files
import enUS from './locales/en-US.json';
import zhTW from './locales/zh-TW.json';

// Define translation resources from JSON files
const resources = {
  'en-US': {
    common: enUS,
  },
  'zh-TW': {
    common: zhTW,
  },
};

// Initialize i18n
void i18n.use(initReactI18next).init({
  resources,
  lng: 'zh-TW', // Default language
  fallbackLng: 'en-US',
  interpolation: {
    escapeValue: false, // React already escapes values
  },
  defaultNS: 'common',
  ns: ['common'],
});

export default i18n;
