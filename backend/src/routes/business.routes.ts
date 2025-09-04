import { Router } from 'express';
import { BusinessController } from '../controllers/business.controller';
import { authenticateToken, requireRole } from '../middleware/auth.middleware';
import { UserRole } from '@prisma/client';
import { body } from 'express-validator';
import { validateRequest } from '../middleware/validation.middleware';

const router = Router();

// Validaciones para crear negocio
const createBusinessValidation = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('El nombre debe tener entre 2 y 100 caracteres'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('La descripción no puede exceder 500 caracteres'),
  body('address')
    .trim()
    .isLength({ min: 10, max: 200 })
    .withMessage('La dirección debe tener entre 10 y 200 caracteres'),
  body('phone')
    .isMobilePhone('es-ES')
    .withMessage('Debe proporcionar un número de teléfono válido'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Debe proporcionar un email válido'),
  body('website')
    .optional()
    .isURL()
    .withMessage('Debe proporcionar una URL válida'),
  body('primaryColor')
    .optional()
    .matches(/^#[0-9A-F]{6}$/i)
    .withMessage('El color primario debe ser un código hexadecimal válido'),
  body('secondaryColor')
    .optional()
    .matches(/^#[0-9A-F]{6}$/i)
    .withMessage('El color secundario debe ser un código hexadecimal válido')
];

// Validaciones para actualizar negocio
const updateBusinessValidation = [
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
  body('address')
    .optional()
    .trim()
    .isLength({ min: 10, max: 200 })
    .withMessage('La dirección debe tener entre 10 y 200 caracteres'),
  body('phone')
    .optional()
    .isMobilePhone('es-ES')
    .withMessage('Debe proporcionar un número de teléfono válido'),
  body('email')
    .optional()
    .isEmail()
    .normalizeEmail()
    .withMessage('Debe proporcionar un email válido'),
  body('website')
    .optional()
    .isURL()
    .withMessage('Debe proporcionar una URL válida'),
  body('primaryColor')
    .optional()
    .matches(/^#[0-9A-F]{6}$/i)
    .withMessage('El color primario debe ser un código hexadecimal válido'),
  body('secondaryColor')
    .optional()
    .matches(/^#[0-9A-F]{6}$/i)
    .withMessage('El color secundario debe ser un código hexadecimal válido')
];

// Validaciones para actualizar logo
const updateLogoValidation = [
  body('logoUrl')
    .isURL()
    .withMessage('Debe proporcionar una URL válida para el logo')
];

// Rutas públicas
router.get('/', BusinessController.getBusinesses);
router.get('/:id', BusinessController.getBusinessById);

// Rutas protegidas - Solo dueños
router.post('/', 
  authenticateToken, 
  requireRole(UserRole.OWNER), 
  createBusinessValidation, 
  validateRequest, 
  BusinessController.createBusiness
);

router.get('/my/businesses', 
  authenticateToken, 
  requireRole(UserRole.OWNER), 
  BusinessController.getMyBusinesses
);

router.put('/:id', 
  authenticateToken, 
  requireRole(UserRole.OWNER), 
  updateBusinessValidation, 
  validateRequest, 
  BusinessController.updateBusiness
);

router.delete('/:id', 
  authenticateToken, 
  requireRole(UserRole.OWNER), 
  BusinessController.deleteBusiness
);

router.put('/:id/logo', 
  authenticateToken, 
  requireRole(UserRole.OWNER), 
  updateLogoValidation, 
  validateRequest, 
  BusinessController.updateBusinessLogo
);

export default router;
