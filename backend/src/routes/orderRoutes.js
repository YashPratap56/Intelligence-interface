import { Router } from 'express';
import { createOrder, getAllOrders, getMyOrders, updateOrderStatus, verifyPayment } from '../controllers/orderController.js';
import { authorize, protect } from '../middlewares/authMiddleware.js';

export const buildOrderRoutes = (io) => {
  const router = Router();

  router.post('/', protect, createOrder(io));
  router.post('/verify-payment', protect, verifyPayment(io));
  router.get('/my', protect, getMyOrders);
  router.get('/', protect, authorize('admin'), getAllOrders);
  router.patch('/:id/status', protect, authorize('admin'), updateOrderStatus(io));

  return router;
};
