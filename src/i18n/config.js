import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      'app.title': 'Education Gap Analyzer',
      'nav.dashboard': 'Dashboard',
      'nav.upload': 'Upload Scores',
      'nav.analysis': 'Gap Analysis',
      'nav.practice': 'Practice',
      'nav.schedule': 'Study Schedule',
      'nav.parent': 'Parent Dashboard',
      'button.upload': 'Upload',
      'button.analyze': 'Analyze',
      'button.download': 'Download',
      'button.save': 'Save',
      'button.cancel': 'Cancel',
      'label.subject': 'Subject',
      'label.topic': 'Topic',
      'label.score': 'Score',
      'message.success': 'Operation successful',
      'message.error': 'An error occurred',
      'message.loading': 'Loading...',
      'stats.weak': 'Weak Areas',
      'stats.average': 'Average Areas',
      'stats.strong': 'Strong Areas'
    }
  },
  hi: {
    translation: {
      'app.title': 'शिक्षा अंतराल विश्लेषक',
      'nav.dashboard': 'डैशबोर्ड',
      'nav.upload': 'स्कोर अपलोड करें',
      'nav.analysis': 'अंतराल विश्लेषण',
      'nav.practice': 'अभ्यास',
      'nav.schedule': 'अध्ययन अनुसूची',
      'nav.parent': 'अभिभावक डैशबोर्ड',
      'button.upload': 'अपलोड करें',
      'button.analyze': 'विश्लेषण करें',
      'button.download': 'डाउनलोड करें',
      'button.save': 'सहेजें',
      'button.cancel': 'रद्द करें',
      'label.subject': 'विषय',
      'label.topic': 'विषय',
      'label.score': 'स्कोर',
      'message.success': 'ऑपरेशन सफल',
      'message.error': 'एक त्रुटि हुई',
      'message.loading': 'लोड हो रहा है...',
      'stats.weak': 'कमजोर क्षेत्र',
      'stats.average': 'औसत क्षेत्र',
      'stats.strong': 'मजबूत क्षेत्र'
    }
  },
  ta: {
    translation: {
      'app.title': 'கல்வி இடைவெளி பகுப்பாய்வாளர்',
      'nav.dashboard': 'டாஷ்போர்டு',
      'nav.upload': 'மதிப்பெண் பதிவேற்றுக',
      'nav.analysis': 'இடைவெளி பகுப்பாய்வு',
      'nav.practice': 'பயிற்சி',
      'nav.schedule': 'ஆய்வு அட்டவணை',
      'nav.parent': 'பெற்றோர் டாஷ்போர்டு',
      'button.upload': 'பதிவேற்றுக',
      'button.analyze': 'பகுப்பாய்வு',
      'button.download': 'பதிவிறக்க',
      'button.save': 'சேமிக்கவும்',
      'button.cancel': 'ரத்து செய்யவும்',
      'label.subject': 'பாடம்',
      'label.topic': 'தலைப்பு',
      'label.score': 'மதிப்பெண்',
      'message.success': 'செயல்பாடு வெற்றிகரமாக',
      'message.error': 'ஒரு பிழை ஏற்பட்டது',
      'message.loading': 'ஏற்றுக நடந்து கொண்டிருக்கிறது...',
      'stats.weak': 'பலவீனமான பகுதிகள்',
      'stats.average': 'சராசரி பகுதிகள்',
      'stats.strong': 'வலுவான பகுதிகள்'
    }
  },
  te: {
    translation: {
      'app.title': 'విద్య అంతర విశ్లేషణ',
      'nav.dashboard': 'డ్యాష్‌బోర్డ్',
      'nav.upload': 'స్కోర్‌లను అప్‌లోడ్ చేయండి',
      'nav.analysis': 'ఎడ్జ విశ్లేషణ',
      'nav.practice': 'ప్రాక్టీస్',
      'nav.schedule': 'అధ్యయన సమయसూచిక',
      'nav.parent': 'పెద్దల డ్యాష్‌బోర్డ్',
      'button.upload': 'అప్‌లోడ్ చేయండి',
      'button.analyze': 'విశ్లేషణ చేయండి',
      'button.download': 'డౌన్‌లోడ్ చేయండి',
      'button.save': 'సేవ్ చేయండి',
      'button.cancel': 'రద్దు చేయండి',
      'label.subject': 'విషయం',
      'label.topic': 'విషయం',
      'label.score': 'స్కోర్',
      'message.success': 'ఆపరేషన్ విజయవంతమైనది',
      'message.error': 'ఒక లోపం సంభవించింది',
      'message.loading': 'లోడ్ చేస్తోంది...',
      'stats.weak': 'బలహీన ప్రాంతాలు',
      'stats.average': 'సగటు ప్రాంతాలు',
      'stats.strong': 'బలమైన ప్రాంతాలు'
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
