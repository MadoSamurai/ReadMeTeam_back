import { Router } from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { getMe } from '../controllers/usersController.js';

const router = Router();

router.get('/users/me', authenticate, getMe);

export default router;
