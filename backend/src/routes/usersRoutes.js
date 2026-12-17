import { Router } from 'express';
import { getUsers, getUserById } from '../controllers/usersController.js';

const router = Router();
router.get('/api/users', getUsers);
router.get('/api/users/:userId', getUserById);

export default router;
