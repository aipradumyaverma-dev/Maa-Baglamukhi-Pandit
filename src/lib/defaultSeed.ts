export const DEFAULT_PANDIT_PROFILE = {
  name: 'Avinash Bairagi',
  displayNameHi: 'पंडित अविनाश बैरागी',
  displayNameEn: 'Pandit Avinash Bairagi',
  titleHi: 'माँ बगलामुखी पूजा एवं धार्मिक अनुष्ठान सेवा',
  titleEn: 'Maa Baglamukhi Puja & Religious Ritual Services',
  locationHi: 'नलखेड़ा, जिला आगर मालवा, मध्य प्रदेश',
  locationEn: 'Nalkheda, Agar Malwa, Madhya Pradesh',
  photoUrl: '/images/pandit-placeholder.svg',
  bioHi:
    'जय माँ बगलामुखी।\n\nपंडित अविनाश बैरागी के माध्यम से माँ बगलामुखी से संबंधित पूजा, हवन, मंत्र जाप एवं धार्मिक अनुष्ठानों की जानकारी और सेवा के लिए भक्त संपर्क कर सकते हैं।\n\nनलखेड़ा स्थित माँ बगलामुखी माता मंदिर में हवन एवं पूजन के लिए तथा भक्तों की सुविधा के अनुसार उनके घर पर धार्मिक अनुष्ठान के लिए enquiry भेजने की सुविधा उपलब्ध होगी। सभी सेवाएँ पंडित जी की उपलब्धता और पुष्टि के अनुसार आयोजित की जाएँगी।',
  bioEn:
    'Jai Maa Baglamukhi.\n\nDevotees may connect with Pandit Avinash Bairagi for information and coordination regarding Maa Baglamukhi Puja, Havan, Mantra Jaap, and Vedic Anushthan rituals.\n\nEnquiries can be submitted for rituals at Maa Baglamukhi Mata Temple, Nalkheda, as well as home-visit pujan and havan at the devotee’s residence or other locations. All rituals are arranged strictly subject to Pandit Ji’s availability and confirmation.',
  specializationsHi: [
    'माँ बगलामुखी विशेष हवन',
    'माँ बगलामुखी पूजन एवं अभिषेक',
    'बगलामुखी मंत्र जाप एवं अनुष्ठान',
    'गृह शांति एवं व्यक्तिगत संकल्प पूजा',
  ],
  specializationsEn: [
    'Maa Baglamukhi Special Havan',
    'Maa Baglamukhi Pujan & Abhishek',
    'Baglamukhi Mantra Jaap & Anushthan',
    'Griha Shanti & Personalized Sankalp Puja',
  ],
  serviceLocationsHi: [
    'माँ बगलामुखी माता मंदिर, नलखेड़ा',
    'भक्त का अपना घर (होम विजिट)',
    'अन्य शहर एवं स्थान (पंडित जी की सहमति एवं उपलब्धता अनुसार)',
  ],
  serviceLocationsEn: [
    'Maa Baglamukhi Mata Temple, Nalkheda',
    'Devotee Residence (Home Visit)',
    'Other Cities & Locations (Subject to availability & approval)',
  ],
  languages: ['हिन्दी', 'संस्कृत', 'English'],
  availabilityNoteHi:
    'सभी पूजा, हवन एवं गृह-भेंट सेवाएँ पंडित जी से पूर्व चर्चा, उपलब्धता और पुष्टि के उपरांत ही आयोजित की जाती हैं।',
  availabilityNoteEn:
    'All temple and home-visit ceremonies are scheduled only after consultation, availability check, and confirmation by Pandit Ji.',
  credentialsNoteHi:
    'नोट: अतिरिक्त व्यक्तिगत विवरण एवं प्रमाणित जानकारी एडमिन डैशबोर्ड से जोड़ी या संपादित की जा सकती है।',
  credentialsNoteEn:
    'Note: Additional verified profile details may be configured and updated from the admin dashboard.',
};

export const DEFAULT_TEMPLE_CONFIG = {
  templeNameHi: 'श्री माँ बगलामुखी माता मंदिर',
  templeNameEn: 'Shri Maa Baglamukhi Mata Temple',
  templeAddressHi:
    'माँ बगलामुखी माता मंदिर, लखुंदर नदी तट, नलखेड़ा, जिला आगर मालवा, मध्य प्रदेश - 465445',
  templeAddressEn:
    'Maa Baglamukhi Mata Temple, Lakhundar Riverbank, Nalkheda, Agar Malwa, Madhya Pradesh - 465445',
  phone: process.env.NEXT_PUBLIC_TEMPLE_PHONE || '+917470672478',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '917470672478',
  email: 'darshan@baglamukhinalkheda.org',
  panditPhone: process.env.NEXT_PUBLIC_TEMPLE_PHONE || '+917470672478',
  panditWhatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '917470672478',
  panditEmail: 'panditji@baglamukhinalkheda.org',
  whatsappGeneralTemplate:
    'जय माँ बगलामुखी। मुझे माँ बगलामुखी पूजा/हवन की प्रक्रिया, उपलब्ध तारीख और बुकिंग की जानकारी चाहिए।',
  whatsappServiceTemplate:
    'जय माँ बगलामुखी। मुझे {service} करवाना है। कृपया हवन/पूजा की प्रक्रिया, उपलब्ध तारीख और बुकिंग की जानकारी दें।',
  whatsappHomeVisitTemplate:
    'जय माँ बगलामुखी। मुझे अपने घर पर माँ बगलामुखी पूजा/हवन करवाना है। मेरा शहर और पता booking enquiry में दिया गया है। कृपया उपलब्धता और प्रक्रिया बताएं।',
  emergencyAlertHi: '',
  emergencyAlertEn: '',
  emergencyAlertActive: false,
  darshanOpen: true,
  darshanTimingsNoteHi: 'प्रातः 5:30 से रात्रि 10:00 तक (दोपहर 12:30 से 1:30 कपाट विश्राम छोड़कर)',
  darshanTimingsNoteEn: '5:30 AM to 10:00 PM (except noon bhog recess 12:30 PM - 1:30 PM)',
  socialMedia: {
    facebook: '',
    instagram: '',
    youtube: '',
  },
  seo: {
    titleHi: 'माँ बगलामुखी माता मंदिर एवं पंडित जी नलखेड़ा | पूजा एवं हवन बुकिंग',
    titleEn: 'Maa Baglamukhi Mata Temple & Pandit Ji Nalkheda | Puja & Havan Booking',
    descriptionHi:
      'नलखेड़ा (आगर मालवा, म.प्र.) स्थित माँ बगलामुखी माता मंदिर की प्रामाणिक जानकारी तथा पंडित अविनाश बैरागी द्वारा पूजा, हवन, मंत्र जाप एवं अनुष्ठान बुकिंग सेवा।',
    descriptionEn:
      'Authentic Maa Baglamukhi Temple Nalkheda guide and online booking enquiry for Havan, Pujan, Mantra Jaap & Anushthan by Pandit Avinash Bairagi.',
    googleVerification: '',
  },
};

export interface SeedService {
  slug: string;
  category: 'baglamukhi' | 'other';
  isSpecialAnushthan: boolean;
  titleHi: string;
  titleEn: string;
  subtitleHi: string;
  subtitleEn: string;
  descriptionHi: string;
  descriptionEn: string;
  significanceHi: string;
  significanceEn: string;
  purposeHi: string;
  purposeEn: string;
  processStepsHi: string[];
  processStepsEn: string[];
  durationHi: string;
  durationEn: string;
  samagriHi: string;
  samagriEn: string;
  preparationHi: string;
  preparationEn: string;
  locations: ('temple' | 'home' | 'other')[];
  pricing: {
    showPrice: boolean;
    pricingType: 'contact' | 'fixed' | 'starting';
    basePrice: number;
    startingPrice: number;
    materialCharges: number;
    travelChargesNote: string;
    advanceRequired: boolean;
    advanceNoteHi: string;
    advanceNoteEn: string;
    customQuotationNoteHi: string;
    customQuotationNoteEn: string;
  };
  faqs: { questionHi: string; questionEn: string; answerHi: string; answerEn: string }[];
  badgeHi: string;
  badgeEn: string;
  image: string;
  isVisible: boolean;
  displayOrder: number;
}

const defaultPricing = {
  showPrice: false,
  pricingType: 'contact' as const,
  basePrice: 0,
  startingPrice: 0,
  materialCharges: 0,
  travelChargesNote: 'स्थान एवं दूरी के अनुसार पंडित जी से चर्चा उपरांत निश्चित किया जाता है।',
  advanceRequired: false,
  advanceNoteHi: 'पंडित जी द्वारा पुष्टि के बाद ही कोई अग्रिम राशि तय होती है।',
  advanceNoteEn: 'Any advance arrangement is finalized only after confirmation with Pandit Ji.',
  customQuotationNoteHi: 'अंतिम शुल्क पूजा विधि, सामग्री एवं स्थान के आधार पर पंडित जी द्वारा निश्चित किया जाएगा।',
  customQuotationNoteEn: 'Final dakshina is confirmed directly by Pandit Ji based on ritual scope, samagri, and location.',
};

export const DEFAULT_SERVICES: SeedService[] = [
  {
    slug: 'baglamukhi-vishesh-havan',
    category: 'baglamukhi',
    isSpecialAnushthan: true,
    titleHi: 'माँ बगलामुखी विशेष हवन',
    titleEn: 'Maa Baglamukhi Special Havan',
    subtitleHi: 'परंपरागत वैदिक विधि एवं यजमान संकल्प सहित हवन',
    subtitleEn: 'Traditional Vedic fire ritual with personalized sankalp',
    descriptionHi:
      'माँ बगलामुखी के पावन धाम नलखेड़ा में अथवा भक्त के घर पर शुभ मुहूर्त में पीली सरसों, हल्दी, कमल गट्टा, शुद्ध घी व वैदिक हवन सामग्री के साथ सम्पन्न होने वाला विशेष हवन। यह अनुष्ठान भक्तों को मानसिक शांति, आध्यात्मिक संबल एवं सकारात्मक ऊर्जा की प्रार्थना हेतु किया जाता है।',
    descriptionEn:
      'Sacred fire ritual performed at Maa Baglamukhi Temple, Nalkheda or at the devotee’s residence using yellow mustard seeds, turmeric, lotus seeds, pure ghee, and traditional herbs to invoke inner peace, clarity, and divine grace.',
    significanceHi: 'आध्यात्मिक बल, मानसिक स्पष्टता, पारिवारिक शांति एवं जीवन में शुभत्व की प्रार्थना हेतु।',
    significanceEn: 'Performed with devotion for inner strength, peace of mind, and auspicious harmony.',
    purposeHi: 'मन की स्थिरता, बाधा शांति की प्रार्थना और माँ पीताम्बरा की कृपा प्राप्त करने हेतु।',
    purposeEn: 'Seeking divine blessings of Maa Pitambara for calm focus and overcoming life’s challenges.',
    processStepsHi: [
      'यजमान के नाम, गोत्र एवं परिवार के विवरण के साथ शुभ संकल्प',
      'गणेश पूजन, कलश स्थापना एवं पीताम्बरा आवाहन',
      'निर्धारित आहुतियों सहित वैदिक हवन सम्पन्न करना',
      'पूर्णाहुति, आरती एवं प्रसाद वितरण',
    ],
    processStepsEn: [
      'Sankalp recitation with devotee name, gotra, and prayer intention',
      'Ganesh Puja, Kalash Sthapana, and invocation of Maa Pitambara',
      'Sacred Havan offerings with traditional Vedic chants',
      'Purnahuti, Aarti, and Prasad distribution',
    ],
    durationHi: 'लगभग 2 से 3 घंटे (पंडित जी की पुष्टि अनुसार)',
    durationEn: 'Approx. 2 to 3 Hours (subject to ritual scope)',
    samagriHi: 'पीत वस्त्र, पीली सरसों, हल्दी की गांठें, शुद्ध गाय का घी, कमल गट्टा व हवन सामग्री',
    samagriEn: 'Yellow cloth, yellow mustard, whole turmeric, pure cow ghee, lotus seeds & havan herbs',
    preparationHi: 'पूजा के दिन स्नान कर स्वच्छ पीले वस्त्र धारण करें एवं सात्विक आहार ग्रहण करें।',
    preparationEn: 'Take a morning bath, wear clean yellow or light attire, and observe sattvic conduct.',
    locations: ['temple', 'home', 'other'],
    pricing: { ...defaultPricing },
    faqs: [
      {
        questionHi: 'क्या यह हवन नलखेड़ा मंदिर और घर दोनों स्थानों पर हो सकता है?',
        questionEn: 'Can this Havan be performed both at Nalkheda Temple and at home?',
        answerHi: 'जी हाँ, आप अपनी सुविधा अनुसार मंदिर या घर के लिए enquiry भेज सकते हैं। अंतिम समय और व्यवस्था पंडित जी की उपलब्धता के अनुसार तय होगी।',
        answerEn: 'Yes, you can request this Havan at Nalkheda Temple or at your home, subject to Pandit Ji’s availability and approval.',
      },
    ],
    badgeHi: 'विशेष हवन',
    badgeEn: 'Special Havan',
    image: '/images/havan.png',
    isVisible: true,
    displayOrder: 1,
  },
  {
    slug: 'baglamukhi-pujan',
    category: 'baglamukhi',
    isSpecialAnushthan: false,
    titleHi: 'माँ बगलामुखी पूजन',
    titleEn: 'Maa Baglamukhi Pujan',
    subtitleHi: 'पीताम्बरा पंचामृत अभिषेक, चुनरी अर्पण एवं आरती',
    subtitleEn: 'Pitambara Panchamrit Abhishek, Chunari offering & Aarti',
    descriptionHi:
      'माँ बगलामुखी की षोडशोपचार विधि से की जाने वाली पारंपरिक पूजा, जिसमें पीले पुष्प, हल्दी, पीली चुनरी, पंचामृत और बेसन नैवेद्य अर्पित कर माँ की आराधना की जाती है।',
    descriptionEn:
      'Classical Shodashopachara worship of Maa Baglamukhi featuring yellow flowers, turmeric, yellow chunari, Panchamrit, and traditional yellow offerings.',
    significanceHi: 'भक्ति भाव से माँ का पूजन कर परिवार में सुख-शांति व सद्भाव की कामना हेतु।',
    significanceEn: 'Devotional adoration seeking harmony, gratitude, and Maa’s blessings for the family.',
    purposeHi: 'नियमित आराधना, शुभ अवसरों, जन्मदिन या पारिवारिक मंगल कामना हेतु।',
    purposeEn: 'Ideal for auspicious family occasions, milestones, and devotional gratitude.',
    processStepsHi: [
      'पवित्र आसन व यजमान संकल्प',
      'पंचामृत एवं शुद्ध जल से पूजन विधि',
      'पीले पुष्प, हल्दी व चुनरी अर्पण',
      'आरती एवं आशीर्वाद',
    ],
    processStepsEn: [
      'Purification and personalized Sankalp',
      'Traditional Shodashopachara adoration',
      'Offering of yellow marigold, turmeric, and chunari',
      'Concluding Aarti and prasad',
    ],
    durationHi: 'लगभग 1 से 1.5 घंटे',
    durationEn: 'Approx. 1 to 1.5 Hours',
    samagriHi: 'पीली चुनरी, पीले गेंदे के पुष्प, हल्दी, धूप, दीप, पंचामृत व बेसन के लड्डू',
    samagriEn: 'Yellow chunari, marigold garlands, turmeric, incense, diya, panchamrit & besan sweets',
    preparationHi: 'सात्विक भाव रखें और संभव हो तो पीले रंग के स्वच्छ वस्त्र पहनें।',
    preparationEn: 'Maintain devotion and wear clean traditional attire, preferably in yellow shades.',
    locations: ['temple', 'home', 'other'],
    pricing: { ...defaultPricing },
    faqs: [],
    badgeHi: 'दैनिक पूजन',
    badgeEn: 'Sacred Pujan',
    image: '/images/puja.png',
    isVisible: true,
    displayOrder: 2,
  },
  {
    slug: 'baglamukhi-mantra-jaap',
    category: 'baglamukhi',
    isSpecialAnushthan: true,
    titleHi: 'बगलामुखी मंत्र जाप',
    titleEn: 'Baglamukhi Mantra Jaap',
    subtitleHi: 'शास्त्रीय नियम एवं शुद्ध उच्चारण सहित निर्धारित जाप',
    subtitleEn: 'Disciplined mantra recitation conducted with Vedic decorum',
    descriptionHi:
      'माँ बगलामुखी के पावन मंत्र का शुद्ध उच्चारण और सात्विक नियमों के पालन के साथ किया जाने वाला जप अनुष्ठान। जाप की संख्या और अवधि यजमान की आवश्यकता व पंडित जी के मार्गदर्शन अनुसार तय की जाती है।',
    descriptionEn:
      'Sacred recitation of Maa Baglamukhi prayers performed with proper pronunciation and spiritual discipline. Recitation count and schedule are guided by Pandit Ji.',
    significanceHi: 'मानसिक एकाग्रता, वाणी शुद्धि एवं आत्मबल वृद्धि हेतु आध्यात्मिक साधना।',
    significanceEn: 'Spiritual discipline supporting mental calm, clarity of thought, and devotion.',
    purposeHi: 'गहन साधना एवं आध्यात्मिक शांति की प्रार्थना हेतु।',
    purposeEn: 'For focused spiritual practice and devotional peace.',
    processStepsHi: [
      'संकल्प एवं जप माला (हल्दी माला) पूजन',
      'निर्धारित संख्या में नियमित वैदिक जाप',
      'जाप पूर्ण होने पर दशांश हवन (यथाविधि)',
      'पूर्णाहुति एवं आरती',
    ],
    processStepsEn: [
      'Sankalp and consecration of turmeric rosary (Haldi Mala)',
      'Scheduled recitation over agreed days',
      'Concluding Dashansh Havan as per tradition',
      'Purnahuti and Aarti',
    ],
    durationHi: 'आवश्यकतानुसार (1 से बहुदिवसीय)',
    durationEn: 'As guided (Single or Multi-day)',
    samagriHi: 'हल्दी की माला, पीत आसन, शुद्ध घी का दीपक एवं हवन सामग्री',
    samagriEn: 'Turmeric mala, yellow asana, pure ghee lamp & dashansh havan samagri',
    preparationHi: 'साधना काल में सात्विक जीवनशैली, सत्यवादिता एवं संयम का पालन करें।',
    preparationEn: 'Observe sattvic diet, peaceful conduct, and truthfulness during the ritual period.',
    locations: ['temple', 'home'],
    pricing: { ...defaultPricing },
    faqs: [],
    badgeHi: 'मंत्र साधना',
    badgeEn: 'Mantra Jaap',
    image: '/images/mata-rani-hero.png',
    isVisible: true,
    displayOrder: 3,
  },
  {
    slug: 'baglamukhi-vishesh-anushthan',
    category: 'baglamukhi',
    isSpecialAnushthan: true,
    titleHi: 'बगलामुखी विशेष अनुष्ठान',
    titleEn: 'Baglamukhi Special Anushthan',
    subtitleHi: 'बहुदिवसीय वैदिक पूजा, पाठ एवं महाहवन',
    subtitleEn: 'Multi-day structured Vedic worship, recitation & Maha Havan',
    descriptionHi:
      'विशेष पर्वों, नवरात्रि अथवा यजमान के विशिष्ट पारिवारिक संकल्पों के लिए आयोजित विस्तृत वैदिक अनुष्ठान। इसमें प्रतिदिन नियमित पूजा, पाठ, जप एवं अंतिम दिवस पर पूर्णाहुति हवन सम्मिलित होता है।',
    descriptionEn:
      'Comprehensive multi-day ritual organized during auspicious festivals or for dedicated family prayers, combining daily worship, sacred recitations, and concluding Purnahuti Havan.',
    significanceHi: 'पूर्ण परिवार के कल्याण, शांति एवं सन्मार्ग पर अग्रसर होने की प्रार्थना हेतु।',
    significanceEn: 'Dedicated spiritual observance for family well-being, inner resilience, and grace.',
    purposeHi: 'दीर्घ अनुष्ठान एवं विशेष धार्मिक संकल्प पूर्ति हेतु।',
    purposeEn: 'For structured multi-day devotional observance.',
    processStepsHi: [
      'पंडित जी से पूर्व परामर्श एवं शुभ मुहूर्त चयन',
      'प्रथम दिवस घटस्थापना व प्रधान संकल्प',
      'नित्य पूजन, जप एवं पाठ क्रम',
      'अंतिम दिवस पूर्णाहुति एवं प्रसाद वितरण',
    ],
    processStepsEn: [
      'Prior consultation and auspicious date selection with Pandit Ji',
      'Ghatasthapana and primary Sankalp on Day 1',
      'Daily worship, recitation, and havan schedule',
      'Grand Purnahuti and blessings on final day',
    ],
    durationHi: '3, 5 या 9 दिवस (पूर्व सहमति अनुसार)',
    durationEn: '3, 5, or 9 Days (as mutually finalized)',
    samagriHi: 'अखंड दीप सामग्री, पीत वस्त्र, कलश सामग्री एवं विशेष वैदिक समिधा',
    samagriEn: 'Akhand deep items, yellow garments, kalash setup & prescribed Vedic herbs',
    preparationHi: 'यजमान व परिवार के गोत्र एवं समय की पूर्व पुष्टि आवश्यक है।',
    preparationEn: 'Prior coordination of family gotra details and schedule is required.',
    locations: ['temple', 'home', 'other'],
    pricing: { ...defaultPricing },
    faqs: [],
    badgeHi: 'विशेष अनुष्ठान',
    badgeEn: 'Special Anushthan',
    image: '/images/temple.png',
    isVisible: true,
    displayOrder: 4,
  },
  {
    slug: 'pitambara-puja',
    category: 'baglamukhi',
    isSpecialAnushthan: false,
    titleHi: 'पीतांबरा पूजा',
    titleEn: 'Pitambara Puja',
    subtitleHi: 'पीत पुष्प, हल्दी एवं पीताम्बर अर्पण पूजा',
    subtitleEn: 'Traditional Pitambara worship with yellow offerings',
    descriptionHi:
      'माँ बगलामुखी को पीतांबरा के नाम से भी पूजा जाता है। इस पूजन में पीले रंग के प्रतीक — ज्ञान, पवित्रता और तेज — के अनुरूप समस्त पीत सामग्रियों से माँ की आराधना की जाती है।',
    descriptionEn:
      'Worship dedicated to Maa Pitambara using traditional yellow offerings symbolizing knowledge, purity, and spiritual radiance.',
    significanceHi: 'बुद्धि की शुद्धि, वाणी में संयम एवं जीवन में सकारात्मकता की कामना हेतु।',
    significanceEn: 'Seeking wisdom, clarity of speech, and spiritual positivity.',
    purposeHi: 'विशेष रूप से गुरुवार या शुक्ल पक्ष की अष्टमी पर पूजन हेतु।',
    purposeEn: 'Especially observed on Thursdays and auspicious Ashtami dates.',
    processStepsHi: [
      'पीले आसन एवं वस्त्रों के साथ पूजा तैयारी',
      'संकल्प व गणेश-गौरी पूजन',
      'पीताम्बरा स्तोत्र व अष्टोत्तर अर्चन',
      'बेसन नैवेद्य व आरती',
    ],
    processStepsEn: [
      'Preparation with yellow asana and sacred items',
      'Sankalp and preliminary invocations',
      'Pitambara archana with yellow flowers and turmeric',
      'Naivedya offering and Aarti',
    ],
    durationHi: 'लगभग 1 से 2 घंटे',
    durationEn: 'Approx. 1 to 2 Hours',
    samagriHi: 'पीली सरसों, हल्दी, पीले कनेर/गेंदे के फूल, बेसन मिष्ठान व पीली चुनरी',
    samagriEn: 'Yellow mustard, turmeric, yellow flowers, besan sweets & yellow chunari',
    preparationHi: 'मन में श्रद्धा और स्वच्छता के साथ पूजा में सम्मिलित हों।',
    preparationEn: 'Participate with devotion, cleanliness, and calm mind.',
    locations: ['temple', 'home', 'other'],
    pricing: { ...defaultPricing },
    faqs: [],
    badgeHi: 'पीताम्बरा सेवा',
    badgeEn: 'Pitambara Puja',
    image: '/images/puja.png',
    isVisible: true,
    displayOrder: 5,
  },
  {
    slug: 'vishesh-sankalp-puja',
    category: 'baglamukhi',
    isSpecialAnushthan: false,
    titleHi: 'विशेष संकल्प पूजा',
    titleEn: 'Special Sankalp Puja',
    subtitleHi: 'व्यक्तिगत या पारिवारिक शुभ अवसर हेतु संकल्पित पूजन',
    subtitleEn: 'Personalized Sankalp worship for family milestones',
    descriptionHi:
      'यजमान के नाम, माता-पिता के नाम, गोत्र एवं शुभ मनोकामना के साथ नलखेड़ा मंदिर में अथवा घर पर की जाने वाली विशेष संकल्प पूजा।',
    descriptionEn:
      'Personalized prayer service performed with the devotee’s name, lineage, and gotra for auspicious occasions and gratitude.',
    significanceHi: 'जीवन के महत्वपूर्ण अवसरों पर ईश्वर व माँ की कृपा की प्रार्थना हेतु।',
    significanceEn: 'Invoking blessings on important personal and family milestones.',
    purposeHi: 'जन्मदिवस, वर्षगांठ, नवीन कार्य प्रारंभ या पारिवारिक शांति हेतु।',
    purposeEn: 'For birthdays, anniversaries, new beginnings, and family peace.',
    processStepsHi: [
      'नाम व गोत्र आधारित व्यक्तिगत संकल्प',
      'माँ का श्रृंगार व पूजन अर्पण',
      'संक्षिप्त हवन या दीप दान (इच्छानुसार)',
      'आरती एवं आशीर्वाद',
    ],
    processStepsEn: [
      'Individual Sankalp with name and gotra',
      'Deity adornment and offerings',
      'Optional brief Havan or Deep Daan',
      'Aarti and blessings',
    ],
    durationHi: 'लगभग 1 घंटा',
    durationEn: 'Approx. 1 Hour',
    samagriHi: 'पुष्प, नारियल, हल्दी, चुनरी एवं मिष्ठान',
    samagriEn: 'Flowers, coconut, turmeric, chunari & sweets',
    preparationHi: 'नाम व गोत्र विवरण पूर्व में साझा करें।',
    preparationEn: 'Please share devotee name and gotra details while sending your enquiry.',
    locations: ['temple', 'home', 'other'],
    pricing: { ...defaultPricing },
    faqs: [],
    badgeHi: 'संकल्प पूजा',
    badgeEn: 'Sankalp Puja',
    image: '/images/puja.png',
    isVisible: true,
    displayOrder: 6,
  },
  {
    slug: 'navagraha-shanti-puja',
    category: 'other',
    isSpecialAnushthan: false,
    titleHi: 'नवग्रह शांति पूजा',
    titleEn: 'Navagraha Shanti Puja',
    subtitleHi: 'वैदिक नवग्रह मंडल पूजन एवं समिधा हवन',
    subtitleEn: 'Vedic Navagraha Mandala worship & sacred wood havan',
    descriptionHi:
      'वैदिक परंपरा अनुसार नवग्रहों की अनुकूलता और पारिवारिक शांति के लिए नवग्रह मंडल की स्थापना, मंत्र पाठ और समिधा हवन किया जाता है।',
    descriptionEn:
      'Traditional Vedic worship of the nine planetary deities with mandala setup, chanting, and sacred Samidha offerings for peace and harmony.',
    significanceHi: 'पारिवारिक सौहार्द एवं जीवन में संतुलन की प्रार्थना हेतु।',
    significanceEn: 'Performed traditionally for balance, harmony, and peace at home.',
    purposeHi: 'शुभ कार्यों से पूर्व अथवा ग्रह शांति की परंपरागत आराधना हेतु।',
    purposeEn: 'Observed before auspicious events or as traditional peace worship.',
    processStepsHi: [
      'नवग्रह मंडल स्थापना व कलश पूजन',
      'नवग्रह स्तोत्र व वैदिक मंत्र पाठ',
      'नवग्रह समिधा से हवन आहुति',
      'पूर्णाहुति व आरती',
    ],
    processStepsEn: [
      'Navagraha Mandala and Kalash setup',
      'Recitation of traditional Navagraha prayers',
      'Havan with nine sacred woods (Samidha)',
      'Purnahuti and Aarti',
    ],
    durationHi: 'लगभग 2 से 2.5 घंटे',
    durationEn: 'Approx. 2 to 2.5 Hours',
    samagriHi: 'नवग्रह समिधा, नव धान्य, तिल, जौ, घी व पुष्प',
    samagriEn: 'Nine sacred woods, nine grains, sesame, barley, ghee & flowers',
    preparationHi: 'पूजा स्थान की स्वच्छता और प्रातःकालीन शुद्धि का ध्यान रखें।',
    preparationEn: 'Ensure the worship space is clean and attend after morning bath.',
    locations: ['temple', 'home', 'other'],
    pricing: { ...defaultPricing },
    faqs: [],
    badgeHi: 'वैदिक शांति',
    badgeEn: 'Vedic Shanti',
    image: '/images/havan.png',
    isVisible: true,
    displayOrder: 7,
  },
  {
    slug: 'griha-shanti-puja',
    category: 'other',
    isSpecialAnushthan: false,
    titleHi: 'गृह शांति पूजा',
    titleEn: 'Griha Shanti Puja',
    subtitleHi: 'नवीन गृह प्रवेश एवं घर में सुख-शांति हेतु वैदिक हवन',
    subtitleEn: 'Vedic worship & havan for home harmony and Griha Pravesh',
    descriptionHi:
      'नए घर में प्रवेश या घर के वातावरण में सकारात्मकता व पारिवारिक सुख-शांति के लिए घर पर आयोजित होने वाला वैदिक पूजन एवं वास्तु-शांति हवन।',
    descriptionEn:
      'Conducted at the devotee’s residence for Griha Pravesh or cultivating serene, positive, and auspicious energy in the household.',
    significanceHi: 'घर में शांति, सद्भाव और शुभता के वातावरण हेतु।',
    significanceEn: 'Blessing the home with harmony, warmth, and auspiciousness.',
    purposeHi: 'गृह प्रवेश अथवा वार्षिक पारिवारिक पूजा हेतु।',
    purposeEn: 'For housewarming or annual family peace rituals.',
    processStepsHi: [
      'स्वस्तिवाचन एवं गणेश-कलश पूजन',
      'वास्तु व गृह शांति मंत्र पाठ',
      'घर में पवित्र हवन एवं धूपन',
      'मंगल आरती व प्रसाद',
    ],
    processStepsEn: [
      'Swastivachana, Ganesh, and Kalash worship',
      'Vastu and household peace chants',
      'Sacred Havan at the residence',
      'Mangal Aarti and family prasad',
    ],
    durationHi: 'लगभग 2 से 3 घंटे',
    durationEn: 'Approx. 2 to 3 Hours',
    samagriHi: 'कलश, आम के पत्ते, नारियल, हल्दी, हवन सामग्री व शुद्ध घी',
    samagriEn: 'Kalash, mango leaves, coconut, turmeric, havan herbs & pure ghee',
    preparationHi: 'घर की साफ-सफाई कर मुख्य द्वार पर तोरण व रंगोली सजाएं।',
    preparationEn: 'Clean the home and optionally adorn the entrance with mango leaves.',
    locations: ['home', 'other'],
    pricing: { ...defaultPricing },
    faqs: [],
    badgeHi: 'होम विजिट सेवा',
    badgeEn: 'Home Visit',
    image: '/images/puja.png',
    isVisible: true,
    displayOrder: 8,
  },
  {
    slug: 'vishesh-yagya-havan',
    category: 'other',
    isSpecialAnushthan: true,
    titleHi: 'विशेष यज्ञ एवं हवन',
    titleEn: 'Special Yagya & Havan',
    subtitleHi: 'अवसर विशेष पर शास्त्रोक्त विधि से आयोजित यज्ञ',
    subtitleEn: 'Ceremonial Vedic Yagya for special religious occasions',
    descriptionHi:
      'धार्मिक उत्सवों, पारिवारिक मांगलिक अवसरों अथवा सामूहिक कल्याण प्रार्थना के लिए वैदिक आचार्यों के मार्गदर्शन में सम्पन्न होने वाला विशेष यज्ञ।',
    descriptionEn:
      'Structured Vedic Yagya performed for sacred festivals, auspicious family milestones, or collective devotional prayers.',
    significanceHi: 'यज्ञ संस्कृति के माध्यम से शुद्धि एवं आध्यात्मिक उन्नति हेतु।',
    significanceEn: 'Traditional Yagya observance for spiritual purity and grace.',
    purposeHi: 'सामुदायिक अथवा पारिवारिक विशेष यज्ञ आयोजन हेतु।',
    purposeEn: 'For special family or community Yagya ceremonies.',
    processStepsHi: [
      'यज्ञ वेदी निर्माण व अग्नि स्थापन',
      'देवता आवाहन एवं पूजन',
      'निर्धारित आहुतियों का समर्पण',
      'पूर्णाहुति एवं शांति पाठ',
    ],
    processStepsEn: [
      'Altar preparation and sacred fire invocation',
      'Deity worship and offerings',
      'Recitation with sacred oblations',
      'Purnahuti and Shanti Path',
    ],
    durationHi: '3 से 4 घंटे (आयोजन अनुसार)',
    durationEn: '3 to 4 Hours (as scheduled)',
    samagriHi: 'यज्ञ समिधा, घी, हविष्यान्न एवं पूजन सामग्री',
    samagriEn: 'Yagya samidha, ghee, havan herbs & puja essentials',
    preparationHi: 'स्थान एवं प्रतिभागियों की संख्या की जानकारी पूर्व में दें।',
    preparationEn: 'Please inform the venue details and participant count in advance.',
    locations: ['temple', 'home', 'other'],
    pricing: { ...defaultPricing },
    faqs: [],
    badgeHi: 'यज्ञ सेवा',
    badgeEn: 'Vedic Yagya',
    image: '/images/havan.png',
    isVisible: true,
    displayOrder: 9,
  },
];

export interface SeedArticle {
  slug: string;
  titleHi: string;
  titleEn: string;
  excerptHi: string;
  excerptEn: string;
  contentHi: string;
  contentEn: string;
  image: string;
  relatedServiceSlugs: string[];
  tags: string[];
  status: 'published' | 'draft';
  displayOrder: number;
}

export const DEFAULT_ARTICLES: SeedArticle[] = [
  {
    slug: 'who-is-maa-baglamukhi',
    titleHi: 'माँ बगलामुखी कौन हैं?',
    titleEn: 'Who is Maa Baglamukhi?',
    excerptHi: 'माँ बगलामुखी का पावन स्वरूप, नाम का अर्थ और पीताम्बरा रूप का आध्यात्मिक परिचय।',
    excerptEn: 'An introduction to Maa Baglamukhi, the meaning of Her sacred name, and Her radiant Pitambara form.',
    contentHi:
      'माँ बगलामुखी सनातन धर्म में आदिशक्ति माँ दुर्गा की पावन महाविद्याओं में से एक हैं। उन्हें "पीताम्बरा" भी कहा जाता है क्योंकि उनका प्रिय वर्ण स्वर्णिम पीला है।\n\n"बगला" शब्द संस्कृत के "वल्गा" शब्द से संबंधित माना जाता है, जिसका अर्थ होता है लगाम या नियंत्रण (स्तम्भन)। आध्यात्मिक दृष्टि से यह केवल बाह्य बाधाओं तक सीमित नहीं है, बल्कि साधक के मन में उठने वाले क्रोध, अहंकार, भ्रम और अस्थिरता को शांत कर बुद्धि को सत्य के मार्ग पर स्थिर करने का प्रतीक है।\n\nनलखेड़ा स्थित माँ बगलामुखी का मंदिर भारत के प्रमुख सिद्धपीठों में गिना जाता है, जहाँ प्रतिदिन दूर-दूर से श्रद्धालु दर्शन व पूजन हेतु आते हैं।',
    contentEn:
      'Maa Baglamukhi is one of the revered manifestations of Adi Shakti in Hindu tradition, widely known as "Maa Pitambara" due to Her golden-yellow radiance and sacred association with yellow offerings.\n\nThe name Bagla is traditionally linked to the Sanskrit root "Valga" (bridle or stillness). Spiritually, this symbolizes calming inner turbulence—such as anger, ego, and confusion—and anchoring the intellect in truth and righteousness.\n\nHer sacred shrine on the banks of the Lakhundar River in Nalkheda, Madhya Pradesh, is revered by devotees across India.',
    image: '/images/mata-rani-hero.png',
    relatedServiceSlugs: ['baglamukhi-pujan', 'pitambara-puja'],
    tags: ['Maa Baglamukhi', 'Pitambara', 'Siddhapeeth'],
    status: 'published',
    displayOrder: 1,
  },
  {
    slug: 'maa-baglamukhi-in-das-mahavidya',
    titleHi: 'दस महाविद्याओं में माँ बगलामुखी का स्थान',
    titleEn: 'Place of Maa Baglamukhi Among the Ten Mahavidyas',
    excerptHi: 'काली, तारा, त्रिपुरसुंदरी से लेकर दस महाविद्याओं में अष्टम महाविद्या माँ बगलामुखी का महत्व।',
    excerptEn: 'Understanding Maa Baglamukhi as the eighth Mahavidya in the sacred lineage of the Ten Mahavidyas.',
    contentHi:
      'शाक्त परंपरा में आदिशक्ति की दस प्रमुख विद्याएँ "दस महाविद्या" कहलाती हैं—काली, तारा, त्रिपुरसुंदरी, भुवनेश्वरी, छिन्नमस्ता, त्रिपुरभैरवी, धूमावती, बगलामुखी, मातंगी और कमला।\n\nइनमें माँ बगलामुखी को आठवीं महाविद्या का स्थान प्राप्त है। उन्हें ज्ञान, वाणी और सत्य के संरक्षण की अधिष्ठात्री देवी माना जाता है। परंपरा अनुसार दस महाविद्याओं की आराधना गुरु एवं विद्वान आचार्यों के मार्गदर्शन में सात्विक नियमपूर्वक की जाती है।',
    contentEn:
      'In the Shakta tradition, the Ten Mahavidyas represent ten profound facets of cosmic wisdom and divine feminine power: Kali, Tara, Tripura Sundari, Bhuvaneshvari, Chhinnamasta, Bhairavi, Dhumavati, Baglamukhi, Matangi, and Kamala.\n\nMaa Baglamukhi holds the eighth position among the Mahavidyas. She represents quiet spiritual strength, restraint over negativity, and devotion to truth.',
    image: '/images/mata-rani-hero.png',
    relatedServiceSlugs: ['baglamukhi-vishesh-anushthan', 'baglamukhi-mantra-jaap'],
    tags: ['Das Mahavidya', 'Spirituality'],
    status: 'published',
    displayOrder: 2,
  },
  {
    slug: 'religious-significance-of-maa-baglamukhi',
    titleHi: 'माँ बगलामुखी का धार्मिक महत्व',
    titleEn: 'Religious Significance of Maa Baglamukhi',
    excerptHi: 'सनातन आस्था में माँ बगलामुखी की उपासना का आध्यात्मिक और सांस्कृतिक महत्व।',
    excerptEn: 'Why devotees revere Maa Baglamukhi for clarity, courage, and righteous living.',
    contentHi:
      'माँ बगलामुखी की आराधना का मुख्य उद्देश्य साधक के भीतर धैर्य, विवेक और सत्यनिष्ठा का जागरण करना है। धार्मिक ग्रंथों में उन्हें वाणी और मन को शांत रखने वाली शक्ति के रूप में वर्णित किया गया है।\n\nश्रद्धालु जीवन के कठिन समय में मानसिक संबल, शांति और सही निर्णय लेने की क्षमता के लिए माँ के चरणों में प्रार्थना करते हैं। शुद्ध आचरण और निस्वार्थ भक्ति इस उपासना का मूल आधार है।',
    contentEn:
      'Worship of Maa Baglamukhi centers on awakening patience, discernment, and moral courage. Scriptures depict Her as calming restless speech and agitated thoughts so a devotee can walk the path of dharma.\n\nDevotees approach Her with humility during testing phases of life, praying for strength, clarity, and peace.',
    image: '/images/puja.png',
    relatedServiceSlugs: ['baglamukhi-pujan', 'vishesh-sankalp-puja'],
    tags: ['Significance', 'Dharma'],
    status: 'published',
    displayOrder: 3,
  },
  {
    slug: 'significance-of-nalkheda-temple',
    titleHi: 'नलखेड़ा माँ बगलामुखी मंदिर का महत्व',
    titleEn: 'Significance of Nalkheda Maa Baglamukhi Temple',
    excerptHi: 'लखुंदर नदी तट, त्रिशक्ति गर्भगृह और नलखेड़ा सिद्धपीठ की प्राचीन आस्था।',
    excerptEn: 'The heritage of Nalkheda Siddhapeeth on the Lakhundar riverbank and its Trishakti sanctum.',
    contentHi:
      'मध्य प्रदेश के आगर मालवा जिले में स्थित नलखेड़ा नगर लखुंदर नदी के किनारे बसा हुआ है। यहाँ स्थित माँ बगलामुखी मंदिर को अत्यंत प्राचीन एवं जाग्रत सिद्धपीठ माना जाता है।\n\nलोक आस्था एवं परंपरागत मान्यताओं के अनुसार, महाभारत काल में धर्मराज युधिष्ठिर ने यहाँ भगवान श्रीकृष्ण के मार्गदर्शन में उपासना की थी। मंदिर के गर्भगृह में माँ बगलामुखी के साथ भगवान हनुमान एवं भैरव जी भी विराजमान हैं तथा वर्षों से अखंड ज्योति प्रज्वलित है।',
    contentEn:
      'Located in Agar Malwa district of Madhya Pradesh along the Lakhundar River, Maa Baglamukhi Temple at Nalkheda is one of India’s deeply revered Shakti shrines.\n\nAccording to sacred tradition, during the Mahabharata period, Yudhishthira worshipped here upon Lord Krishna’s guidance. Inside the sanctum, Maa Baglamukhi is enshrined alongside Lord Hanuman and Lord Bhairav, illuminated by an Akhand Jyoti.',
    image: '/images/temple.png',
    relatedServiceSlugs: ['baglamukhi-vishesh-havan', 'baglamukhi-pujan'],
    tags: ['Nalkheda', 'History', 'Lakhundar'],
    status: 'published',
    displayOrder: 4,
  },
  {
    slug: 'what-is-baglamukhi-havan',
    titleHi: 'बगलामुखी हवन क्या होता है?',
    titleEn: 'What is Baglamukhi Havan?',
    excerptHi: 'माँ बगलामुखी हवन का स्वरूप, परंपरागत सामग्री और आध्यात्मिक भावना।',
    excerptEn: 'Understanding the Vedic fire ritual dedicated to Maa Baglamukhi and its traditional offerings.',
    contentHi:
      'हवन वैदिक सनातन परंपरा में ईश्वर के प्रति आहुति और समर्पण का पावन माध्यम है। माँ बगलामुखी हवन में शुद्ध गाय के घी, पीली सरसों, हल्दी, कमल गट्टा और अन्य पवित्र वनस्पतियों से अग्नि में आहुतियां दी जाती हैं।\n\nयह हवन नलखेड़ा मंदिर परिसर में अथवा भक्तों के घर पर विद्वान पंडित जी द्वारा संकल्प लेकर विधिपूर्वक सम्पन्न किया जाता है।',
    contentEn:
      'Havan is the Vedic fire ceremony of offering sacred oblations to the Divine. In Baglamukhi Havan, offerings typically include pure cow ghee, yellow mustard seeds, turmeric, lotus seeds, and traditional herbs.\n\nIt can be performed at Nalkheda Temple or at a devotee’s home under the guidance of a knowledgeable priest with proper Sankalp.',
    image: '/images/havan.png',
    relatedServiceSlugs: ['baglamukhi-vishesh-havan', 'vishesh-yagya-havan'],
    tags: ['Havan', 'Vedic Ritual'],
    status: 'published',
    displayOrder: 5,
  },
  {
    slug: 'general-vidhi-of-baglamukhi-pujan',
    titleHi: 'बगलामुखी पूजन की सामान्य विधि',
    titleEn: 'General Procedure of Baglamukhi Pujan',
    excerptHi: 'संकल्प से लेकर आरती तक माँ पीताम्बरा पूजन के प्रमुख चरण।',
    excerptEn: 'An overview of the respectful stages of Maa Pitambara worship from Sankalp to Aarti.',
    contentHi:
      'किसी भी वैदिक पूजन की शुरुआत शुद्धि, आसन और संकल्प से होती है। बगलामुखी पूजन में सर्वप्रथम गणेश जी और कलश की स्थापना कर पूजा का संकल्प लिया जाता है।\n\nइसके बाद माँ को पीले पुष्प, हल्दी, पीली चुनरी, धूप-दीप और नैवेद्य अर्पित किए जाते हैं। अंत में आरती और क्षमा प्रार्थना के साथ पूजा सम्पन्न होती है। विस्तृत शास्त्रीय विधि हमेशा योग्य पंडित जी की देखरेख में ही की जाती है।',
    contentEn:
      'Every traditional Vedic puja begins with inner purification and Sankalp. In Baglamukhi Pujan, Lord Ganesha and the sacred Kalash are invoked first, followed by offerings of yellow marigolds, turmeric, yellow chunari, incense, diya, and prasad.\n\nThe ceremony concludes with Aarti and prayer for peace. Detailed ritual steps are always guided by an experienced priest.',
    image: '/images/puja.png',
    relatedServiceSlugs: ['baglamukhi-pujan', 'pitambara-puja'],
    tags: ['Puja Vidhi', 'Devotion'],
    status: 'published',
    displayOrder: 6,
  },
  {
    slug: 'about-baglamukhi-mantra-jaap',
    titleHi: 'बगलामुखी मंत्र जाप की जानकारी',
    titleEn: 'Information on Baglamukhi Mantra Jaap',
    excerptHi: 'मंत्र जाप में शुद्धता, सात्विक नियम और आचार्यों के मार्गदर्शन का महत्व।',
    excerptEn: 'Why purity, sattvic discipline, and priest guidance matter in Mantra Jaap.',
    contentHi:
      'मंत्र जाप केवल शब्दों का दोहराव नहीं, बल्कि मन को एकाग्र कर ईश्वर से जुड़ने की साधना है। पारंपरिक मान्यताओं के अनुसार बगलामुखी मंत्र जाप में उच्चारण की शुद्धता, शांत वातावरण और सात्विक जीवनशैली का विशेष ध्यान रखा जाता है।\n\nसाधना या विशेष जप अनुष्ठान आरंभ करने से पूर्व योग्य पंडित जी से उचित मार्गदर्शन लेना श्रेयस्कर माना जाता है।',
    contentEn:
      'Mantra Jaap is a meditative spiritual practice aimed at focusing the mind on the Divine. In traditional practice, clarity of pronunciation, a calm setting, and sattvic conduct are considered essential.\n\nDevotees seeking structured mantra recitation are advised to consult a learned priest for proper guidance.',
    image: '/images/mata-rani-hero.png',
    relatedServiceSlugs: ['baglamukhi-mantra-jaap'],
    tags: ['Mantra Jaap', 'Sadhana'],
    status: 'published',
    displayOrder: 7,
  },
  {
    slug: 'how-baglamukhi-anushthan-is-performed',
    titleHi: 'बगलामुखी अनुष्ठान कैसे होता है?',
    titleEn: 'How is Baglamukhi Anushthan Performed?',
    excerptHi: 'अनुष्ठान के नियम, समय निर्धारण, जाप और पूर्णाहुति हवन की प्रक्रिया।',
    excerptEn: 'Understanding the structure of a multi-day Anushthan from preparation to Purnahuti.',
    contentHi:
      'अनुष्ठान का अर्थ होता है किसी निश्चित अवधि तक नियमपूर्वक की जाने वाली साधना। इसमें पहले दिन यजमान के नाम व गोत्र से संकल्प लेकर निर्धारित दिनों तक प्रतिदिन पूजा, पाठ व जाप किया जाता है।\n\nअनुष्ठान के अंतिम दिन दशांश हवन एवं पूर्णाहुति के साथ कन्या पूजन या प्रसाद वितरण कर अनुष्ठान पूर्ण किया जाता है।',
    contentEn:
      'An Anushthan refers to a disciplined spiritual observance carried out over a set number of days. It starts with a formal Sankalp in the devotee’s name and gotra, followed by daily worship and recitations.\n\nOn the final day, Dashansh Havan and Purnahuti conclude the ceremony respectfully.',
    image: '/images/temple.png',
    relatedServiceSlugs: ['baglamukhi-vishesh-anushthan'],
    tags: ['Anushthan', 'Rituals'],
    status: 'published',
    displayOrder: 8,
  },
  {
    slug: 'significance-of-yellow-color-in-puja',
    titleHi: 'पूजा में पीले रंग का धार्मिक महत्व',
    titleEn: 'Religious Significance of Yellow Color in Puja',
    excerptHi: 'माँ पीताम्बरा की पूजा में पीले वस्त्र, हल्दी, पीले फूल और बेसन भोग का कारण।',
    excerptEn: 'Why yellow attire, turmeric, marigolds, and yellow offerings hold special meaning.',
    contentHi:
      'भारतीय संस्कृति में पीला रंग सूर्य के तेज, ज्ञान, शुचिता और शुभत्व का प्रतीक माना गया है। माँ बगलामुखी का एक प्रमुख नाम "पीताम्बरा" है—अर्थात् जो पीले वस्त्र धारण करती हैं।\n\nइसी भक्ति भावना से पूजन में पीले गेंदे या कनेर के फूल, हल्दी की गांठें, पीली सरसों, पीली चुनरी और बेसन के लड्डू अर्पित किए जाते हैं।',
    contentEn:
      'In Indian spiritual tradition, yellow represents wisdom, sunlight, purity, and auspiciousness. Maa Baglamukhi is lovingly addressed as "Pitambara"—the Goddess adorned in golden-yellow.\n\nHence devotees wear yellow garments and offer marigold blossoms, turmeric roots, yellow mustard, and besan sweets during Her worship.',
    image: '/images/puja.png',
    relatedServiceSlugs: ['pitambara-puja', 'baglamukhi-pujan'],
    tags: ['Pitambara', 'Yellow Color'],
    status: 'published',
    displayOrder: 9,
  },
  {
    slug: 'essential-samagri-for-puja-havan',
    titleHi: 'पूजा के लिए आवश्यक सामग्री',
    titleEn: 'Essential Samagri for Puja & Havan',
    excerptHi: 'माँ बगलामुखी पूजन एवं हवन में उपयोग होने वाली प्रमुख पारंपरिक सामग्रियों की सूची।',
    excerptEn: 'An overview of traditional items typically used in Maa Baglamukhi worship and Havan.',
    contentHi:
      'सामान्य पूजन व हवन में स्वच्छ जल, कलश, नारियल, हल्दी, रोली, अक्षत, पीले पुष्प, पीली चुनरी, पीली सरसों, शुद्ध घी, धूप-दीप एवं हवन समिधा उपयोग की जाती है।\n\nयदि आप मंदिर में या घर पर पंडित जी के माध्यम से पूजा आयोजित करा रहे हैं, तो सामग्री की पूरी सूची बुकिंग पुष्टि के समय पंडित जी द्वारा बता दी जाती है।',
    contentEn:
      'Common items used include a sacred kalash, coconut, turmeric, kumkum, akshat, yellow flowers, yellow chunari, yellow mustard, pure cow ghee, incense, lamp, and havan herbs.\n\nWhen booking with Pandit Ji for temple or home rituals, exact samagri guidance is shared during confirmation.',
    image: '/images/havan.png',
    relatedServiceSlugs: ['baglamukhi-vishesh-havan', 'griha-shanti-puja'],
    tags: ['Samagri', 'Preparation'],
    status: 'published',
    displayOrder: 10,
  },
  {
    slug: 'puja-on-special-religious-occasions',
    titleHi: 'विशेष धार्मिक अवसरों पर पूजा',
    titleEn: 'Worship on Special Religious Occasions',
    excerptHi: 'नवरात्रि, माँ बगलामुखी जयंती, गुप्त नवरात्रि व गुरु पूर्णिमा पर पूजन का महत्व।',
    excerptEn: 'Observing prayers during Navratri, Maa Baglamukhi Jayanti, and Guru Purnima.',
    contentHi:
      'चैत्र नवरात्रि, शारदीय नवरात्रि, वैशाख शुक्ल अष्टमी (माँ बगलामुखी जयंती) एवं गुप्त नवरात्रि को मंदिर में विशेष भक्तिमय वातावरण रहता है।\n\nपर्व के दिनों में भक्त बड़ी संख्या में दर्शन व हवन हेतु आते हैं। इन तिथियों पर पूजा हेतु समय से पूर्व enquiry भेजना सुविधाजनक रहता है।',
    contentEn:
      'Chaitra Navratri, Sharadiya Navratri, Vaishakha Shukla Ashtami (Maa Baglamukhi Jayanti), and Gupt Navratri are observed with deep devotion at Nalkheda.\n\nBecause pilgrim attendance is high during festivals, submitting a prior booking enquiry helps coordinate timings smoothly.',
    image: '/images/temple.png',
    relatedServiceSlugs: ['baglamukhi-vishesh-anushthan', 'vishesh-yagya-havan'],
    tags: ['Festivals', 'Navratri', 'Jayanti'],
    status: 'published',
    displayOrder: 11,
  },
  {
    slug: 'devotee-guidelines-before-havan',
    titleHi: 'हवन से पहले भक्तों को क्या जानकारी होनी चाहिए?',
    titleEn: 'What Devotees Should Know Before a Havan',
    excerptHi: 'संकल्प विवरण, वेशभूषा, सात्विक नियम एवं समय समन्वय की उपयोगी जानकारी।',
    excerptEn: 'Practical and spiritual preparation tips before attending or hosting a Havan.',
    contentHi:
      'हवन में सम्मिलित होने से पूर्व यजमान को अपना नाम, गोत्र, तिथि और स्थान की पुष्टि पंडित जी से कर लेनी चाहिए। पूजा वाले दिन सात्विक भोजन, स्वच्छ वस्त्र (अधिमानतः पीले) तथा शांत चित्त रखना उत्तम होता है।\n\nयदि हवन आपके घर पर आयोजित है, तो हवादार व स्वच्छ पूजा स्थान पहले से तैयार रखें।',
    contentEn:
      'Before a Havan, confirm the date, time, and your name/gotra details with Pandit Ji. On the day of the ceremony, bathe early, wear clean traditional clothes (preferably yellow), and maintain a calm, sattvic mindset.\n\nFor home-visit Havans, prepare a clean, well-ventilated space for the altar and fire ritual.',
    image: '/images/havan.png',
    relatedServiceSlugs: ['baglamukhi-vishesh-havan', 'griha-shanti-puja'],
    tags: ['Guidelines', 'Preparation'],
    status: 'published',
    displayOrder: 12,
  },
];

export const DEFAULT_FAQS = [
  {
    category: 'Puja & Havan',
    questionHi: 'माँ बगलामुखी हवन क्या होता है?',
    questionEn: 'What is Maa Baglamukhi Havan?',
    answerHi:
      'माँ बगलामुखी हवन एक पारंपरिक वैदिक अग्नि-अनुष्ठान है जिसमें यजमान के नाम व गोत्र से संकल्प लेकर पीली सरसों, हल्दी, शुद्ध घी एवं पवित्र हवन सामग्री की आहुतियों के साथ माँ पीताम्बरा की आराधना की जाती है।',
    answerEn:
      'Maa Baglamukhi Havan is a traditional Vedic fire ritual performed with Sankalp using yellow mustard seeds, turmeric, pure ghee, and sacred herbs in devotion to Maa Pitambara.',
    isApproved: true,
    displayOrder: 1,
  },
  {
    category: 'Puja & Havan',
    questionHi: 'माँ बगलामुखी की पूजा क्यों की जाती है?',
    questionEn: 'Why is Maa Baglamukhi worshipped?',
    answerHi:
      'भक्तगण मानसिक शांति, धैर्य, बुद्धि की स्पष्टता, पारिवारिक सद्भाव और जीवन की कठिनाइयों का सामना करने हेतु आध्यात्मिक संबल की प्रार्थना के साथ माँ बगलामुखी की पूजा करते हैं।',
    answerEn:
      'Devotees worship Maa Baglamukhi with faith to pray for mental peace, inner strength, clarity of thought, and spiritual grace during life’s challenges.',
    isApproved: true,
    displayOrder: 2,
  },
  {
    category: 'Booking',
    questionHi: 'हवन की बुकिंग कैसे करें?',
    questionEn: 'How can I submit a Havan booking enquiry?',
    answerHi:
      'आप वेबसाइट के "हवन बुकिंग" फॉर्म में सेवा, स्थान (मंदिर या घर), तिथि और संपर्क विवरण भरकर enquiry भेज सकते हैं। इसके बाद पंडित जी आपसे चर्चा कर उपलब्धता व समय की पुष्टि करेंगे।',
    answerEn:
      'You can submit an enquiry through our Havan Booking form by choosing the ritual, location (temple or home), preferred date, and contact details. Pandit Ji will then contact you to confirm availability and timing.',
    isApproved: true,
    displayOrder: 3,
  },
  {
    category: 'Location',
    questionHi: 'क्या मंदिर में हवन करवाया जा सकता है?',
    questionEn: 'Can Havan be arranged at Nalkheda Temple?',
    answerHi:
      'जी हाँ, नलखेड़ा स्थित माँ बगलामुखी मंदिर में हवन एवं पूजन हेतु आप बुकिंग enquiry भेज सकते हैं। समय और व्यवस्था पंडित जी की उपलब्धता एवं मंदिर के नियमों के अनुसार सुनिश्चित की जाती है।',
    answerEn:
      'Yes, you can submit an enquiry for Havan and Pujan at Maa Baglamukhi Temple, Nalkheda, arranged according to Pandit Ji’s availability and temple guidelines.',
    isApproved: true,
    displayOrder: 4,
  },
  {
    category: 'Home Visit',
    questionHi: 'क्या घर पर हवन की सुविधा है?',
    questionEn: 'Is home-visit Havan available?',
    answerHi:
      'जी हाँ, भक्त अपने घर पर पूजा या हवन के लिए होम-विजिट enquiry भेज सकते हैं। घर पर आयोजन पंडित जी की उपलब्धता, शहर/स्थान की दूरी और पूर्व स्वीकृति पर निर्भर करता है।',
    answerEn:
      'Yes, devotees can request home-visit Puja or Havan. All home visits are scheduled subject to Pandit Ji’s availability, travel distance, and prior approval.',
    isApproved: true,
    displayOrder: 5,
  },
  {
    category: 'Rituals',
    questionHi: 'हवन में कितना समय लगता है?',
    questionEn: 'How long does a Havan usually take?',
    answerHi:
      'सामान्य विशेष हवन में लगभग 2 से 3 घंटे का समय लगता है। विस्तृत अनुष्ठान या विशेष संकल्प पूजा की अवधि विधि के अनुसार अलग हो सकती है, जिसकी जानकारी पंडित जी पहले ही दे देते हैं।',
    answerEn:
      'A standard special Havan typically takes around 2 to 3 hours, while extended Anushthans depend on the specific ritual scope confirmed beforehand by Pandit Ji.',
    isApproved: true,
    displayOrder: 6,
  },
  {
    category: 'Rituals',
    questionHi: 'पूजा के लिए क्या सामग्री चाहिए?',
    questionEn: 'What materials (Samagri) are required for the Puja?',
    answerHi:
      'माँ बगलामुखी पूजन में मुख्य रूप से पीले वस्त्र, पीले पुष्प, हल्दी, पीली सरसों, शुद्ध घी, नारियल और बेसन नैवेद्य का उपयोग होता है। पूरी सूची बुकिंग चर्चा के समय साझा की जाती है।',
    answerEn:
      'Typical offerings include yellow garments, yellow flowers, turmeric, yellow mustard, pure cow ghee, coconut, and besan sweets. A complete checklist is shared during confirmation.',
    isApproved: true,
    displayOrder: 7,
  },
  {
    category: 'Booking',
    questionHi: 'पूजा की तारीख कैसे तय होगी?',
    questionEn: 'How is the Puja date finalized?',
    answerHi:
      'Enquiry भेजने के बाद कोई भी बुकिंग स्वतः पक्की नहीं होती। पंडित जी आपसे फोन या WhatsApp पर बात करके शुभ मुहूर्त और अपनी उपलब्धता देखकर तारीख निश्चित करते हैं।',
    answerEn:
      'Bookings are not auto-confirmed upon enquiry submission. Pandit Ji personally reviews availability and auspicious timings with you before confirming the final date.',
    isApproved: true,
    displayOrder: 8,
  },
  {
    category: 'Booking',
    questionHi: 'क्या पहले से advance booking करनी होगी?',
    questionEn: 'Is advance enquiry recommended?',
    answerHi:
      'जी हाँ, विशेष रूप से नवरात्रि, अष्टमी या सप्ताहांत तथा होम-विजिट पूजा के लिए कुछ दिन पहले enquiry भेजना उचित रहता है ताकि समय और सामग्री की समुचित व्यवस्था हो सके।',
    answerEn:
      'Yes, submitting an enquiry in advance—especially for weekends, Ashtami, Navratri, or home visits—helps ensure smooth scheduling and preparation.',
    isApproved: true,
    displayOrder: 9,
  },
  {
    category: 'Pricing',
    questionHi: 'पूजा का शुल्क कैसे पता करें?',
    questionEn: 'How can I know the charges / Dakshina for a Puja?',
    answerHi:
      'प्रत्येक पूजा, सामग्री और स्थान (मंदिर या अन्य शहर) की आवश्यकता अलग होती है। आप enquiry भेजकर या WhatsApp/फोन पर पंडित जी से सीधे स्पष्ट जानकारी प्राप्त कर सकते हैं।',
    answerEn:
      'Charges vary depending on the ritual, samagri requirements, and location (temple vs. home visit). Please submit an enquiry or contact Pandit Ji directly for transparent details.',
    isApproved: true,
    displayOrder: 10,
  },
  {
    category: 'Home Visit',
    questionHi: 'क्या दूसरे शहरों में भी पूजा करवाई जा सकती है?',
    questionEn: 'Can Pandit Ji perform Puja in other cities?',
    answerHi:
      'अन्य शहरों या स्थानों के लिए आप बुकिंग फॉर्म में पूरा पता और शहर भरकर अनुरोध भेज सकते हैं। यात्रा व्यवस्था, तिथि एवं उपलब्धता के आधार पर पंडित जी इसकी स्वीकृति प्रदान करते हैं।',
    answerEn:
      'You may submit an enquiry with your city and full address under the "Other Location" option. Approval depends on Pandit Ji’s schedule and travel feasibility.',
    isApproved: true,
    displayOrder: 11,
  },
];

export const DEFAULT_GALLERY_ITEMS = [
  {
    titleHi: 'माँ बगलामुखी पीताम्बरा दिव्य कला दर्शन',
    titleEn: 'Maa Baglamukhi Pitambara Devotional Artwork',
    captionHi: 'भक्तिमय चित्रण (प्रतीकात्मक कलाकृति — वास्तविक मंदिर छायाचित्र एडमिन द्वारा अपलोड किए जा सकते हैं)',
    captionEn: 'Devotional Illustration (Representative artwork — authentic temple photos can be uploaded via Admin)',
    category: 'darshan' as const,
    mediaType: 'image' as const,
    url: '/images/mata-rani-hero.png',
    thumbnailUrl: '/images/mata-rani-hero.png',
    isAuthenticPhoto: false,
    isVisible: true,
    displayOrder: 1,
  },
  {
    titleHi: 'नलखेड़ा मंदिर एवं लखुंदर तट दृश्य (चित्रण)',
    titleEn: 'Nalkheda Temple & Lakhundar Riverbank (Artwork)',
    captionHi: 'मंदिर वास्तुकला का भक्तिमय चित्रण',
    captionEn: 'Devotional architectural illustration of the riverside shrine',
    category: 'temple' as const,
    mediaType: 'image' as const,
    url: '/images/temple.png',
    thumbnailUrl: '/images/temple.png',
    isAuthenticPhoto: false,
    isVisible: true,
    displayOrder: 2,
  },
  {
    titleHi: 'वैदिक हवन कुंड एवं आहुति (चित्रण)',
    titleEn: 'Sacred Vedic Havan Kund (Illustration)',
    captionHi: 'पीली सरसों, हल्दी व शुद्ध घी से हवन विधान का प्रतीकात्मक दृश्य',
    captionEn: 'Representative illustration of Vedic Havan offerings',
    category: 'havan' as const,
    mediaType: 'image' as const,
    url: '/images/havan.png',
    thumbnailUrl: '/images/havan.png',
    isAuthenticPhoto: false,
    isVisible: true,
    displayOrder: 3,
  },
  {
    titleHi: 'पीताम्बरा षोडशोपचार पूजन थाली (चित्रण)',
    titleEn: 'Pitambara Puja Thali & Offerings (Illustration)',
    captionHi: 'पीले गेंदे के पुष्प, हल्दी, चुनरी एवं बेसन प्रसाद का प्रतीकात्मक चित्रण',
    captionEn: 'Devotional artwork of yellow marigold, turmeric, and chunari offerings',
    category: 'pujan' as const,
    mediaType: 'image' as const,
    url: '/images/puja.png',
    thumbnailUrl: '/images/puja.png',
    isAuthenticPhoto: false,
    isVisible: true,
    displayOrder: 4,
  },
];
