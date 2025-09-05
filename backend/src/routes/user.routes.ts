import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { authenticateToken } from '../middleware/auth.middleware';

const router = Router();

// Rutas protegidas
router.get('/profile', authenticateToken, AuthController.getProfile);

export default router;

