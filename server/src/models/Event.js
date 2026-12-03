import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['Academics', 'Culture', 'Sports', 'Community'],
      default: 'Academics',
    },
    eventDate: { type: Date, required: true },
    venue: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    imageUrls: [{ type: String, trim: true }],
    status: {
      type: String,
      enum: ['Draft', 'Published', 'Archived'],
      default: 'Published',
    },
  },
  { timestamps: true, collection: 'events' }
);

eventSchema.index({ status: 1, eventDate: -1 });

export default mongoose.model('Event', eventSchema);
