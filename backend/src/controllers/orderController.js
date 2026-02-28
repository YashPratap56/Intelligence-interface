import asyncHandler from 'express-async-handler';
import { Order } from '../models/Order.js';
import { Cart } from '../models/Cart.js';
import { createRazorpayOrder, verifySignature } from '../services/paymentService.js';
import { sendOrderEmail } from '../services/emailService.js';
import { emitOrderUpdate } from '../sockets/orderSocket.js';

export const createOrder = (io) =>
  asyncHandler(async (req, res) => {
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
    if (!cart?.items?.length) return res.status(400).json({ message: 'Cart is empty' });

    const totalAmount = cart.items.reduce((sum, item) => sum + item.product.price * item.qty, 0);
    const rpOrder = await createRazorpayOrder(totalAmount);

    const order = await Order.create({
      user: req.user._id,
      items: cart.items.map((item) => ({ product: item.product._id, qty: item.qty, price: item.product.price })),
      shippingAddress: req.body.shippingAddress,
      payment: { orderId: rpOrder.id },
      totalAmount
    });

    res.status(201).json({ order, razorpay: rpOrder });
  });

export const verifyPayment = (io) =>
  asyncHandler(async (req, res) => {
    const { orderId, payment_id, order_id, signature } = req.body;
    if (!verifySignature({ order_id, payment_id, signature })) return res.status(400).json({ message: 'Invalid signature' });

    const order = await Order.findById(orderId).populate('user');
    order.payment.paymentId = payment_id;
    order.payment.signature = signature;
    order.payment.paidAt = new Date();
    order.status = 'paid';
    await order.save();

    await sendOrderEmail({ to: order.user.email, orderId: order._id, status: order.status });
    emitOrderUpdate(io, order._id.toString(), { orderId: order._id, status: order.status });

    res.json(order);
  });

export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate('items.product').sort({ createdAt: -1 });
  res.json(orders);
});

export const updateOrderStatus = (io) =>
  asyncHandler(async (req, res) => {
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true }).populate('user');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    await sendOrderEmail({ to: order.user.email, orderId: order._id, status: order.status });
    emitOrderUpdate(io, order._id.toString(), { orderId: order._id, status: order.status });
    res.json(order);
  });

export const getAllOrders = asyncHandler(async (_req, res) => {
  const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.json(orders);
});
