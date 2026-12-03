import mongoose from 'mongoose';

const adminSchema = new mongoose.Schema(
  {
    staffId: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    fullName: { type: String, required: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    role: {
      type: String,
      enum: ['Super Administrator', 'School Administrator', 'Admission Staff', 'Teacher'],
      default: 'Admission Staff',
    },
    department: { type: String, default: 'Administration', trim: true },
    academicWing: { type: String, default: 'All Wings', trim: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true, collection: 'admins' }
);

adminSchema.index({ role: 1, isActive: 1 });

export default mongoose.model('Admin', adminSchema);
