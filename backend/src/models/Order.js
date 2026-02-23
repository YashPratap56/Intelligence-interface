import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
        qty: { type: Number, required: true },
        price: { type: Number, required: true }
      }
    ],
    shippingAddress: {
      line1: String,
      city: String,
      state: String,
      zip: String,
      country: String
    },
    status: {
      type: String,
      enum: ['pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled'],
      default: 'pending'
    },
    payment: {
      provider: { type: String, default: 'razorpay' },
      orderId: String,
      paymentId: String,
      signature: String,
      paidAt: Date
    },
    totalAmount: { type: Number, required: true }
  },
  { timestamps: true }
);

export const Order = mongoose.model('Order', orderSchema);
