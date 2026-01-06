'use client';

import { FaCheckCircle, FaLeaf, FaUsers, FaAward } from 'react-icons/fa';
import { TESTIMONIALS } from '@/lib/constants';

export default function AboutSection() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-custom">
        {/* About Clinic */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              About Our Healing Center
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Founded in 2015, Ethio Massage Clinic brings together traditional Ethiopian healing wisdom with modern therapeutic techniques. Our licensed therapists have years of experience and are trained in both local and international massage methods.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <FaCheckCircle className="text-green-500 mt-1 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Traditional Expertise</h4>
                  <p className="text-gray-600">
                    Using authentic Ethiopian herbs and oils like neem and koseret passed down through generations.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <FaLeaf className="text-green-500 mt-1 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Natural Ingredients</h4>
                  <p className="text-gray-600">
                    All our oils and herbs are sourced locally from Ethiopian farms, ensuring purity and authenticity.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <FaUsers className="text-green-500 mt-1 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Licensed Therapists</h4>
                  <p className="text-gray-600">
                    All therapists certified with 3+ years of experience in both traditional and modern techniques.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl p-8">
              <div className="text-center">
                <FaAward className="text-primary-600 text-4xl mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Our Mission
                </h3>
                <p className="text-gray-700">
                  To provide authentic Ethiopian healing experiences that promote wellness, reduce stress, and honor traditional practices while incorporating modern comfort and safety standards.
                </p>
              </div>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="text-center p-4 bg-white rounded-xl shadow-sm">
                <div className="text-2xl font-bold text-primary-600">8+</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
              <div className="text-center p-4 bg-white rounded-xl shadow-sm">
                <div className="text-2xl font-bold text-primary-600">5</div>
                <div className="text-sm text-gray-600">Therapists</div>
              </div>
              <div className="text-center p-4 bg-white rounded-xl shadow-sm">
                <div className="text-2xl font-bold text-primary-600">100%</div>
                <div className="text-sm text-gray-600">Satisfaction</div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div>
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            What Our Clients Say
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((testimonial) => (
              <div key={testimonial.id} className="card">
                <div className="flex items-start mb-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-primary-600 font-bold">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span 
                      key={i} 
                      className={`text-xl ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                
                <p className="text-gray-700 italic mb-4">
                  {testimonial.content.en}
                </p>
                
                <div className="text-sm text-gray-500">
                  {new Date(testimonial.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}