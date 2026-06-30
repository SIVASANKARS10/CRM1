import mongoose from 'mongoose';

const companySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    industry: { type: String },
    website: { type: String },
    country: { type: String },
    size: { type: String },
    notes: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model('Company', companySchema);
