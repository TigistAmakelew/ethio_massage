'use client';

import { FaPhone, FaWhatsapp, FaClock, FaMapMarkerAlt } from 'react-icons/fa';
import { BUSINESS_INFO } from '@/lib/constants';

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Contact Us
            </h2>
            <p className="text-lg text-gray-600">
              Easy ways to reach us. Call, WhatsApp, or visit our clinic.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* Phone Call */}
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300 border border-gray-200">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaPhone className="text-primary-600 text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Call Us
              </h3>
              <p className="text-gray-600 mb-6">
                Speak directly with our reception
              </p>
              <a
                href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`}
                className="btn-primary inline-flex items-center justify-center space-x-2 w-full"
              >
                <FaPhone />
                <span>Call Now</span>
              </a>
              <p className="mt-4 text-lg font-medium text-gray-900">
                {BUSINESS_INFO.phone}
              </p>
            </div>

            {/* WhatsApp */}
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300 border border-gray-200">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaWhatsapp className="text-green-600 text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                WhatsApp
              </h3>
              <p className="text-gray-600 mb-6">
                Fastest way to book appointments
              </p>
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary bg-green-500 hover:bg-green-600 inline-flex items-center justify-center space-x-2 w-full"
              >
                <FaWhatsapp />
                <span>Message Now</span>
              </a>
              <p className="mt-4 text-sm text-gray-500">
                We respond within minutes
              </p>
            </div>

            {/* Visit Clinic */}
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300 border border-gray-200">
              <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaMapMarkerAlt className="text-accent-600 text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Visit Us
              </h3>
              <p className="text-gray-600 mb-4">
                {BUSINESS_INFO.address.en}
              </p>
              <div className="flex items-center justify-center space-x-2 text-gray-500 mb-6">
                <FaClock />
                <span>{BUSINESS_INFO.workingHours.en}</span>
              </div>
              <button
                onClick={() => {
                  window.open(
                    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS_INFO.address.en)}`,
                    '_blank'
                  );
                }}
                className="btn-primary inline-flex items-center justify-center space-x-2 w-full"
              >
                <FaMapMarkerAlt />
                <span>Get Directions</span>
              </button>
            </div>
          </div>

          {/* Quick Contact Bar */}
          <div className="bg-primary-600 rounded-2xl p-8 text-center mb-12">
            <h3 className="text-2xl font-bold text-white mb-4">
              Need Immediate Assistance?
            </h3>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <a
                href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`}
                className="bg-white text-primary-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg text-lg transition-colors inline-flex items-center space-x-3"
              >
                <FaPhone className="text-xl" />
                <span>Emergency Call</span>
              </a>
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors inline-flex items-center space-x-3"
              >
                <FaWhatsapp className="text-xl" />
                <span>Urgent WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Info */}
          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Quick Information
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-gray-900 mb-4 flex items-center">
                  <FaPhone className="mr-2 text-primary-600" />
                  Phone Support
                </h4>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Available daily 8 AM - 8 PM</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Same-day appointments available</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Ethiopian phone format accepted</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Direct line to therapists</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-4 flex items-center">
                  <FaWhatsapp className="mr-2 text-green-600" />
                  WhatsApp Tips
                </h4>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Send Hi to start conversation</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Include your preferred date & time</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Mention any health concerns</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span>Attach referral if any</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}