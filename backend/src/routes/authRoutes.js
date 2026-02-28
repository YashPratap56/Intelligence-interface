import { Router } from 'express';
import { googleAuth, googleCallback, login, register } from '../controllers/authController.js';

const router = Router();
router.post('/register', register);
router.post('/login', login);
router.get('/google', googleAuth);
router.get('/google/callback', ...googleCallback);

export default router;
