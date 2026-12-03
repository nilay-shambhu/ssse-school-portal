import mongoose from 'mongoose';

const resultSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Student',
      required: true,
    },
    academicYear: { type: String, required: true, trim: true },
    standard: { type: Number, required: true, min: 1, max: 12 },
    division: { type: String, required: true, trim: true },
    examName: { type: String, required: true, trim: true },
    subjects: [
      {
        name: { type: String, required: true },
        theoryMarks: { type: Number, required: true, min: 0 },
        internalMarks: { type: Number, default: 0, min: 0 },
        maxMarks: { type: Number, required: true, min: 1 },
        grade: { type: String },
      },
    ],
    totalMarks: { type: Number, required: true, min: 0 },
    percentage: { type: Number, required: true, min: 0, max: 100 },
    overallGrade: { type: String, required: true },
    status: { type: String, enum: ['Pass', 'Fail', 'Withheld'], default: 'Pass' },
    isPublished: { type: Boolean, default: false },
  },
  { timestamps: true, collection: 'results' }
);

resultSchema.index({ student: 1, academicYear: 1, examName: 1 });
resultSchema.index({ isPublished: 1 });

export default mongoose.model('Result', resultSchema);
