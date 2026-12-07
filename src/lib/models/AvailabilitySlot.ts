import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ITimeSlot {
  label: string;
  isBooked: boolean;
  bookingRef?: string;
}

export interface IAvailabilitySlot extends Document {
  date: string; // YYYY-MM-DD
  status: 'available' | 'unavailable' | 'booked';
  allowHomeVisit: boolean;
  timeSlots: ITimeSlot[];
  note: string;
  updatedAt: Date;
}

const AvailabilitySlotSchema = new Schema<IAvailabilitySlot>(
  {
    date: { type: String, required: true, unique: true, index: true },
    status: {
      type: String,
      enum: ['available', 'unavailable', 'booked'],
      default: 'available',
    },
    allowHomeVisit: { type: Boolean, default: true },
    timeSlots: [
      {
        label: { type: String, required: true },
        isBooked: { type: Boolean, default: false },
        bookingRef: { type: String, default: '' },
      },
    ],
    note: { type: String, default: '' },
  },
  { timestamps: true }
);

export const AvailabilitySlot: Model<IAvailabilitySlot> =
  mongoose.models.AvailabilitySlot ||
  mongoose.model<IAvailabilitySlot>('AvailabilitySlot', AvailabilitySlotSchema);
