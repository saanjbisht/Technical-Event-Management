import mongoose from 'mongoose';

const MembershipSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    durationMonths: { type: Number, required: true, enum: [6, 12, 24] },
    price: { type: Number, default: 0 },
    forRole: { type: String, enum: ['vendor'], default: 'vendor' }
  },
  { timestamps: true }
);

export default mongoose.model('Membership', MembershipSchema);
