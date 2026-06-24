import mongoose from 'mongoose';

const ItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  qty: { type: Number, default: 1, min: 1 },
  price: { type: Number, required: true }
});

const AddressSchema = new mongoose.Schema({
  name: String, email: String, phone: String,
  address: String, city: String, state: String, pinCode: String,
  paymentMethod: { type: String, enum: ['Cash', 'UPI'], default: 'Cash' }
});

const OrderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [ItemSchema],
    total: { type: Number, required: true },
    status: { type: String, enum: ['Received', 'Ready for Shipping', 'Out for Delivery'], default: 'Received' },
    shipping: AddressSchema
  },
  { timestamps: true }
);

export default mongoose.model('Order', OrderSchema);
