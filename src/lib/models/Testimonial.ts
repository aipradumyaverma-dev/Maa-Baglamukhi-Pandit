import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ITestimonial extends Document {
  devoteeName: string;
  city: string;
  serviceName?: string;
  feedbackHi: string;
  feedbackEn?: string;
  photoUrl?: string;
  isApproved: boolean;
  displayOrder: number;
  createdAt: Date;
}

const TestimonialSchema = new Schema<ITestimonial>(
  {
    devoteeName: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    serviceName: { type: String, default: '' },
    feedbackHi: { type: String, required: true },
    feedbackEn: { type: String, default: '' },
    photoUrl: { type: String, default: '' },
    isApproved: { type: Boolean, default: false },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Testimonial: Model<ITestimonial> =
  mongoose.models.Testimonial || mongoose.model<ITestimonial>('Testimonial', TestimonialSchema);
