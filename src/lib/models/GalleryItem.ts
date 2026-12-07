import mongoose, { Schema, Document, Model } from 'mongoose';

export type GalleryCategory =
  | 'temple'
  | 'darshan'
  | 'havan'
  | 'pujan'
  | 'anushthan'
  | 'mantra'
  | 'pandit_programs'
  | 'other_programs';

export interface IGalleryItem extends Document {
  titleHi: string;
  titleEn: string;
  captionHi: string;
  captionEn: string;
  category: GalleryCategory;
  mediaType: 'image' | 'video';
  url: string;
  thumbnailUrl?: string;
  isAuthenticPhoto: boolean;
  isVisible: boolean;
  displayOrder: number;
  createdAt: Date;
}

const GalleryItemSchema = new Schema<IGalleryItem>(
  {
    titleHi: { type: String, required: true },
    titleEn: { type: String, required: true },
    captionHi: { type: String, default: '' },
    captionEn: { type: String, default: '' },
    category: {
      type: String,
      enum: [
        'temple',
        'darshan',
        'havan',
        'pujan',
        'anushthan',
        'mantra',
        'pandit_programs',
        'other_programs',
      ],
      default: 'temple',
    },
    mediaType: { type: String, enum: ['image', 'video'], default: 'image' },
    url: { type: String, required: true },
    thumbnailUrl: { type: String, default: '' },
    isAuthenticPhoto: { type: Boolean, default: false },
    isVisible: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const GalleryItem: Model<IGalleryItem> =
  mongoose.models.GalleryItem || mongoose.model<IGalleryItem>('GalleryItem', GalleryItemSchema);
