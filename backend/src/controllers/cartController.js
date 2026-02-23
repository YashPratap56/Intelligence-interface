import asyncHandler from 'express-async-handler';
import { Cart } from '../models/Cart.js';

export const getCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
  res.json(cart || { user: req.user._id, items: [] });
});

export const upsertCartItem = asyncHandler(async (req, res) => {
  const { productId, qty } = req.body;
  const cart = (await Cart.findOne({ user: req.user._id })) || (await Cart.create({ user: req.user._id, items: [] }));
  const existing = cart.items.find((item) => item.product.toString() === productId);
  if (existing) existing.qty = qty;
  else cart.items.push({ product: productId, qty });
  await cart.save();
  res.json(await cart.populate('items.product'));
});

export const removeCartItem = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) return res.status(404).json({ message: 'Cart not found' });
  cart.items = cart.items.filter((item) => item.product.toString() !== req.params.productId);
  await cart.save();
  res.json(await cart.populate('items.product'));
});
