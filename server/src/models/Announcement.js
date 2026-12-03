import mongoose from 'mongoose';

const announcementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['Admissions', 'Examinations', 'Parents', 'General', 'Circular'],
      default: 'General',
    },
    summary: { type: String, required: true, trim: true },
    publishDate: { type: Date, default: Date.now },
    status: {
      type: String,
      enum: ['Draft', 'Published', 'Archived'],
      default: 'Published',
    },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  },
  { timestamps: true, collection: 'announcements' }
);

announcementSchema.index({ status: 1, publishDate: -1 });

export default mongoose.model('Announcement', announcementSchema);
