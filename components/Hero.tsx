'use client';

import { FaCalendarAlt, FaWhatsapp } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';
import { BUSINESS_INFO } from '@/lib/constants';

export default function Hero() {
  const { t, language } = useLanguage(); // Added language here

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-primary-50 to-accent-50">
      <div className="container-custom section-padding">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div>
              <span className="inline-block px-4 py-2 bg-primary-100 text-primary-600 rounded-full text-sm font-medium mb-4">
                🏆 {t('hero.tagline')}
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                {t('hero.title')}
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                {t('hero.subtitle')}
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-primary-600">500+</div>
                <div className="text-sm text-gray-600">Happy Clients</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-primary-600">6</div>
                <div className="text-sm text-gray-600">Services</div>
              </div>
              <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                <div className="text-2xl font-bold text-primary-600">5★</div>
                <div className="text-sm text-gray-600">Rating</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#booking"
                className="btn-primary flex items-center justify-center space-x-2"
              >
                <FaCalendarAlt size={20} />
                <span>{t('hero.ctaBook')}</span>
              </a>
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex items-center justify-center space-x-2 bg-green-500 hover:bg-green-600"
              >
                <FaWhatsapp size={20} />
                <span>{t('hero.ctaWhatsApp')}</span>
              </a>
            </div>

            {/* Quick Info */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>✓ {t('hero.feature1')}</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>✓ {t('hero.feature2')}</span>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-6xl mb-4">💆‍♀️</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {language === 'en' ? 'Traditional Healing' : 'ባህላዊ ፈዋሽ'}
                  </h3>
                  <p className="text-gray-600">
                    {language === 'en' 
                      ? 'Using authentic Ethiopian herbs and techniques'
                      : 'እውነተኛ የኢትዮጵያ ቅጠሎች እና ቴክኒኮችን በመጠቀም'}
                  </p>
                </div>
              </div>
            </div>
            
            {/* Floating decorative elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent-500 rounded-full opacity-20 -z-10"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary-500 rounded-full opacity-10 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}





// 'use client';

// import { Calendar, MessageCircle } from 'lucide-react';
// import { BUSINESS_INFO } from '@/lib/constants';

// export default function Hero() {
//   return (
//     <section className="relative overflow-hidden bg-gradient-to-r from-primary-50 to-accent-50">
//       <div className="container-custom section-padding">
//         <div className="grid md:grid-cols-2 gap-12 items-center">
//           {/* Left Content */}
//           <div className="space-y-6">
//             <div>
//               <span className="inline-block px-4 py-2 bg-primary-100 text-primary-600 rounded-full text-sm font-medium mb-4">
//                 🏆 #1 Massage Clinic in Addis
//               </span>
//               <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
//                 Experience Traditional Ethiopian Healing
//               </h1>
//               <p className="text-lg text-gray-600 mb-8">
//                 Professional massage therapy in Addis Ababa combining ancient techniques with modern comfort
//               </p>
//             </div>

//             {/* Stats */}
//             <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
//               <div className="text-center p-4 bg-white rounded-lg shadow-sm">
//                 <div className="text-2xl font-bold text-primary-600">500+</div>
//                 <div className="text-sm text-gray-600">Happy Clients</div>
//               </div>
//               <div className="text-center p-4 bg-white rounded-lg shadow-sm">
//                 <div className="text-2xl font-bold text-primary-600">6</div>
//                 <div className="text-sm text-gray-600">Services</div>
//               </div>
//               <div className="text-center p-4 bg-white rounded-lg shadow-sm">
//                 <div className="text-2xl font-bold text-primary-600">5★</div>
//                 <div className="text-sm text-gray-600">Rating</div>
//               </div>
//             </div>

//             {/* CTA Buttons */}
//             <div className="flex flex-col sm:flex-row gap-4">
//               <a
//                 href="#booking"
//                 className="btn-primary flex items-center justify-center space-x-2"
//               >
//                 <Calendar size={20} />
//                 <span>Book Your Session</span>
//               </a>
//               <a
//                 href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="btn-secondary flex items-center justify-center space-x-2 bg-green-500 hover:bg-green-600"
//               >
//                 <MessageCircle size={20} />
//                 <span>WhatsApp Booking</span>
//               </a>
//             </div>

//             {/* Quick Info */}
//             <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
//               <div className="flex items-center space-x-2">
//                 <div className="w-2 h-2 bg-green-500 rounded-full"></div>
//                 <span>✓ Same-day appointments</span>
//               </div>
//               <div className="flex items-center space-x-2">
//                 <div className="w-2 h-2 bg-green-500 rounded-full"></div>
//                 <span>✓ Licensed therapists</span>
//               </div>
//             </div>
//           </div>

//           {/* Right Side */}
//           <div className="relative">
//             <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
//               <div className="aspect-video bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center">
//                 <div className="text-center p-8">
//                   <div className="text-6xl mb-4">💆‍♀️</div>
//                   <h3 className="text-xl font-bold text-gray-800 mb-2">
//                     Experience Traditional Healing
//                   </h3>
//                   <p className="text-gray-600">
//                     Using authentic Ethiopian herbs and techniques
//                   </p>
//                 </div>
//               </div>
//             </div>
            
//             {/* Floating decorative elements */}
//             <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent-500 rounded-full opacity-20 -z-10"></div>
//             <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary-500 rounded-full opacity-10 -z-10"></div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }