import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IServiceFAQ {
  questionHi: string;
  questionEn: string;
  answerHi: string;
  answerEn: string;
}

export interface IService extends Document {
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
  faqs: IServiceFAQ[];
  badgeHi: string;
  badgeEn: string;
  image: string;
  isVisible: boolean;
  displayOrder: number;
  updatedAt: Date;
}

const ServiceSchema = new Schema<IService>(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    category: { type: String, enum: ['baglamukhi', 'other'], default: 'baglamukhi' },
    isSpecialAnushthan: { type: Boolean, default: false },
    titleHi: { type: String, required: true },
    titleEn: { type: String, required: true },
    subtitleHi: { type: String, default: '' },
    subtitleEn: { type: String, default: '' },
    descriptionHi: { type: String, required: true },
    descriptionEn: { type: String, required: true },
    significanceHi: { type: String, default: '' },
    significanceEn: { type: String, default: '' },
    purposeHi: { type: String, default: '' },
    purposeEn: { type: String, default: '' },
    processStepsHi: { type: [String], default: [] },
    processStepsEn: { type: [String], default: [] },
    durationHi: { type: String, default: '' },
    durationEn: { type: String, default: '' },
    samagriHi: { type: String, default: '' },
    samagriEn: { type: String, default: '' },
    preparationHi: { type: String, default: '' },
    preparationEn: { type: String, default: '' },
    locations: { type: [String], default: ['temple', 'home', 'other'] },
    pricing: {
      showPrice: { type: Boolean, default: false },
      pricingType: { type: String, enum: ['contact', 'fixed', 'starting'], default: 'contact' },
      basePrice: { type: Number, default: 0 },
      startingPrice: { type: Number, default: 0 },
      materialCharges: { type: Number, default: 0 },
      travelChargesNote: { type: String, default: '' },
      advanceRequired: { type: Boolean, default: false },
      advanceNoteHi: { type: String, default: '' },
      advanceNoteEn: { type: String, default: '' },
      customQuotationNoteHi: {
        type: String,
        default: 'अंतिम शुल्क पूजा विधि, सामग्री एवं स्थान के आधार पर पंडित जी द्वारा निश्चित किया जाएगा।',
      },
      customQuotationNoteEn: {
        type: String,
        default: 'Final dakshina and arrangements are confirmed directly by Pandit Ji based on ritual scope & location.',
      },
    },
    faqs: [
      {
        questionHi: String,
        questionEn: String,
        answerHi: String,
        answerEn: String,
      },
    ],
    badgeHi: { type: String, default: 'धार्मिक सेवा' },
    badgeEn: { type: String, default: 'Sacred Ritual' },
    image: { type: String, default: '/images/havan.png' },
    isVisible: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Service: Model<IService> =
  mongoose.models.Service || mongoose.model<IService>('Service', ServiceSchema);
