import { Router } from 'express';
import { ServiceController } from '../controllers/service.controller';
import { authenticateToken, requireRole } from '../middleware/auth.middleware';
import { UserRole } from '@prisma/client';
import { body } from 'express-validator';
import { validateRequest } from '../middleware/validation.middleware';

const router = Router();

// Validaciones para crear servicio
const createServiceValidation = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('El nombre debe tener entre 2 y 100 caracteres'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('La descripción no puede exceder 500 caracteres'),
  body('duration')
    .isInt({ min: 15, max: 480 })
    .withMessage('La duración debe estar entre 15 y 480 minutos'),
  body('price')
    .isFloat({ min: 0 })
    .withMessage('El precio debe ser un número positivo'),
  body('category')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('La categoría no puede exceder 50 caracteres')
];

// Validaciones para actualizar servicio
const updateServiceValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('El nombre debe tener entre 2 y 100 caracteres'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('La descripción no puede exceder 500 caracteres'),
  body('duration')
    .optional()
    .isInt({ min: 15, max: 480 })
    .withMessage('La duración debe estar entre 15 y 480 minutos'),
  body('price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('El precio debe ser un número positivo'),
  body('category')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('La categoría no puede exceder 50 caracteres'),
  body('isActive')
    .optional()
    .isBoolean()
    .withMessage('isActive debe ser un valor booleano')
];

// Rutas públicas
router.get('/business/:businessId', ServiceController.getServicesByBusiness);
router.get('/business/:businessId/category/:category', ServiceController.getServicesByCategory);
router.get('/business/:businessId/categories', ServiceController.getServiceCategories);
router.get('/:id', ServiceController.getServiceById);

// Rutas protegidas - Solo dueños
router.post('/business/:businessId', 
  authenticateToken, 
  requireRole(UserRole.OWNER), 
  createServiceValidation, 
  validateRequest, 
  ServiceController.createService
);

router.put('/:id', 
  authenticateToken, 
  requireRole(UserRole.OWNER), 
  updateServiceValidation, 
  validateRequest, 
  ServiceController.updateService
);

router.delete('/:id', 
  authenticateToken, 
  requireRole(UserRole.OWNER), 
  ServiceController.deleteService
);

export default router;

