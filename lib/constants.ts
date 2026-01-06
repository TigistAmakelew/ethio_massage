import { Service, BusinessInfo, Testimonial } from './types';

export const BUSINESS_INFO: BusinessInfo = {
  name: "Ethio Massage Clinic",
  phone: "+251 39 959 4567",
  whatsapp: "25193994567",
  email: "info@ethiomassage.com",
  address: {
    en: "Bole Road, Addis Ababa, Ethiopia",
    am: "ቦሌ መንገድ, አዲስ አበባ, ኢትዮጵያ"
  },
  workingHours: {
    en: "Mon - Sun: 8:00 AM - 8:00 PM",
    am: "ሰኞ - እሁድ: 8:00 AM - 8:00 PM"
  },
  paymentMethods: ["Cash", "CBE Birr", "Telebirr", "Bank Transfer", "Mobile Money"]
};

export const SERVICES: Service[] = [
  {
    id: 1,
    name: {
      en: "Traditional Ethiopian Massage",
      am: "ባህላዊ የኢትዮጵያ ማሳጅ"
    },
    description: {
      en: "Using traditional oils (neem, koseret) and techniques passed down through generations for deep relaxation and healing.",
      am: "የተለመዱ ዘይቶች (ኒም, ኮሰሬት) እና ቴክኒኮችን በመጠቀም ለጥልቀት ያለው ማረፊያ እና ፈዋሽ።"
    },
    price: "500 ETB",
    duration: "60 minutes",
    features: [
      "Traditional herbal oils",
      "Full body treatment",
      "Stress relief",
      "Improved circulation"
    ],
    icon: "🌿"
  },
  {
    id: 2,
    name: {
      en: "Swedish Relaxation Massage",
      am: "ስዊድን ማሳጅ"
    },
    description: {
      en: "Gentle, relaxing massage perfect for stress relief and promoting overall wellness.",
      am: "ለጭንቀት ማስታረቅ እና አጠቃላይ ደህንነት ለማስተዋወቅ ፍጹም የሆነ ልቅ ማሳጅ።"
    },
    price: "700 ETB",
    duration: "60 minutes",
    features: [
      "Gentle pressure",
      "Muscle relaxation",
      "Improved sleep",
      "Tension release"
    ],
    icon: "💆"
  },
  {
    id: 3,
    name: {
      en: "Deep Tissue Therapy",
      am: "ጥልቀት ያለው ማሳጅ"
    },
    description: {
      en: "Targets deeper layers of muscle and connective tissue to relieve chronic pain and muscle tension.",
      am: "የዘላቂ ህመም እና የጡንቻ ውጥረት ለመቅረፍ የጡንቻ እና የግንኙነት ሕብረቁምፊ ጥልቀት ያለው ሽፋን ያለው።"
    },
    price: "800 ETB",
    duration: "75 minutes",
    features: [
      "Chronic pain relief",
      "Muscle rehabilitation",
      "Improved posture",
      "Injury recovery"
    ],
    icon: "💪"
  },
  {
    id: 4,
    name: {
      en: "Sports Massage",
      am: "ስፖርት ማሳጅ"
    },
    description: {
      en: "Designed for athletes to prevent injuries, prepare for events, and recover after intense activity.",
      am: "ለአትሌቶች ጉዳት ለማስወገድ፣ ለክስተቶች ለማዘጋጀት እና ከከፍተኛ እንቅስቃሴ በኋላ ለመቆጣጠር የተነደፈ።"
    },
    price: "750 ETB",
    duration: "60 minutes",
    features: [
      "Injury prevention",
      "Enhanced performance",
      "Faster recovery",
      "Flexibility improvement"
    ],
    icon: "🏃"
  },
  {
    id: 5,
    name: {
      en: "Prenatal Massage",
      am: "ለእርግዝና ማሳጅ"
    },
    description: {
      en: "Specialized massage for expecting mothers to relieve pregnancy discomfort and promote relaxation.",
      am: "ለእርግዝና ያለፉ እናቶች የእርግዝና አለመርካቸት ለመቅረፍ እና ማረፊያን ለማስተዋወቅ የተለየ ማሳጅ።"
    },
    price: "650 ETB",
    duration: "50 minutes",
    features: [
      "Safe for pregnancy",
      "Reduces swelling",
      "Relieves back pain",
      "Improves sleep"
    ],
    icon: "🤰"
  },
  {
    id: 6,
    name: {
      en: "Couples Massage",
      am: "የወንድ እና ሴት ማሳጅ"
    },
    description: {
      en: "Enjoy side-by-side massage sessions with your partner in our private couple's room.",
      am: "በግል የወንድ እና ሴት ክፍል ውስጥ ከጥምር ጋር በአንድ ጎን ማሳጅ ስምምነቶችን ይደሰቱ።"
    },
    price: "1,200 ETB",
    duration: "60 minutes",
    features: [
      "Private room",
      "Two therapists",
      "Romantic ambiance",
      "Synchronized massage"
    ],
    icon: "👫"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Alemnesh Kassahun",
    role: "Teacher",
    content: {
      en: "The traditional Ethiopian massage was incredible! I've never felt so relaxed. The herbal oils smelled amazing and worked wonders for my back pain.",
      am: "ባህላዊው የኢትዮጵያ ማሳጅ አስደናቂ ነበር! እንደዚህ ሰላም አልተሰማሁም። የሰብል ዘይቶቹ አስደናቂ ሽታ ነበራቸው እና ለጀርባዬ ህመም ተስፋ አደረጉልኝ።"
    },
    rating: 5,
    date: "2024-01-15"
  },
  {
    id: 2,
    name: "Michael Johnson",
    role: "Expatriate",
    content: {
      en: "As someone living in Addis, finding quality massage therapy was important. This clinic exceeded my expectations. Professional and authentic!",
      am: "በአዲስ አበባ እንደሚኖር ሰው፣ ጥራት ያለው ማሳጅ ቴራፒ መፈለግ አስፈላጊ ነበር። ይህ ክሊኒክ ከሚጠብቀው በላይ ነበር። ፕሮፌሽናል እና እውነተኛ!"
    },
    rating: 5,
    date: "2024-01-10"
  }
];