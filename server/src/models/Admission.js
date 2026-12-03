import mongoose from 'mongoose';

const documentMetadataSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, required: true },
    originalName: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
  },
  { _id: false }
);

// Identity data minimization: full Aadhaar numbers are intentionally not stored.
const admissionSchema = new mongoose.Schema(
  {
    applicationId: { type: String, required: true, unique: true, trim: true },
    session: { type: String, default: '2025–26', trim: true },
    applyingStandard: { type: String, required: true, trim: true },
    stream: {
      type: String,
      enum: ['General', 'Science', 'Commerce', 'Humanities'],
      default: 'General',
    },
    studentDetails: {
      firstName: { type: String, required: true, trim: true },
      lastName: { type: String, required: true, trim: true },
      dob: { type: Date, required: true },
      gender: { type: String, trim: true },
    },
    parentDetails: {
      fatherName: { type: String, required: true, trim: true },
      motherName: { type: String, required: true, trim: true },
      guardianPhone: { type: String, required: true, trim: true },
      guardianEmail: { type: String, required: true, lowercase: true, trim: true },
      address: { type: String, required: true, trim: true },
    },
    previousSchool: { type: String, trim: true },
    documents: [documentMetadataSchema],
    status: {
      type: String,
      enum: ['Submitted', 'Under Review', 'Approved', 'Rejected', 'Completed'],
      default: 'Submitted',
    },
    adminRemarks: { type: String, default: '', trim: true },
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  },
  { timestamps: true, collection: 'admissions' }
);

admissionSchema.index({ status: 1, applyingStandard: 1, createdAt: -1 });

export default mongoose.model('Admission', admissionSchema);
