import mongoose from 'mongoose';

const careerSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    department: { type: String, required: true, trim: true },
    eligibility: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    instructions: { type: String, trim: true },
    deadline: { type: Date },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true, collection: 'careers' }
);

careerSchema.index({ isActive: 1, deadline: 1 });

export default mongoose.model('Career', careerSchema);
