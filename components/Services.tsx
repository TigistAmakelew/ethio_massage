'use client';

import { useState } from 'react';
import { Check, Clock } from 'lucide-react';
import { SERVICES } from '@/lib/constants';
import type { Service } from '@/lib/types';

export default function Services() {
  const [selectedService, setSelectedService] = useState<number | null>(null);

  const handleServiceSelect = (serviceId: number) => {
    setSelectedService(serviceId);
  };

  return (
    <section id="services" className="section-padding bg-gray-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Healing Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Experience authentic Ethiopian massage therapy with traditional techniques and modern comfort
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service: Service) => (
            <div
              key={service.id}
              className={`card cursor-pointer transition-all duration-300 hover:-translate-y-1 ${
                selectedService === service.id ? 'ring-2 ring-primary-500' : ''
              }`}
              onClick={() => handleServiceSelect(service.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  handleServiceSelect(service.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`View ${service.name.en} service`}
            >
              {/* Service Icon */}
              <div className="flex items-center justify-between mb-4">
                <div className="text-3xl" aria-hidden="true">
                  {service.icon}
                </div>
                <div className="flex items-center space-x-2">
                  <span 
                    className="px-3 py-1 bg-primary-100 text-primary-600 rounded-full text-sm font-medium"
                    aria-label={`Price: ${service.price}`}
                  >
                    {service.price}
                  </span>
                </div>
              </div>

              {/* Service Name */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.name.en}
              </h3>

              {/* Service Description */}
              <p className="text-gray-600 mb-4">
                {service.description.en}
              </p>

              {/* Duration */}
              <div className="flex items-center text-gray-500 mb-4">
                <Clock className="mr-2" size={16} aria-hidden="true" />
                <span>{service.duration}</span>
              </div>

              {/* Features */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-700 mb-2">
                  Includes:
                </h4>
                <ul className="space-y-2">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <Check 
                        className="text-green-500 mr-2 mt-1 flex-shrink-0" 
                        size={16}
                        aria-hidden="true" 
                      />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button 
                className="btn-primary w-full"
                onClick={(e) => {
                  e.stopPropagation();
                  // Scroll to booking form
                  document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
                }}
                aria-label={`Book ${service.name.en} now`}  
              >
                Book Now
              </button>
            </div>
          ))}
        </div>

        {/* Ethiopian Payment Methods */}
        <div className="mt-12 p-6 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-start">
            <div className="text-yellow-500 text-2xl mr-4" aria-hidden="true">
              💡
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-2">
                Flexible Payment Options
              </h4>
              <p className="text-gray-600 mb-3">
                We accept all major Ethiopian payment methods for your convenience:
              </p>
              <div className="flex flex-wrap gap-2">
                {['Cash', 'CBE Birr', 'Telebirr', 'Bank Transfer', 'Mobile Money'].map((method) => (
                  <span 
                    key={method}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    aria-label={`Accepts ${method}`}
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}