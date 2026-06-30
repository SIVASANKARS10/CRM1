import mongoose from 'mongoose';

const meetingSchema = new mongoose.Schema(
  {
    lead: { type: mongoose.Schema.Types.ObjectId, ref: 'Lead' },
    title: { type: String, required: true },
    type: { type: String, enum: ['call', 'meeting', 'email', 'demo'], default: 'meeting' },
    date: { type: Date, required: true },
    durationMinutes: { type: Number, default: 30 },
    attendees: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    notes: { type: String },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

export default mongoose.model('Meeting', meetingSchema);
