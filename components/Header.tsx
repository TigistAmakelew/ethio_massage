'use client';

import { useState } from 'react';
import { FaBars, FaTimes, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';
import { BUSINESS_INFO } from '@/lib/constants';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage();

  const navigation = [
    { key: 'nav.home', href: '#' },
    { key: 'nav.services', href: '#services' },
    { key: 'nav.about', href: '#about' },
    { key: 'nav.booking', href: '#booking' },
    { key: 'nav.contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container-custom">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">EM</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Ethio<span className="text-primary-600">Massage</span>
              </h1>
              <p className="text-sm text-gray-600">{t('footer.tagline')}</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
              >
                {t(item.key)}
              </a>
            ))}
            
            <div className="flex items-center space-x-4">
              {/* Language Switcher */}
              <LanguageSwitcher />
              
              <a
                href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`}
                className="flex items-center space-x-2 text-gray-700 hover:text-primary-600"
              >
                <FaPhoneAlt size={18} />
                <span>{BUSINESS_INFO.phone}</span>
              </a>
              
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center space-x-2"
              >
                <FaWhatsapp size={18} />
                <span>{t('nav.bookNow')}</span>
              </a>
            </div>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  className="text-gray-700 hover:text-primary-600 py-2 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t(item.key)}
                </a>
              ))}
              
              <div className="pt-4 border-t">
                {/* Language Switcher for Mobile */}
                <div className="mb-4">
                  <LanguageSwitcher />
                </div>
                
                <div className="flex flex-col space-y-3">
                  <a
                    href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`}
                    className="flex items-center space-x-2 text-gray-700"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <FaPhoneAlt size={18} />
                    <span>{BUSINESS_INFO.phone}</span>
                  </a>
                  
                  <a
                    href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary flex items-center justify-center space-x-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <FaWhatsapp size={18} />
                    <span>{t('nav.bookNow')}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}