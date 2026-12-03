import mongoose from 'mongoose';

const contactMessageSchema = new mongoose.Schema(
  {
    senderName: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    inquiryType: { type: String, required: true, trim: true },
    standardOfInterest: { type: String, trim: true },
    preferredResponseMode: { type: String, enum: ['Email', 'Phone'], default: 'Email' },
    subject: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['New', 'In Progress', 'Resolved'],
      default: 'New',
    },
  },
  { timestamps: true, collection: 'contactMessages' }
);

contactMessageSchema.index({ status: 1, createdAt: -1 });

export default mongoose.model('ContactMessage', contactMessageSchema);
