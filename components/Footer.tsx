import { FaFacebook, FaInstagram, FaTwitter, FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';
import { BUSINESS_INFO } from '@/lib/constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom section-padding">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">EM</span>
              </div>
              <div>
                <h2 className="text-xl font-bold">EthioMassage</h2>
                <p className="text-gray-400 text-sm">Traditional Healing Center</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6">
              Experience authentic Ethiopian massage therapy with traditional techniques and modern comfort in the heart of Addis Ababa.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <FaTwitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition">Home</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-white transition">Services</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-white transition">About Us</a></li>
              <li><a href="#booking" className="text-gray-400 hover:text-white transition">Book Now</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-white transition">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition">Traditional Massage</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Swedish Massage</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Deep Tissue</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Sports Massage</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Prenatal Massage</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <FaMapMarkerAlt className="text-primary-500 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-400">{BUSINESS_INFO.address.en}</span>
              </li>
              <li className="flex items-center">
                <FaPhone className="text-primary-500 mr-3 flex-shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`} className="text-gray-400 hover:text-white">
                  {BUSINESS_INFO.phone}
                </a>
              </li>
              <li className="flex items-center">
                <FaEnvelope className="text-primary-500 mr-3 flex-shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="text-gray-400 hover:text-white">
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="flex items-start">
                <FaClock className="text-primary-500 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-400">{BUSINESS_INFO.workingHours.en}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8"></div>

        {/* Copyright */}
        <div className="text-center">
          <p className="text-gray-400">
            © {currentYear} EthioMassage Clinic. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Traditional Ethiopian healing techniques passed down through generations
          </p>
        </div>
      </div>
    </footer>
  );
}