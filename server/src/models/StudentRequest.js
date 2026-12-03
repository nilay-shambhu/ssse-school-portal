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

const studentRequestSchema = new mongoose.Schema(
  {
    requestId: { type: String, required: true, unique: true, trim: true },
    requestType: {
      type: String,
      enum: [
        'Duplicate SSC Marksheet Request',
        'Duplicate HSC Marksheet Request',
        'Duplicate Leaving Certificate Request',
        'SSC/HSC School Leave Form',
        'General Leave Request',
      ],
      required: true,
    },
    studentName: { type: String, required: true, trim: true },
    grOrMarksheetNo: { type: String, required: true, trim: true },
    standard: { type: String, required: true, trim: true },
    academicYear: { type: String, required: true, trim: true },
    guardianContact: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    reason: { type: String, required: true, trim: true },
    documents: [documentMetadataSchema],
    status: {
      type: String,
      enum: ['Submitted', 'Under Review', 'Approved', 'Rejected', 'Completed'],
      default: 'Submitted',
    },
    adminRemarks: { type: String, default: '', trim: true },
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  },
  { timestamps: true, collection: 'studentRequests' }
);

studentRequestSchema.index({ status: 1, createdAt: -1 });

export default mongoose.model('StudentRequest', studentRequestSchema);
