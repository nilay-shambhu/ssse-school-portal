import mongoose from 'mongoose';

const teacherSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    designation: { type: String, required: true, trim: true },
    department: { type: String, required: true, trim: true },
    qualifications: { type: String, trim: true },
    message: { type: String, trim: true },
    photoUrl: { type: String, trim: true },
    isVisible: { type: Boolean, default: true },
  },
  { timestamps: true, collection: 'teachers' }
);

teacherSchema.index({ isVisible: 1, department: 1 });

export default mongoose.model('Teacher', teacherSchema);
