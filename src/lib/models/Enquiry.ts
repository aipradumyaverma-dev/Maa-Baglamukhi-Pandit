import mongoose, { Schema, Document, Model } from 'mongoose';

export type EnquiryStatus =
  | 'New Enquiry'
  | 'Contacted'
  | 'Pending Confirmation'
  | 'Confirmed'
  | 'Completed'
  | 'Cancelled';

export type LocationType = 'temple' | 'home' | 'other';
export type HomeVisitApproval = 'Not Applicable' | 'Pending' | 'Approved' | 'Rejected';

export interface IPricingQuote {
  serviceCharge: number;
  travelCharge: number;
  materialCharge: number;
  additionalCharge: number;
  totalQuoted: number;
  advanceAmount: number;
  quoteNote: string;
  approved: boolean;
}

export interface IEnquiry extends Document {
  referenceId: string;
  name: string;
  phone: string;
  whatsappNumber?: string;
  email?: string;
  city: string;
  state?: string;
  fullAddress?: string;
  pinCode?: string;
  gotra?: string;
  serviceType: string;
  serviceName?: string;
  locationType: LocationType;
  preferredDate: Date;
  preferredTime?: string;
  devoteesCount: number;
  sankalpRequirement?: string;
  specialSankalp?: string;
  message?: string;
  status: EnquiryStatus;
  homeVisitApproval: HomeVisitApproval;
  pricingQuote?: IPricingQuote;
  locationNotes?: string;
  notes?: string;
  source: string;
  createdAt: Date;
  updatedAt: Date;
}

const EnquirySchema = new Schema<IEnquiry>(
  {
    referenceId: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    whatsappNumber: { type: String, trim: true, default: '' },
    email: { type: String, trim: true, default: '' },
    city: { type: String, required: true, trim: true },
    state: { type: String, trim: true, default: '' },
    fullAddress: { type: String, trim: true, default: '' },
    pinCode: { type: String, trim: true, default: '' },
    gotra: { type: String, trim: true, default: '' },
    serviceType: { type: String, required: true },
    serviceName: { type: String, default: '' },
    locationType: {
      type: String,
      enum: ['temple', 'home', 'other'],
      default: 'temple',
    },
    preferredDate: { type: Date, required: true },
    preferredTime: { type: String, trim: true, default: '' },
    devoteesCount: { type: Number, default: 1, min: 1 },
    sankalpRequirement: { type: String, default: '' },
    specialSankalp: { type: String, default: '' },
    message: { type: String, default: '' },
    status: {
      type: String,
      enum: [
        'New Enquiry',
        'Contacted',
        'Pending Confirmation',
        'Confirmed',
        'Completed',
        'Cancelled',
        'New',
      ],
      default: 'New Enquiry',
    },
    homeVisitApproval: {
      type: String,
      enum: ['Not Applicable', 'Pending', 'Approved', 'Rejected'],
      default: 'Not Applicable',
    },
    pricingQuote: {
      serviceCharge: { type: Number, default: 0 },
      travelCharge: { type: Number, default: 0 },
      materialCharge: { type: Number, default: 0 },
      additionalCharge: { type: Number, default: 0 },
      totalQuoted: { type: Number, default: 0 },
      advanceAmount: { type: Number, default: 0 },
      quoteNote: { type: String, default: '' },
      approved: { type: Boolean, default: false },
    },
    locationNotes: { type: String, default: '' },
    notes: { type: String, default: '' },
    source: { type: String, default: 'Website' },
  },
  {
    timestamps: true,
  }
);

export const Enquiry: Model<IEnquiry> =
  mongoose.models.Enquiry || mongoose.model<IEnquiry>('Enquiry', EnquirySchema);
