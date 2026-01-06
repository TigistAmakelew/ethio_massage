'use client';

import React, { createContext, useState, useContext, ReactNode } from 'react';

export type Language = 'en' | 'am';

// Define the structure of our translations
type TranslationKey = 
  // Navigation
  | 'nav.home' | 'nav.services' | 'nav.about' | 'nav.booking' | 'nav.contact' | 'nav.bookNow'
  // Hero Section
  | 'hero.tagline' | 'hero.title' | 'hero.subtitle' | 'hero.ctaBook' | 'hero.ctaWhatsApp' | 'hero.feature1' | 'hero.feature2'
  // Services Section
  | 'services.title' | 'services.subtitle' | 'services.includes' | 'services.paymentTitle' | 'services.paymentDesc'
  // About Section
  | 'about.title' | 'about.description' | 'about.feature1Title' | 'about.feature1Desc' | 'about.feature2Title' | 'about.feature2Desc' | 'about.feature3Title' | 'about.feature3Desc' | 'about.missionTitle' | 'about.missionDesc' | 'about.testimonials'
  // Booking Section
  | 'booking.title' | 'booking.subtitle' | 'booking.callUs' | 'booking.workingHours' | 'booking.therapists' | 'booking.fullName' | 'booking.phone' | 'booking.email' | 'booking.selectService' | 'booking.chooseService' | 'booking.date' | 'booking.time' | 'booking.selectTime' | 'booking.notes' | 'booking.submit' | 'booking.confirmation' | 'booking.directTitle' | 'booking.whatsappDirect' | 'booking.callDirect'
  // Contact Section
  | 'contact.title' | 'contact.subtitle' | 'contact.callTitle' | 'contact.callDesc' | 'contact.whatsappTitle' | 'contact.whatsappDesc' | 'contact.visitTitle' | 'contact.emergencyTitle' | 'contact.emergencyCall' | 'contact.emergencyWhatsApp' | 'contact.infoTitle' | 'contact.phoneSupport' | 'contact.whatsappTips'
  // Footer
  | 'footer.tagline' | 'footer.description' | 'footer.quickLinks' | 'footer.ourServices' | 'footer.contactInfo' | 'footer.copyright' | 'footer.traditional'
  // Common
  | 'common.bookNow' | 'common.learnMore' | 'common.readMore' | 'common.close' | 'common.loading' | 'common.success' | 'common.error' | 'common.tryAgain';

type Translations = {
  [key in Language]: {
    [K in TranslationKey]: string;
  };
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

const translations: Translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.about': 'About',
    'nav.booking': 'Booking',
    'nav.contact': 'Contact',
    'nav.bookNow': 'Book Now',
    
    // Hero Section
    'hero.tagline': '#1 Massage Clinic in Addis',
    'hero.title': 'Experience Traditional Ethiopian Healing',
    'hero.subtitle': 'Professional massage therapy in Addis Ababa combining ancient techniques with modern comfort',
    'hero.ctaBook': 'Book Your Session',
    'hero.ctaWhatsApp': 'WhatsApp Booking',
    'hero.feature1': 'Same-day appointments',
    'hero.feature2': 'Licensed therapists',
    
    // Services Section
    'services.title': 'Our Healing Services',
    'services.subtitle': 'Experience authentic Ethiopian massage therapy with traditional techniques and modern comfort',
    'services.includes': 'Includes:',
    'services.paymentTitle': 'Flexible Payment Options',
    'services.paymentDesc': 'We accept all major Ethiopian payment methods for your convenience:',
    
    // About Section
    'about.title': 'About Our Healing Center',
    'about.description': 'Founded in 2015, Ethio Massage Clinic brings together traditional Ethiopian healing wisdom with modern therapeutic techniques. Our licensed therapists have years of experience and are trained in both local and international massage methods.',
    'about.feature1Title': 'Traditional Expertise',
    'about.feature1Desc': 'Using authentic Ethiopian herbs and oils like neem and koseret passed down through generations.',
    'about.feature2Title': 'Natural Ingredients',
    'about.feature2Desc': 'All our oils and herbs are sourced locally from Ethiopian farms, ensuring purity and authenticity.',
    'about.feature3Title': 'Licensed Therapists',
    'about.feature3Desc': 'All therapists certified with 3+ years of experience in both traditional and modern techniques.',
    'about.missionTitle': 'Our Mission',
    'about.missionDesc': 'To provide authentic Ethiopian healing experiences that promote wellness, reduce stress, and honor traditional practices.',
    'about.testimonials': 'What Our Clients Say',
    
    // Booking Section
    'booking.title': 'Book Your Session',
    'booking.subtitle': 'Fill out the form below or contact us directly via WhatsApp',
    'booking.callUs': 'Call Us',
    'booking.workingHours': 'Working Hours',
    'booking.therapists': 'Therapists',
    'booking.fullName': 'Full Name',
    'booking.phone': 'Phone Number',
    'booking.email': 'Email (Optional)',
    'booking.selectService': 'Select Service',
    'booking.chooseService': 'Choose a service',
    'booking.date': 'Preferred Date',
    'booking.time': 'Preferred Time',
    'booking.selectTime': 'Select time',
    'booking.notes': 'Additional Notes',
    'booking.submit': 'Send Booking Request',
    'booking.confirmation': "We'll confirm your booking within 1 hour via WhatsApp or phone call",
    'booking.directTitle': 'Prefer to book directly?',
    'booking.whatsappDirect': 'WhatsApp:',
    'booking.callDirect': 'Call Now',
    
    // Contact Section
    'contact.title': 'Contact Us',
    'contact.subtitle': 'Easy ways to reach us. Call, WhatsApp, or visit our clinic.',
    'contact.callTitle': 'Call Us',
    'contact.callDesc': 'Speak directly with our reception',
    'contact.whatsappTitle': 'WhatsApp',
    'contact.whatsappDesc': 'Fastest way to book appointments',
    'contact.visitTitle': 'Visit Us',
    'contact.emergencyTitle': 'Need Immediate Assistance?',
    'contact.emergencyCall': 'Emergency Call',
    'contact.emergencyWhatsApp': 'Urgent WhatsApp',
    'contact.infoTitle': 'Quick Information',
    'contact.phoneSupport': 'Phone Support',
    'contact.whatsappTips': 'WhatsApp Tips',
    
    // Footer
    'footer.tagline': 'Traditional Healing Center',
    'footer.description': 'Experience authentic Ethiopian massage therapy with traditional techniques and modern comfort in the heart of Addis Ababa.',
    'footer.quickLinks': 'Quick Links',
    'footer.ourServices': 'Our Services',
    'footer.contactInfo': 'Contact Info',
    'footer.copyright': '© {year} EthioMassage Clinic. All rights reserved.',
    'footer.traditional': 'Traditional Ethiopian healing techniques passed down through generations',
    
    // Common
    'common.bookNow': 'Book Now',
    'common.learnMore': 'Learn More',
    'common.readMore': 'Read More',
    'common.close': 'Close',
    'common.loading': 'Loading...',
    'common.success': 'Success!',
    'common.error': 'Error!',
    'common.tryAgain': 'Try Again',
  },
  am: {
    // Navigation
    'nav.home': 'መነሻ',
    'nav.services': 'አገልግሎቶች',
    'nav.about': 'ስለ እኛ',
    'nav.booking': 'ቦታ ማስያዝ',
    'nav.contact': 'አግኙን',
    'nav.bookNow': 'አሁን ይመዝገቡ',
    
    // Hero Section
    'hero.tagline': 'በአዲስ አበባ የ 1 የሆነ ማሳጅ ክሊኒክ',
    'hero.title': 'ባህላዊ የኢትዮጵያ ፈዋሽ ልምድ ያግኙ',
    'hero.subtitle': 'በአዲስ አበባ ፕሮፌሽናል ማሳጅ ቴራፒ የጥንት ቴክኒኮችን ከዘመናዊ አስተማማኝነት ጋር በማጣመር',
    'hero.ctaBook': 'ስምምነትዎን ያስቀምጡ',
    'hero.ctaWhatsApp': 'በ WhatsApp ይመዝገቡ',
    'hero.feature1': 'በቀኑ የሚደረጉ ስምምነቶች',
    'hero.feature2': 'የተመዘገቡ ባለሙያዎች',
    
    // Services Section
    'services.title': 'የፈዋሽ አገልግሎቶቻችን',
    'services.subtitle': 'ባህላዊ ቴክኒኮች እና ዘመናዊ አስተማማኝነት ያለው እውነተኛ የኢትዮጵያ ማሳጅ ቴራፒ ያግኙ',
    'services.includes': 'የሚያካትት:',
    'services.paymentTitle': 'ለውጥ የሚያደርጉ የመክፈያ አማራጮች',
    'services.paymentDesc': 'ለመመቻቸትዎ ሁሉንም ዋና ዋና የኢትዮጵያ የመክፈያ ዘዴዎች እንቀበላለን።',
    
    // About Section
    'about.title': 'ስለ ፈዋሽ ማዕከላችን',
    'about.description': 'በ 2015 የተመሠረተው ኢትዮ ማሳጅ ክሊኒክ ባህላዊ የኢትዮጵያ ፈዋሽ ጥበብን ከዘመናዊ ቴራፔዩቲክ ቴክኒኮች ጋር ያጣመራል። የባለሙያዎቻችን የተመዘገቡ ባለሙያዎች የርዕሰ በዓላት ልምድ አላቸው እና በአካባቢያዊ እና በዓለም አቀፍ የማሳጅ ዘዴዎች ተሰልፈዋል።',
    'about.feature1Title': 'ባህላዊ ብቃት',
    'about.feature1Desc': 'እውነተኛ የኢትዮጵያ ቅጠሎች እና ዘይቶች እንደ ኒም እና ኮሰሬት በልጅ ልጅ የተላለፉ።',
    'about.feature2Title': 'ተፈጥሯዊ ንጥረ ነገሮች',
    'about.feature2Desc': 'ሁሉም ዘይቶቻችን እና ቅጠሎቻችን ከኢትዮጵያ እርሻዎች ተመን ይዘዋል፣ ጥራት እና እውነተኛነት የሚረጋገጥ።',
    'about.feature3Title': 'የተመዘገቡ ባለሙያዎች',
    'about.feature3Desc': 'ሁሉም ባለሙያዎች 3+ ዓመት ልምድ ያላቸው በባህላዊ እና ዘመናዊ ቴክኒኮች የተመዘገቡ ናቸው።',
    'about.missionTitle': 'ተልዥኮችን',
    'about.missionDesc': 'ደህንነትን የሚያረጋግጡ፣ ጭንቀትን የሚቀንሱ እና ባህላዊ ልምምዶችን የሚከብሩ እውነተኛ የኢትዮጵያ ፈዋሽ ልምዶችን ለመስጠት።',
    'about.testimonials': 'ደንበኞቻችን የሚሉት',
    
    // Booking Section
    'booking.title': 'ስምምነትዎን ያስቀምጡ',
    'booking.subtitle': 'የታችኛውን ቅጽ ይሙሉ ወይም በWhatsApp በቀጥታ ያግኙን',
    'booking.callUs': 'ይደውሉልን',
    'booking.workingHours': 'ሰራተኛ ሰዓት',
    'booking.therapists': 'ባለሙያዎች',
    'booking.fullName': 'ሙሉ ስም',
    'booking.phone': 'ስልክ ቁጥር',
    'booking.email': 'ኢሜይል (አማራጭ)',
    'booking.selectService': 'አገልግሎት ይምረጡ',
    'booking.chooseService': 'አገልግሎት ይምረጡ',
    'booking.date': 'የሚፈልጉት ቀን',
    'booking.time': 'የሚፈልጉት ሰዓት',
    'booking.selectTime': 'ሰዓት ይምረጡ',
    'booking.notes': 'ተጨማሪ ማስታወሻዎች',
    'booking.submit': 'የቦታ ማስያዝ ጥያቄ ይላኩ',
    'booking.confirmation': 'ቦታዎን በ 1 ሰዓት ውስጥ በWhatsApp ወይም በስልክ ጥሪ እናረጋግጣለን',
    'booking.directTitle': 'በቀጥታ መመዝገብ ይፈልጋሉ?',
    'booking.whatsappDirect': 'WhatsApp:',
    'booking.callDirect': 'አሁን ይደውሉ',
    
    // Contact Section
    'contact.title': 'አግኙን',
    'contact.subtitle': 'ለመገናኘት ቀላል መንገዶች። ይደውሉልን፣ WhatsApp ይጠቀሙ፣ ወይም ክሊኒካችንን ይጎብኙ።',
    'contact.callTitle': 'ይደውሉልን',
    'contact.callDesc': 'በቀጥታ ከረስብሽን ተነጋገሩ',
    'contact.whatsappTitle': 'WhatsApp',
    'contact.whatsappDesc': 'ስምምነቶችን ለመያዝ ፈጣን መንገድ',
    'contact.visitTitle': 'ይጎብኙን',
    'contact.emergencyTitle': 'ወዲያውኑ እርዳታ ይፈልጋሉ?',
    'contact.emergencyCall': 'ድንገተኛ ጥሪ',
    'contact.emergencyWhatsApp': 'አስቸኳይ WhatsApp',
    'contact.infoTitle': 'ፈጣን መረጃ',
    'contact.phoneSupport': 'የስልክ ድጋፍ',
    'contact.whatsappTips': 'የ WhatsApp ምክሮች',
    
    // Footer
    'footer.tagline': 'ባህላዊ ፈዋሽ ማዕከል',
    'footer.description': 'በአዲስ አበባ ልብ ውስጥ ባህላዊ ቴክኒኮች እና ዘመናዊ አስተማማኝነት ያለው እውነተኛ የኢትዮጵያ ማሳጅ ቴራፒ ያግኙ።',
    'footer.quickLinks': 'ፈጣን አገናኞች',
    'footer.ourServices': 'አገልግሎቶቻችን',
    'footer.contactInfo': 'የግንኙነት መረጃ',
    'footer.copyright': '© {year} ኢትዮ ማሳጅ ክሊኒክ. ሁሉም መብቶች የተጠበቁ ናቸው።',
    'footer.traditional': 'ባህላዊ የኢትዮጵያ ፈዋሽ ቴክኒኮች በልጅ ልጅ የተላለፉ',
    
    // Common
    'common.bookNow': 'አሁን ይመዝገቡ',
    'common.learnMore': 'ተጨማሪ ይወቁ',
    'common.readMore': 'ተጨማሪ አንብብ',
    'common.close': 'ዝጋ',
    'common.loading': 'በመጫን ላይ...',
    'common.success': 'አልቋል!',
    'common.error': 'ስህተት!',
    'common.tryAgain': 'እንደገና ይሞክሩ',
  }
} as const;

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: TranslationKey): string => {
    const translation = translations[language][key];
    
    // Replace dynamic values like {year}
    if (typeof translation === 'string') {
      const currentYear = new Date().getFullYear();
      return translation.replace('{year}', currentYear.toString());
    }
    
    return translation;
  };

  // Load saved language preference
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedLanguage = localStorage.getItem('preferred-language') as Language;
      if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'am')) {
        setLanguage(savedLanguage);
      }
    }
  }, []);

  // Save language preference when it changes
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('preferred-language', language);
    }
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};