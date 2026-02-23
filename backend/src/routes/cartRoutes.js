import { Router } from 'express';
import { getCart, removeCartItem, upsertCartItem } from '../controllers/cartController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = Router();
router.use(protect);
router.get('/', getCart);
router.post('/item', upsertCartItem);
router.delete('/item/:productId', removeCartItem);

export default router;
