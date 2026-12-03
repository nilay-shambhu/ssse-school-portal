import mongoose from 'mongoose';

const examinationSchema = new mongoose.Schema(
  {
    examTitle: { type: String, required: true, trim: true },
    standard: { type: String, required: true, trim: true },
    subjectCode: { type: String, trim: true },
    subjectName: { type: String, required: true, trim: true },
    date: { type: Date, required: true },
    time: { type: String, required: true, trim: true },
    reportingTime: { type: String, trim: true },
    hall: { type: String, trim: true },
    instructions: { type: String, trim: true },
  },
  { timestamps: true, collection: 'examinations' }
);

examinationSchema.index({ standard: 1, date: 1 });

export default mongoose.model('Examination', examinationSchema);
