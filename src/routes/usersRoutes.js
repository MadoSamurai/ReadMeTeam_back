import { Router } from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { getMe, getAllUsers, getUserById } from '../controllers/usersController.js';

const router = Router();

router.get('/users/me', authenticate, getMe);
router.get('/users', getAllUsers);
router.get('/users/:userId', getUserById);

export default router;
