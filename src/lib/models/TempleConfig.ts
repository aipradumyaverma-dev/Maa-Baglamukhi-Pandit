import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ITempleConfig extends Document {
  templeNameHi: string;
  templeNameEn: string;
  templeAddressHi: string;
  templeAddressEn: string;
  phone: string;
  whatsapp: string;
  email: string;
  panditPhone: string;
  panditWhatsapp: string;
  panditEmail: string;
  whatsappGeneralTemplate: string;
  whatsappServiceTemplate: string;
  whatsappHomeVisitTemplate: string;
  emergencyAlertHi?: string;
  emergencyAlertEn?: string;
  emergencyAlertActive: boolean;
  darshanOpen: boolean;
  darshanTimingsNoteHi: string;
  darshanTimingsNoteEn: string;
  socialMedia: {
    facebook: string;
    instagram: string;
    youtube: string;
  };
  seo: {
    titleHi: string;
    titleEn: string;
    descriptionHi: string;
    descriptionEn: string;
    googleVerification: string;
  };
  updatedAt: Date;
}

const TempleConfigSchema = new Schema<ITempleConfig>(
  {
    templeNameHi: { type: String, default: 'श्री माँ बगलामुखी माता मंदिर' },
    templeNameEn: { type: String, default: 'Shri Maa Baglamukhi Mata Temple' },
    templeAddressHi: {
      type: String,
      default: 'माँ बगलामुखी माता मंदिर, लखुंदर नदी तट, नलखेड़ा, जिला आगर मालवा, मध्य प्रदेश - 465445',
    },
    templeAddressEn: {
      type: String,
      default: 'Maa Baglamukhi Mata Temple, Lakhundar Riverbank, Nalkheda, Agar Malwa, M.P. - 465445',
    },
    phone: { type: String, default: '+917470672478' },
    whatsapp: { type: String, default: '917470672478' },
    email: { type: String, default: 'darshan@baglamukhinalkheda.org' },
    panditPhone: { type: String, default: '+917470672478' },
    panditWhatsapp: { type: String, default: '917470672478' },
    panditEmail: { type: String, default: 'panditji@baglamukhinalkheda.org' },
    whatsappGeneralTemplate: {
      type: String,
      default: 'जय माँ बगलामुखी। मुझे माँ बगलामुखी पूजा/हवन एवं उपलब्ध तारीख की जानकारी चाहिए।',
    },
    whatsappServiceTemplate: {
      type: String,
      default:
        'जय माँ बगलामुखी। मुझे {service} करवाना है। कृपया प्रक्रिया, उपलब्ध तारीख और बुकिंग की जानकारी दें।',
    },
    whatsappHomeVisitTemplate: {
      type: String,
      default:
        'जय माँ बगलामुखी। मुझे अपने घर पर माँ बगलामुखी पूजा/हवन करवाना है। मेरा शहर और पता booking enquiry में दिया गया है। कृपया उपलब्धता और प्रक्रिया बताएं।',
    },
    emergencyAlertHi: { type: String, default: '' },
    emergencyAlertEn: { type: String, default: '' },
    emergencyAlertActive: { type: Boolean, default: false },
    darshanOpen: { type: Boolean, default: true },
    darshanTimingsNoteHi: {
      type: String,
      default: 'प्रातः 5:30 से रात्रि 10:00 तक (दोपहर 12:30 से 1:30 कपाट विश्राम छोड़कर)',
    },
    darshanTimingsNoteEn: {
      type: String,
      default: '5:30 AM to 10:00 PM (except noon bhog recess 12:30 PM - 1:30 PM)',
    },
    socialMedia: {
      facebook: { type: String, default: '' },
      instagram: { type: String, default: '' },
      youtube: { type: String, default: '' },
    },
    seo: {
      titleHi: {
        type: String,
        default: 'माँ बगलामुखी माता मंदिर एवं पंडित जी नलखेड़ा | पूजा एवं हवन बुकिंग',
      },
      titleEn: {
        type: String,
        default: 'Maa Baglamukhi Mata Temple & Pandit Ji Nalkheda | Havan & Puja Booking',
      },
      descriptionHi: {
        type: String,
        default:
          'नलखेड़ा, आगर मालवा स्थित श्री माँ बगलामुखी माता मंदिर दर्शन जानकारी एवं पंडित अविनाश बैरागी द्वारा हवन, पूजन, मंत्र जाप और अनुष्ठान सेवाएं।',
      },
      descriptionEn: {
        type: String,
        default:
          'Authentic information on Maa Baglamukhi Mata Temple Nalkheda and online booking enquiry for Havan, Pujan, Mantra Jaap & Anushthan with Pandit Avinash Bairagi.',
      },
      googleVerification: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

export const TempleConfig: Model<ITempleConfig> =
  mongoose.models.TempleConfig || mongoose.model<ITempleConfig>('TempleConfig', TempleConfigSchema);
