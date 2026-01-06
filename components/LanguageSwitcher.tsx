'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { FaLanguage } from 'react-icons/fa';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    const newLanguage = language === 'en' ? 'am' : 'en';
    setLanguage(newLanguage);
    
    // Save to localStorage for persistence
    if (typeof window !== 'undefined') {
      localStorage.setItem('preferred-language', newLanguage);
    }
  };

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center space-x-2 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
      aria-label={`Switch to ${language === 'en' ? 'Amharic' : 'English'}`}
      title={`Switch to ${language === 'en' ? 'Amharic' : 'English'}`}
    >
      <FaLanguage className="text-gray-600" />
      <span className="font-medium text-gray-700">
        {language === 'en' ? 'አማ' : 'EN'}
      </span>
    </button>
  );
}