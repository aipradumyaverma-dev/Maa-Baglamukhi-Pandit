import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IFAQ extends Document {
  category: string;
  questionHi: string;
  questionEn: string;
  answerHi: string;
  answerEn: string;
  isApproved: boolean;
  displayOrder: number;
  updatedAt: Date;
}

const FAQSchema = new Schema<IFAQ>(
  {
    category: { type: String, default: 'General' },
    questionHi: { type: String, required: true },
    questionEn: { type: String, required: true },
    answerHi: { type: String, required: true },
    answerEn: { type: String, required: true },
    isApproved: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const FAQ: Model<IFAQ> = mongoose.models.FAQ || mongoose.model<IFAQ>('FAQ', FAQSchema);
