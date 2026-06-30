import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    companyRef: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String },
    industry: { type: String },
    source: {
      type: String,
      enum: ['website', 'referral', 'cold-call', 'email', 'linkedin', 'trade-show', 'partner', 'inbound'],
      default: 'website',
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'qualified', 'proposal', 'negotiation', 'converted', 'lost'],
      default: 'new',
      index: true,
    },
    priority: { type: String, enum: ['low', 'medium', 'high', 'urgent'], default: 'medium' },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
    value: { type: Number, default: 0 },
    score: { type: Number, default: 50, min: 0, max: 100 },
    country: { type: String },
    website: { type: String },
    tags: [{ type: String }],
    notes: { type: String },
    nextFollowUp: { type: Date },
  },
  { timestamps: true }
);

leadSchema.index({ name: 'text', company: 'text', email: 'text' });

export default mongoose.model('Lead', leadSchema);
