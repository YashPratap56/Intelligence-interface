import { Router } from 'express';
import { getAdminOverview, getUsers } from '../controllers/adminController.js';
import { authorize, protect } from '../middlewares/authMiddleware.js';

const router = Router();
router.use(protect, authorize('admin'));
router.get('/overview', getAdminOverview);
router.get('/users', getUsers);

export default router;
