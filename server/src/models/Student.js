import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
  {
    studentId: { type: String, required: true, unique: true, trim: true },
    grNumber: { type: String, required: true, unique: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    fullName: { type: String, required: true, trim: true },
    standard: { type: Number, required: true, min: 1, max: 12 },
    division: { type: String, required: true, trim: true },
    guardianName: { type: String, trim: true },
    guardianContact: { type: String, trim: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true, collection: 'students' }
);

studentSchema.index({ standard: 1, division: 1 });

export default mongoose.model('Student', studentSchema);
