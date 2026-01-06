// Language types
export type Language = 'en' | 'am';

// Service interface
export interface Service {
  id: number;
  name: {
    en: string;
    am: string;
  };
  description: {
    en: string;
    am: string;
  };
  price: string;
  duration: string;
  features: string[];
  icon: string;
}

// Booking form data
export interface BookingFormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  message: string;
  paymentMethod?: 'cash' | 'cbe' | 'telebirr' | 'bank';
}

// Business information
export interface BusinessInfo {
  name: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: {
    en: string;
    am: string;
  };
  workingHours: {
    en: string;
    am: string;
  };
  paymentMethods: string[];
}

// Testimonial interface
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: {
    en: string;
    am: string;
  };
  rating: number;
  date: string;
}