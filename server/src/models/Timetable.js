import mongoose from 'mongoose';

const timetableSchema = new mongoose.Schema(
  {
    standard: { type: Number, required: true, min: 1, max: 12 },
    division: { type: String, required: true, trim: true },
    wing: { type: String, required: true, trim: true },
    term: { type: String, required: true, trim: true },
    scheduleMatrix: [
      {
        day: {
          type: String,
          enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          required: true,
        },
        periods: [
          {
            periodNumber: Number,
            subject: String,
            teacher: String,
            timeSlot: String,
          },
        ],
      },
    ],
  },
  { timestamps: true, collection: 'timetables' }
);

timetableSchema.index({ standard: 1, division: 1, term: 1 }, { unique: true });

export default mongoose.model('Timetable', timetableSchema);
