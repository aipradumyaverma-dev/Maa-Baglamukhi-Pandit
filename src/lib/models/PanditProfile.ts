import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IPanditProfile extends Document {
  name: string;
  displayNameHi: string;
  displayNameEn: string;
  titleHi: string;
  titleEn: string;
  locationHi: string;
  locationEn: string;
  photoUrl: string;
  bioHi: string;
  bioEn: string;
  specializationsHi: string[];
  specializationsEn: string[];
  serviceLocationsHi: string[];
  serviceLocationsEn: string[];
  languages: string[];
  availabilityNoteHi: string;
  availabilityNoteEn: string;
  credentialsNoteHi: string;
  credentialsNoteEn: string;
  updatedAt: Date;
}

const PanditProfileSchema = new Schema<IPanditProfile>(
  {
    name: { type: String, default: 'Avinash Bairagi' },
    displayNameHi: { type: String, default: 'पंडित अविनाश बैरागी' },
    displayNameEn: { type: String, default: 'Pandit Avinash Bairagi' },
    titleHi: { type: String, default: 'माँ बगलामुखी पूजा एवं धार्मिक अनुष्ठान सेवा' },
    titleEn: { type: String, default: 'Maa Baglamukhi Puja & Religious Ritual Services' },
    locationHi: { type: String, default: 'नलखेड़ा, जिला आगर मालवा, मध्य प्रदेश' },
    locationEn: { type: String, default: 'Nalkheda, Agar Malwa, Madhya Pradesh' },
    photoUrl: { type: String, default: '/images/pandit-placeholder.svg' },
    bioHi: {
      type: String,
      default:
        'जय माँ बगलामुखी।\n\nपंडित अविनाश बैरागी के माध्यम से माँ बगलामुखी से संबंधित पूजा, हवन, मंत्र जाप एवं धार्मिक अनुष्ठानों की जानकारी और सेवा के लिए भक्त संपर्क कर सकते हैं।\n\nनलखेड़ा स्थित माँ बगलामुखी माता मंदिर में हवन एवं पूजन के लिए तथा भक्तों की सुविधा के अनुसार उनके घर पर धार्मिक अनुष्ठान के लिए enquiry भेजने की सुविधा उपलब्ध होगी। सभी सेवाएँ पंडित जी की उपलब्धता और पुष्टि के अनुसार आयोजित की जाएँगी।',
    },
    bioEn: {
      type: String,
      default:
        'Jai Maa Baglamukhi.\n\nDevotees may connect with Pandit Avinash Bairagi for information and coordination of Maa Baglamukhi Puja, Havan, Mantra Jaap, and Vedic Anushthan services.\n\nEnquiries can be submitted for rituals at Shri Maa Baglamukhi Mata Temple, Nalkheda, as well as home-visit pujan and havan at the devotee’s residence or other locations. All ceremonies are scheduled strictly subject to Pandit Ji’s availability and confirmation.',
    },
    specializationsHi: {
      type: [String],
      default: [
        'माँ बगलामुखी विशेष हवन',
        'माँ बगलामुखी पूजन',
        'बगलामुखी मंत्र जाप एवं अनुष्ठान',
        'व्यक्तिगत संकल्प पूजा',
      ],
    },
    specializationsEn: {
      type: [String],
      default: [
        'Maa Baglamukhi Special Havan',
        'Maa Baglamukhi Pujan',
        'Baglamukhi Mantra Jaap & Anushthan',
        'Personalized Sankalp Puja',
      ],
    },
    serviceLocationsHi: {
      type: [String],
      default: [
        'माँ बगलामुखी मंदिर, नलखेड़ा',
        'भक्त के घर पर (होम विजिट)',
        'अन्य शहर / स्थान (पंडित जी की सहमति व उपलब्धता अनुसार)',
      ],
    },
    serviceLocationsEn: {
      type: [String],
      default: [
        'Maa Baglamukhi Temple, Nalkheda',
        'Devotee Residence (Home Visit)',
        'Other Cities / Locations (Subject to availability & approval)',
      ],
    },
    languages: { type: [String], default: ['हिन्दी', 'संस्कृत', 'English'] },
    availabilityNoteHi: {
      type: String,
      default: 'सभी पूजा व हवन की तिथि एवं समय पंडित जी की व्यक्तिगत पुष्टि के बाद ही निश्चित किए जाते हैं।',
    },
    availabilityNoteEn: {
      type: String,
      default: 'All ritual dates and times are finalized only after personal confirmation by Pandit Ji.',
    },
    credentialsNoteHi: {
      type: String,
      default: 'प्रोफ़ाइल विवरण व अतिरिक्त जानकारी एडमिन डैशबोर्ड से अपडेट की जा सकती है।',
    },
    credentialsNoteEn: {
      type: String,
      default: 'Profile details and additional information can be updated from the admin dashboard.',
    },
  },
  { timestamps: true }
);

export const PanditProfile: Model<IPanditProfile> =
  mongoose.models.PanditProfile || mongoose.model<IPanditProfile>('PanditProfile', PanditProfileSchema);
