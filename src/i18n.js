import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

// Translation assets
const resources = {
  en: {
    translation: {
      "home": "Home",
      "services": "Services",
      "howItWorks": "How It Works",
      "whyChooseUs": "Why Choose Us",
      "contact": "Contact",
      "login": "Login",
      "bookNow": "Book Now",
      "heroTitle": "PROFESSIONAL SECURITY ON DEMAND",
      "heroDesc": "Trusted Security Services, Anytime, Anywhere. Book verified security professionals instantly.",
      "exploreServices": "Explore Services"
    }
  },
  hi: {
    translation: {
      "home": "होम",
      "services": "सेवाएं",
      "howItWorks": "यह कैसे काम करता है",
      "whyChooseUs": "हमें क्यों चुनें",
      "contact": "संपर्क करें",
      "login": "लॉगिन",
      "bookNow": "अभी बुक करें",
      "heroTitle": "पेशेवर सुरक्षा मांग पर उपलब्ध",
      "heroDesc": "विश्वसनीय सुरक्षा सेवाएं, कभी भी, कहीं भी। सत्यापित सुरक्षा पेशेवरों को तुरंत बुक करें।",
      "exploreServices": "सेवाओं का पता लगाएं"
    }
  }
}

// Check local storage for language preference or fallback to 'en'
const savedLanguage = localStorage.getItem('guardx-lang') || 'en'

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: savedLanguage,
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
