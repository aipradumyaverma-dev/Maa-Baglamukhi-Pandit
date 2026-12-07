export interface PujaService {
  id: string;
  slug: string;
  titleHi: string;
  titleEn: string;
  subtitleHi: string;
  subtitleEn: string;
  descriptionHi: string;
  descriptionEn: string;
  significanceHi: string;
  significanceEn: string;
  durationHi: string;
  durationEn: string;
  samagriHi: string;
  samagriEn: string;
  badgeHi: string;
  badgeEn: string;
  image: string;
}

export interface TempleTiming {
  nameHi: string;
  nameEn: string;
  time: string;
  type: 'aarti' | 'darshan' | 'bhog' | 'closing';
  descriptionHi: string;
  descriptionEn: string;
}

export interface Festival {
  titleHi: string;
  titleEn: string;
  monthHi: string;
  monthEn: string;
  descriptionHi: string;
  descriptionEn: string;
  importanceHi: string;
  importanceEn: string;
  image: string;
}

export interface FAQItem {
  questionHi: string;
  questionEn: string;
  answerHi: string;
  answerEn: string;
  category: string;
}

export const TEMPLE_DATA = {
  nameHi: 'श्री माँ बगलामुखी माता मंदिर',
  nameEn: 'Shri Maa Baglamukhi Mata Temple',
  taglineHi: 'आस्था, शक्ति, साधना और भक्ति का पावन धाम',
  taglineEn: 'The Sacred Abode of Faith, Divine Power, Sadhana & Devotion',
  mantra: '॥ ॐ ह्लीं बगलामुख्यै सर्वदुष्टानां वाचं मुखं पदं स्तम्भय जिह्वां कीलय बुद्धिं विनाशय ह्लीं ॐ स्वाहा ॥',
  locationHi: 'नलखेड़ा, जिला आगर मालवा, मध्य प्रदेश, भारत',
  locationEn: 'Nalkheda, District Agar Malwa, Madhya Pradesh, India',
  pinCode: '465445',
  river: 'लखुंदर नदी (Lakhundar River)',
  phone: process.env.NEXT_PUBLIC_TEMPLE_PHONE || '+917470672478',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '917470672478',
  email: 'darshan@baglamukhinalkheda.org',
  googleMapsUrl: 'https://maps.google.com/?q=Maa+Baglamukhi+Temple+Nalkheda',
  googleMapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3654.492589083162!2d76.2235941753331!3d23.836622478611116!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39634e2802cf126f%3A0xe54ca9a10ce3bc23!2sMaa%20Baglamukhi%20Temple%20Nalkheda!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',

  stats: [
    { labelHi: 'महाभारत कालीन', labelEn: 'Mahabharata Era', valHi: 'पावन सिद्धपीठ', valEn: 'Ancient Siddhapeeth' },
    { labelHi: 'अखण्ड ज्योति', labelEn: 'Akhand Jyoti', valHi: 'अविराम प्रज्वलित', valEn: 'Ever-Burning Flame' },
    { labelHi: 'दैनिक हवन एवं साधना', labelEn: 'Daily Rituals', valHi: 'वैदिक विधान', valEn: 'Vedic Protocols' },
    { labelHi: 'पवित्र संगम', labelEn: 'Sacred Riverbank', valHi: 'लखुंदर तट', valEn: 'Lakhundar River' },
  ],

  historySummaryHi: 'मध्य प्रदेश के आगर मालवा जिले में लखुंदर नदी के तट पर स्थित माँ बगलामुखी का यह मंदिर विश्वप्रसिद्ध तांत्रिक एवं वैदिक सिद्धपीठ है। धार्मिक मान्यतानुसार, महाभारत काल में भगवान श्रीकृष्ण के निर्देश पर धर्मराज युधिष्ठिर ने कौरवों पर विजय प्राप्त करने हेतु यहाँ माँ बगलामुखी की कठोर तपस्या व अनुष्ठान किया था। गर्भगृह में माँ बगलामुखी के साथ त्रिशक्ति रूप में भगवान हनुमान एवं भैरव जी की प्रतिमाएं विराजमान हैं और सदियों से अखंड ज्योति प्रज्वलित है।',
  historySummaryEn: 'Situated on the serene banks of the sacred Lakhundar River in Agar Malwa district, Madhya Pradesh, Shri Maa Baglamukhi Temple is one of India\'s most revered Tantric and Vedic Siddhapeeths. According to sacred tradition, during the Mahabharata era, upon Lord Krishna\'s guidance, Dharmaraj Yudhishthira performed intense penance and anushthan here to overcome adverse forces. The sanctum sanctorum houses the divine Trishakti—Maa Baglamukhi along with Lord Hanuman and Lord Bhairav—with an eternal sacred flame (Akhand Jyoti) burning continuously for centuries.',

  deitySignificanceHi: 'माँ बगलामुखी दस महाविद्याओं में आठवीं महाविद्या हैं, जिन्हें "पीताम्बरा" भी कहा जाता है। माँ का वर्ण स्वर्णिम पीत है और उन्हें पीला रंग अत्यंत प्रिय है। माता के पूजन में पीले वस्त्र, पीले पुष्प (गेंदा, कनेर), हल्दी की गांठें और पीले मिष्ठान का प्रयोग किया जाता है। माँ वाणी, बुद्धि, स्तम्भन और विजय की अधिष्ठात्री देवी हैं, जो अपने साधक के अंतर्मन व बाह्य जीवन के समस्त संकटों, शत्रुओं और नकारात्मक ऊर्जा का निवारण करती हैं।',
  deitySignificanceEn: 'Maa Baglamukhi is the eighth of the Ten Mahavidyas, reverently known as "Pitambara" due to Her golden-yellow radiance and affection for the color yellow. Devotees offer yellow garments, marigold and yellow oleander blossoms, turmeric roots, and golden sweets. She is the presiding goddess of speech, intellect, paralysis of malevolent forces, and righteous victory, shielding Her sincere devotees from obstacles, disputes, and negative energies.',

  timings: [
    {
      nameHi: 'प्रातः मंगला आरती',
      nameEn: 'Mangala Aarti',
      time: '05:30 AM',
      type: 'aarti',
      descriptionHi: 'प्रातःकालीन प्रथम आरती एवं माँ का पावन अभिषेक',
      descriptionEn: 'First dawn aarti and sacred abhishek of Maa'
    },
    {
      nameHi: 'प्रातः सामान्य दर्शन',
      nameEn: 'Morning Darshan',
      time: '06:00 AM - 12:30 PM',
      type: 'darshan',
      descriptionHi: 'भक्तों हेतु अनवरत दर्शन एवं व्यक्तिगत पूजन',
      descriptionEn: 'Continuous darshan and individual prayers'
    },
    {
      nameHi: 'दोपहर राजभोग एवं कपाट विश्राम',
      nameEn: 'Afternoon Bhog & Rest',
      time: '12:30 PM - 01:30 PM',
      type: 'bhog',
      descriptionHi: 'माँ को भोग अर्पण एवं अल्पकालीन कपाट विश्राम',
      descriptionEn: 'Sacred food offering to the deity & brief sanctum rest'
    },
    {
      nameHi: 'अपराह्न एवं संध्या दर्शन',
      nameEn: 'Afternoon & Evening Darshan',
      time: '01:30 PM - 07:30 PM',
      type: 'darshan',
      descriptionHi: 'संध्याकालीन दर्शन एवं हवन परिक्रमा',
      descriptionEn: 'Afternoon darshan and havan circumambulation'
    },
    {
      nameHi: 'संध्या महा आरती',
      nameEn: 'Evening Maha Aarti',
      time: '07:30 PM - 08:30 PM',
      type: 'aarti',
      descriptionHi: 'भव्य शंखध्वनि, ढोल-नगाड़ों के साथ दैनिक महा आरती',
      descriptionEn: 'Grand daily aarti with conch shells and sacred drums'
    },
    {
      nameHi: 'शयन आरती एवं कपाट बंद',
      nameEn: 'Shayan Aarti & Temple Closing',
      time: '10:00 PM',
      type: 'closing',
      descriptionHi: 'रात्रि अंतिम आरती के उपरांत मंदिर के कपाट बंद',
      descriptionEn: 'Final night aarti and sanctum closure'
    }
  ] as TempleTiming[],

  pujaServices: [
    {
      id: 'baglamukhi-vishesh-havan',
      slug: 'baglamukhi-vishesh-havan',
      titleHi: 'माँ बगलामुखी विशेष हवन',
      titleEn: 'Maa Baglamukhi Special Havan',
      subtitleHi: 'परंपरागत वैदिक एवं तंत्रोक्त विधि से सम्पन्न',
      subtitleEn: 'Conducted with authentic Vedic & Tantrokta procedures',
      descriptionHi: 'नलखेड़ा स्थित मंदिर की पावन हवनशाला में पीली सरसों, कमल गट्टा, हल्दी, गिलोय और विशेष हविष्यान्न की आहुतियों के साथ सम्पन्न होने वाला महाहवन। यह हवन जीवन में आने वाले अप्रत्याशित अवरोधों को दूर कर शांति व सफलता प्रदान करता है।',
      descriptionEn: 'Sacred fire ritual performed in the temple\'s consecrated havan shala using yellow mustard seeds, lotus seeds, turmeric roots, and sacred medicinal samagri for dispelling obstacles and invoking divine grace.',
      significanceHi: 'समस्त कार्यों में सफलता, सुरक्षा कवच एवं मानसिक शांति हेतु।',
      significanceEn: 'For triumph in righteous endeavors, spiritual protection, and inner clarity.',
      durationHi: 'लगभग 2 से 3 घंटे',
      durationEn: 'Approx. 2 to 3 Hours',
      samagriHi: 'पीत वस्त्र, पीली सरसों, हल्दी, शहद, शुद्ध घी, कमल गट्टा एवं वैदिक हवन सामग्री',
      samagriEn: 'Yellow garments, yellow mustard, turmeric, pure ghee, lotus seeds & Vedic herbs',
      badgeHi: 'सर्वाधिक लोकप्रिय',
      badgeEn: 'Most Revered',
      image: '/images/havan.png'
    },
    {
      id: 'shatru-badha-nivaran',
      slug: 'shatru-badha-nivaran',
      titleHi: 'शत्रु बाधा निवारण एवं विजय अनुष्ठान',
      titleEn: 'Shatru Badha Nivaran & Victory Ritual',
      subtitleHi: 'मुकदमा, विवाद एवं गुप्त षड्यंत्र शांति हेतु',
      subtitleEn: 'For protection in disputes, legal matters & hidden obstacles',
      descriptionHi: 'माँ बगलामुखी स्तम्भन शक्ति की अधिष्ठात्री हैं। यह विशेष अनुष्ठान विद्वान वैदिक आचार्यों द्वारा यजमान के नाम व गोत्र से संकल्प लेकर किया जाता है, जिससे अन्यायपूर्ण विरोध व शत्रुता का शमन होता है।',
      descriptionEn: 'Maa Baglamukhi governs the power of stambhana (neutralizing hostility). Performed with individual gotra sankalp to neutralize unfair adversarial disputes and bring legal and personal peace.',
      significanceHi: 'न्यायालयीन प्रकरणों, व्यापारिक प्रतिस्पर्द्धा और अकारण शत्रुता से सुरक्षा।',
      significanceEn: 'Protection in prolonged court cases, business enmities, and unwarranted opposition.',
      durationHi: 'विशेष अनुष्ठान (3 से 5 घंटे अथवा बहुदिवसीय)',
      durationEn: 'Special Anushthan (3-5 Hours or Multi-day)',
      samagriHi: 'माँ बगलामुखी विशेष तंत्रोक्त सामग्री एवं 36,000 / 1,25,000 जाप विधान',
      samagriEn: 'Specific tantrokta dravya and prescribed Vedic mantra japa count',
      badgeHi: 'विशिष्ट अनुष्ठान',
      badgeEn: 'Special Anushthan',
      image: '/images/puja.png'
    },
    {
      id: 'navratri-maha-anushthan',
      slug: 'navratri-maha-anushthan',
      titleHi: 'नवरात्रि महा अनुष्ठान एवं घटस्थापना',
      titleEn: 'Navratri Maha Anushthan & Ghatasthapana',
      subtitleHi: 'चैत्र एवं शारदीय नवरात्रि में 9 दिवसीय अखण्ड साधना',
      subtitleEn: '9-Day sacred sadhana during Chaitra & Sharadiya Navratri',
      descriptionHi: 'नवरात्रि के नौ पावन दिनों में नित्य चंडी पाठ, माँ बगलामुखी मूल मंत्र जाप, अखंड ज्योति पूजन और कन्या पूजन सहित नवमी तिथि को महायज्ञ की पूर्णाहूति का विधान।',
      descriptionEn: 'Continuous 9-day anushthan featuring daily Chandi path, Baglamukhi mool mantra recitation, Akhand Jyoti aradhana, Kanya Pujan, and grand purnahuti on Navami.',
      significanceHi: 'कुल वृद्धि, आध्यात्मिक उन्नति, परिवार कल्याण और सम्पूर्ण समृद्धि।',
      significanceEn: 'Family well-being, spiritual elevation, and all-round divine auspiciousness.',
      durationHi: '9 पावन दिवस (प्रतिदिन निर्धारित समय)',
      durationEn: '9 Auspicious Days',
      samagriHi: 'अखण्ड दीप सामग्री, दुर्गा सप्तशती पाठ सामग्री, नवग्रह समिधा',
      samagriEn: 'Akhand deep materials, Durga Saptashati offering items, Navagraha herbs',
      badgeHi: 'पर्व विशेष',
      badgeEn: 'Festival Special',
      image: '/images/mata-rani-hero.png'
    },
    {
      id: 'grah-shanti-puja',
      slug: 'grah-shanti-puja',
      titleHi: 'नवग्रह शांति एवं तंत्रोक्त दोष निवारण',
      titleEn: 'Navagraha Shanti & Dosha Nivaran',
      subtitleHi: 'राहु, केतु, शनि एवं कालसर्प दोष शांति हेतु',
      subtitleEn: 'Pacification of Rahu, Ketu, Shani and planetary afflictions',
      descriptionHi: 'कुंडली में स्थित प्रतिकूल ग्रहों के दुष्प्रभाव, व्यापार में अप्रत्याशित मंदी और पारिवारिक अशांति के निवारण हेतु वैदिक नवग्रह मंडल की स्थापना व विशेष आहुतियां।',
      descriptionEn: 'Installation of sacred Navagraha mandala and fire oblations to alleviate malefic astrological transits, prolonged setbacks, and domestic discord.',
      significanceHi: 'दोषों का शमन और जीवन में स्थायित्व व अनुकूलता की प्राप्ति।',
      significanceEn: 'Harmonizing planetary influences and bringing stability to life.',
      durationHi: 'लगभग 2.5 घंटे',
      durationEn: 'Approx. 2.5 Hours',
      samagriHi: 'नवग्रह समिधा, नव धान्य, लाल-पीले पुष्प, तिल, जौ, शुद्ध मधु',
      samagriEn: 'Nine sacred woods, nine grains, sesame, barley, pure honey',
      badgeHi: 'वैदिक पूजन',
      badgeEn: 'Vedic Ritual',
      image: '/images/temple.png'
    },
    {
      id: 'mahamrityunjaya-havan',
      slug: 'mahamrityunjaya-havan',
      titleHi: 'महामृत्युंजय जाप एवं आरोग्य हवन',
      titleEn: 'Mahamrityunjaya Jaap & Health Havan',
      subtitleHi: 'दीर्घायु, उत्तम स्वास्थ्य एवं अकाल भय मुक्ति हेतु',
      subtitleEn: 'For health, longevity, and protection from chronic ailments',
      descriptionHi: 'भगवान शिव एवं माँ बगलामुखी के संयुक्त कृपा कवच हेतु महामृत्युंजय मंत्र के निर्धारित संपुट जाप एवं अमृता (गिलोय) युक्त विशेष हविष्यान्न से हवन विधान।',
      descriptionEn: 'Potent Vedic Jaap of the Mahamrityunjaya Mantra combined with healing herbal oblations (Giloy, Durva, Belpatra) for radiant health and longevity.',
      significanceHi: 'गंभीर रोगों से सुरक्षा, मानसिक संबल और आरोग्यता।',
      significanceEn: 'Relief from chronic illnesses and attainment of vitality.',
      durationHi: '3 से 4 घंटे',
      durationEn: '3 to 4 Hours',
      samagriHi: 'गिलोय, दूर्वा, बेलपत्र, गाय का कच्चा दूध, दूर्वा एवं विशेष जड़ी-बूटियां',
      samagriEn: 'Giloy, holy grass, bel leaves, raw cow milk & therapeutic herbs',
      badgeHi: 'आरोग्य साधना',
      badgeEn: 'Health & Vitality',
      image: '/images/havan.png'
    },
    {
      id: 'sankalp-vishesh-puja',
      slug: 'sankalp-vishesh-puja',
      titleHi: 'व्यक्तिगत संकल्प एवं षोडशोपचार पूजा',
      titleEn: 'Personalized Sankalp & Shodashopachara Puja',
      subtitleHi: 'जन्मदिन, वैवाहिक वर्षगांठ अथवा नवीन कार्य प्रारंभ पर',
      subtitleEn: 'For birthdays, anniversaries, new enterprise & life milestones',
      descriptionHi: 'यजमान के नाम, गोत्र एवं विशिष्ट मनोकामना के साथ माँ बगलामुखी का 16 उपचारों द्वारा पंचामृत अभिषेक, चुनरी अर्पण, कुमकुम अर्चन एवं विशेष आरती।',
      descriptionEn: 'Classic 16-step worship including Panchamrit abhishek, sacred yellow chunari offering, kumkum archana, and personalized blessings.',
      significanceHi: 'जीवन के विशेष अवसरों पर माँ की असीम अनुकंपा प्राप्त करना।',
      significanceEn: 'Seeking divine benevolence on key life milestones and new ventures.',
      durationHi: 'लगभग 1 से 1.5 घंटे',
      durationEn: 'Approx. 1 to 1.5 Hours',
      samagriHi: 'पंचामृत, पीली चुनरी, पीताम्बरी पुष्प, इत्र, धूप, दीप एवं नैवेद्य',
      samagriEn: 'Panchamrit, yellow chunari, yellow flowers, attar, dhoop & sweets',
      badgeHi: 'शुभ संकल्प',
      badgeEn: 'Auspicious Milestone',
      image: '/images/puja.png'
    }
  ] as PujaService[],

  festivals: [
    {
      titleHi: 'चैत्र नवरात्रि महापर्व',
      titleEn: 'Chaitra Navratri Mahaparva',
      monthHi: 'चैत्र शुक्ल प्रतिपदा से नवमी (मार्च - अप्रैल)',
      monthEn: 'Chaitra Shukla Pratipada to Navami (March - April)',
      descriptionHi: 'मंदिर में वर्ष का सबसे विशाल उत्सव। देश-विदेश से लाखों श्रद्धालु दर्शन व 9 दिवसीय अखंड हवन हेतु नलखेड़ा पहुंचते हैं।',
      descriptionEn: 'The grandest festival of the temple. Hundreds of thousands of devotees assemble for darshan and the sacred 9-day havan ceremony.',
      importanceHi: 'माँ के नव रूपों के साथ बगलामुखी अनुष्ठान का सर्वोच्च फलदायक समय।',
      importanceEn: 'Most auspicious timeframe for Mahavidya sadhana and sankalp fulfillment.',
      image: '/images/temple.png'
    },
    {
      titleHi: 'माँ बगलामुखी जयंती',
      titleEn: 'Maa Baglamukhi Jayanti',
      monthHi: 'वैशाख शुक्ल पक्ष अष्टमी (अप्रैल - मई)',
      monthEn: 'Vaishakha Shukla Ashtami (April - May)',
      descriptionHi: 'माँ बगलामुखी का पावन प्राकट्य दिवस। इस दिन पूरे मंदिर परिसर को पीले फूलों व स्वर्णिम रोशनी से सजाया जाता है तथा महापंचामृत अभिषेक व स्वर्ण श्रृंगार होता है।',
      descriptionEn: 'The sacred appearance day of Maa Baglamukhi. The entire temple is adorned in yellow marigolds and golden lamps with grand abhishek.',
      importanceHi: 'पीताम्बरा जयंती पर किए गए पूजन व हवन का अनंत गुना फल माना गया है।',
      importanceEn: 'Rituals performed on this day are revered to yield manifold spiritual fruit.',
      image: '/images/mata-rani-hero.png'
    },
    {
      titleHi: 'शारदीय नवरात्रि एवं विजयदशमी',
      titleEn: 'Sharadiya Navratri & Vijayadashami',
      monthHi: 'आश्विन शुक्ल प्रतिपदा से दशमी (सितंबर - अक्टूबर)',
      monthEn: 'Ashwin Shukla Pratipada to Dashami (September - October)',
      descriptionHi: 'अधर्म पर धर्म और असत्य पर सत्य की विजय का महापर्व। विजयादशमी को विशेष शस्त्र व त्रिशूल पूजन के साथ पूर्णाहूति यज्ञ सम्पन्न होता है।',
      descriptionEn: 'The great celebration of righteous victory. Features special Trishul worship, grand daily aartis, and concluding Mahayagya on Dashami.',
      importanceHi: 'शक्ति संचय और जीवन के संकटों से मुक्ति हेतु विशेष अवसर।',
      importanceEn: 'A paramount occasion for absorbing divine spiritual energy.',
      image: '/images/havan.png'
    },
    {
      titleHi: 'गुरु पूर्णिमा एवं गुप्त नवरात्रि',
      titleEn: 'Guru Purnima & Gupt Navratri',
      monthHi: 'आषाढ़ एवं माघ मास',
      monthEn: 'Ashadha & Magha Months',
      descriptionHi: 'साधकों एवं संन्यासियों हेतु विशेष तांत्रिक गुप्त नवरात्रि। इस समय नलखेड़ा सिद्धपीठ में गंभीर साधक एकांत जप व साधना हेतु आते हैं।',
      descriptionEn: 'Special introspective period highly revered by Tantric practitioners and spiritual seekers for deep meditation and silent japa.',
      importanceHi: 'आध्यात्मिक सिद्धि व गुरु कृपा प्राप्ति का दुर्लभ काल।',
      importanceEn: 'Rare time for invoking Guru grace and spiritual mastery.',
      image: '/images/puja.png'
    }
  ] as Festival[],

  howToReach: {
    addressHi: 'माँ बगलामुखी माता मंदिर, लखुंदर नदी तट, नलखेड़ा, जिला आगर मालवा, मध्य प्रदेश - 465445',
    addressEn: 'Maa Baglamukhi Mata Temple, Lakhundar Riverbank, Nalkheda, District Agar Malwa, Madhya Pradesh, India - 465445',
    airports: [
      {
        nameHi: 'देवी अहिल्याबाई होल्कर अंतरराष्ट्रीय हवाई अड्डा, इंदौर',
        nameEn: 'Devi Ahilyabai Holkar International Airport, Indore (IDR)',
        distanceHi: 'लगभग 160 किमी (3.5 घंटे सड़क मार्ग द्वारा)',
        distanceEn: 'Approx. 160 km (3.5 hours by road)'
      },
      {
        nameHi: 'राजा भोज हवाई अड्डा, भोपाल',
        nameEn: 'Raja Bhoj Airport, Bhopal (BHO)',
        distanceHi: 'लगभग 175 किमी (4 घंटे सड़क मार्ग द्वारा)',
        distanceEn: 'Approx. 175 km (4 hours by road)'
      }
    ],
    railways: [
      {
        nameHi: 'उज्जैन जंक्शन रेलवे स्टेशन (UJN)',
        nameEn: 'Ujjain Junction Railway Station (UJN)',
        distanceHi: 'लगभग 100 किमी (प्रमुख ट्रेनों से देश भर से जुड़ाव)',
        distanceEn: 'Approx. 100 km (Major rail hub with nationwide connectivity)'
      },
      {
        nameHi: 'शाजापुर रेलवे स्टेशन (SFY)',
        nameEn: 'Shajapur Railway Station (SFY)',
        distanceHi: 'लगभग 70 किमी',
        distanceEn: 'Approx. 70 km'
      },
      {
        nameHi: 'कोटा जंक्शन रेलवे स्टेशन (KOTA)',
        nameEn: 'Kota Junction Railway Station (KOTA)',
        distanceHi: 'लगभग 180 किमी',
        distanceEn: 'Approx. 180 km'
      }
    ],
    roadways: {
      descHi: 'नलखेड़ा इंदौर-कोटा राजमार्ग, उज्जैन और आगर मालवा से सुगम पक्की सड़कों से सीधे जुड़ा है। उज्जैन, आगर, सुसनेर व इंदौर से नियमित बसें एवं निजी टैक्सी सेवाएं सुलभ हैं।',
      descEn: 'Nalkheda is smoothly accessible via all-weather highways from Indore, Ujjain, Agar Malwa, and Kota. Regular state buses, shared cabs, and private taxis run frequently.'
    }
  },

  faqs: [
    {
      category: 'General',
      questionHi: 'माँ बगलामुखी मंदिर नलखेड़ा में दर्शन का सबसे उपयुक्त समय क्या है?',
      questionEn: 'What is the best time for darshan at Maa Baglamukhi Temple Nalkheda?',
      answerHi: 'मंदिर प्रातः 5:30 बजे मंगला आरती से रात्रि 10:00 बजे शयन आरती तक खुला रहता है (दोपहर 12:30 से 1:30 बजे भोग विश्राम छोड़कर)। सामान्य दिनों में प्रातः 6 से 10 बजे और सायं 5 से 8 बजे का समय अत्यंत शांत व सुगम दर्शन हेतु उत्तम माना जाता है।',
      answerEn: 'The temple is open from 5:30 AM (Mangala Aarti) until 10:00 PM (Shayan Aarti), with a brief recess from 12:30 PM to 1:30 PM for bhog. Early morning (6 AM - 10 AM) and evening (5 PM - 8 PM) are especially peaceful for darshan.'
    },
    {
      category: 'Puja & Booking',
      questionHi: 'क्या बाहर से आने वाले श्रद्धालु पूर्व से पूजा व हवन बुक कर सकते हैं?',
      questionEn: 'Can visiting or distant devotees pre-book puja and havan services?',
      answerHi: 'हाँ, वेबसाइट पर दिए गए पूजा बुकिंग फॉर्म अथवा आधिकारिक WhatsApp नंबर के माध्यम से आप अपनी इच्छित तिथि, गोत्र और आवश्यकतानुसार पूजा/हवन का समय पूर्व में आरक्षित कर सकते हैं ताकि मंदिर पहुंचने पर आपको बिना प्रतीक्षा के विधिवत पूजा का लाभ मिल सके।',
      answerEn: 'Yes, devotees can pre-book specific rituals, havan, and dates using our website enquiry form or official WhatsApp support to ensure a seamless experience upon arrival.'
    },
    {
      category: 'Puja & Booking',
      questionHi: 'क्या दूरस्थ (ऑनलाइन) संकल्प पूजा की व्यवस्था उपलब्ध है?',
      questionEn: 'Is remote sankalp worship available for devotees unable to travel?',
      answerHi: 'जी हाँ, जो भक्त किन्हीं कारणों से नलखेड़ा नहीं आ सकते, उनके नाम, माता-पिता के नाम व गोत्र का उच्चारण कर विद्वान आचार्यों द्वारा माँ बगलामुखी के सम्मुख विधिवत संकल्प लेकर हवन एवं पूजन सम्पन्न किया जाता है।',
      answerEn: 'Yes, for devotees unable to visit in person, authorized temple priests perform the rituals with individualized name and gotra sankalp before Maa Baglamukhi.'
    },
    {
      category: 'Stay & Facilities',
      questionHi: 'नलखेड़ा मंदिर के निकट ठहरने एवं भोजन की क्या व्यवस्था है?',
      questionEn: 'What accommodation and food facilities are available near the temple?',
      answerHi: 'मंदिर परिसर के समीप कई स्वच्छ धर्मशालाएं, अतिथि गृह और होटल उपलब्ध हैं। इसके अलावा मंदिर के आसपास सात्विक भोजन, अल्पाहार व पूजा सामग्री की सभी दुकानें सुलभ हैं।',
      answerEn: 'Several clean dharamshalas, pilgrim guest houses, and budget/family hotels are situated within walking distance of the temple, along with authentic sattvic dining options.'
    },
    {
      category: 'Rituals & Guidelines',
      questionHi: 'माँ बगलामुखी की पूजा में पीले रंग का क्या महत्व है?',
      questionEn: 'What is the significance of yellow color in Maa Baglamukhi aradhana?',
      answerHi: 'माँ बगलामुखी को "पीताम्बरा" कहा जाता है। पीला रंग ज्ञान, शक्ति, चैतन्य और सूर्य के ओज का प्रतीक है। अतः माँ के पूजन में पीले वस्त्र, पीले पुष्प (गेंदा), हल्दी, पीली सरसों व बेसन के लड्डुओं का भोग विशेष फलदायी माना जाता है।',
      answerEn: 'Maa Baglamukhi is Pitambara Devi. Yellow symbolizes pure consciousness, spiritual brilliance, and righteous power. Devotees traditionally wear yellow and offer yellow marigolds, turmeric, and sweets.'
    },
    {
      category: 'Travel',
      questionHi: 'उज्जैन या इंदौर से नलखेड़ा कैसे पहुंचे?',
      questionEn: 'How to travel from Ujjain or Indore to Nalkheda?',
      answerHi: 'उज्जैन से नलखेड़ा की दूरी लगभग 100 किमी है (आगर मालवा होते हुए लगभग 2.5 घंटे)। इंदौर से यह दूरी लगभग 160 किमी है। दोनों शहरों से निजी टैक्सी, कैब तथा नियमित बसें उपलब्ध हैं।',
      answerEn: 'Nalkheda is approximately 100 km from Ujjain (via Agar Malwa, ~2.5 hrs drive) and about 160 km from Indore (~3.5 hrs drive). Private taxis and regular buses ply constantly on this route.'
    }
  ] as FAQItem[]
};
