import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IKnowledgeArticle extends Document {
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
  status: 'draft' | 'published';
  seoTitle?: string;
  seoDescription?: string;
  displayOrder: number;
  updatedAt: Date;
}

const KnowledgeArticleSchema = new Schema<IKnowledgeArticle>(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    titleHi: { type: String, required: true },
    titleEn: { type: String, required: true },
    excerptHi: { type: String, default: '' },
    excerptEn: { type: String, default: '' },
    contentHi: { type: String, required: true },
    contentEn: { type: String, required: true },
    image: { type: String, default: '/images/mata-rani-hero.png' },
    relatedServiceSlugs: { type: [String], default: [] },
    tags: { type: [String], default: [] },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    seoTitle: { type: String, default: '' },
    seoDescription: { type: String, default: '' },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const KnowledgeArticle: Model<IKnowledgeArticle> =
  mongoose.models.KnowledgeArticle ||
  mongoose.model<IKnowledgeArticle>('KnowledgeArticle', KnowledgeArticleSchema);
