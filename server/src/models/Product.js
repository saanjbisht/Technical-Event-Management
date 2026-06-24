import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema(
  {
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    imageUrl: { type: String }
  },
  { timestamps: true }
);

export default mongoose.model('Product', ProductSchema);
