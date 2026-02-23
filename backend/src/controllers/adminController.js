import asyncHandler from 'express-async-handler';
import { User } from '../models/User.js';
import { Product } from '../models/Product.js';
import { Order } from '../models/Order.js';

export const getAdminOverview = asyncHandler(async (_req, res) => {
  const [users, products, orders] = await Promise.all([
    User.countDocuments(),
    Product.countDocuments(),
    Order.countDocuments()
  ]);
  const revenueAgg = await Order.aggregate([{ $match: { status: { $in: ['paid', 'processing', 'shipped', 'delivered'] } } }, { $group: { _id: null, total: { $sum: '$totalAmount' } } }]);
  res.json({ users, products, orders, revenue: revenueAgg[0]?.total || 0 });
});

export const getUsers = asyncHandler(async (_req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
});
