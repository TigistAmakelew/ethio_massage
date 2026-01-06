'use client';

import { useState, FormEvent, ChangeEvent } from 'react';
import { FaPhone, FaCalendar, FaUser, FaEnvelope, FaClock, FaWhatsapp } from 'react-icons/fa';
import { BUSINESS_INFO, SERVICES } from '@/lib/constants';
import type { BookingFormData } from '@/lib/types';

export default function BookingForm() {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Format WhatsApp message for Ethiopian context
      const whatsappMessage = `
📋 *New Booking Request - Ethio Massage Clinic*

👤 **Client Information:**
• Name: ${formData.name}
• Phone: ${formData.phone}
• Email: ${formData.email || 'Not provided'}

📅 **Booking Details:**
• Service: ${formData.service}
• Date: ${formData.date}
• Time: ${formData.time}

📝 **Additional Notes:**
${formData.message || 'No additional notes'}

📍 **Clinic Information:**
• Location: ${BUSINESS_INFO.address.en}
• Phone: ${BUSINESS_INFO.phone}
• Hours: ${BUSINESS_INFO.workingHours.en}

*This booking request was sent from our website.*
      `.trim();

      // Encode message for WhatsApp
      const encodedMessage = encodeURIComponent(whatsappMessage);
      
      // Open WhatsApp with Ethiopian phone number
      window.open(`https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodedMessage}`, '_blank');

      // Show success message
      alert('✅ Booking request sent to WhatsApp! We will contact you within 1 hour to confirm.');

      // Reset form
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: '',
        date: '',
        time: '',
        message: ''
      });

    } catch (error) {
      console.error('Booking error:', error);
      alert('❌ Sorry, there was an error. Please try again or call us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Get today's date for min date
  const today = new Date().toISOString().split('T')[0];

  return (
    <section id="booking" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Book Your Session
            </h2>
            <p className="text-lg text-gray-600">
              Fill out the form below or contact us directly via WhatsApp
            </p>
          </div>

          {/* Contact Info Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center p-6 bg-white rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaPhone className="text-primary-600 text-xl" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Call Us</h3>
              <a 
                href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`}
                className="text-primary-600 hover:text-primary-700 transition-colors"
              >
                {BUSINESS_INFO.phone}
              </a>
            </div>

            <div className="text-center p-6 bg-white rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaCalendar className="text-primary-600 text-xl" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Working Hours</h3>
              <p className="text-gray-600">{BUSINESS_INFO.workingHours.en}</p>
            </div>

            <div className="text-center p-6 bg-white rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaUser className="text-primary-600 text-xl" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Therapists</h3>
              <p className="text-gray-600">Licensed & experienced professionals</p>
            </div>
          </div>

          {/* Booking Form */}
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-gray-700 mb-2">
                  <FaUser className="inline mr-2" />
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition"
                  placeholder="John Smith"
                />
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-gray-700 mb-2">
                  <FaPhone className="inline mr-2" />
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  pattern="[+0-9\s\-\(\)]+"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition"
                  placeholder="+251 91 123 4567"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Ethiopian format: +251 XXX XXX XXX
                </p>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-gray-700 mb-2">
                  <FaEnvelope className="inline mr-2" />
                  Email (Optional)
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition"
                  placeholder="client@example.com"
                />
              </div>

              {/* Service Selection */}
              <div>
                <label htmlFor="service" className="block text-gray-700 mb-2">
                  Select Service
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition"
                >
                  <option value="">Choose a service</option>
                  {SERVICES.map(service => (
                    <option key={service.id} value={service.name.en}>
                      {service.name.en} - {service.price}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date */}
              <div>
                <label htmlFor="date" className="block text-gray-700 mb-2">
                  <FaCalendar className="inline mr-2" />
                  Preferred Date
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  min={today}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition"
                />
              </div>

              {/* Time */}
              <div>
                <label htmlFor="time" className="block text-gray-700 mb-2">
                  <FaClock className="inline mr-2" />
                  Preferred Time
                </label>
                <select
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition"
                >
                  <option value="">Select time</option>
                  {['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'].map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Message */}
            <div className="mb-8">
              <label htmlFor="message" className="block text-gray-700 mb-2">
                Additional Notes
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition"
                placeholder="Any special requests, health concerns, or questions..."
              />
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`btn-primary px-12 py-4 text-lg ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? 'Sending...' : 'Send Booking Request'}
              </button>
              
              <p className="mt-4 text-gray-600">
                📱 We will confirm your booking within 1 hour via WhatsApp or phone call
              </p>
            </div>
          </form>

          {/* Direct Booking Methods */}
          <div className="mt-12 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Prefer to book directly?
            </h3>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary bg-green-500 hover:bg-green-600 flex items-center justify-center space-x-2"
              >
                <FaWhatsapp />
                <span>WhatsApp: {BUSINESS_INFO.phone}</span>
              </a>
              <a
                href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`}
                className="btn-primary flex items-center justify-center space-x-2"
              >
                <FaPhone />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}