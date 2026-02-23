import asyncHandler from 'express-async-handler';
import { User } from '../models/User.js';

export const getWishlist = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate('wishlist');
  res.json(user.wishlist);
});

export const toggleWishlist = asyncHandler(async (req, res) => {
  const { productId } = req.body;
  const user = await User.findById(req.user._id);
  const inList = user.wishlist.some((id) => id.toString() === productId);
  user.wishlist = inList ? user.wishlist.filter((id) => id.toString() !== productId) : [...user.wishlist, productId];
  await user.save();
  res.json({ wishlist: user.wishlist });
});
