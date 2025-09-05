import { Router } from 'express';
import { AppointmentController } from '../controllers/appointment.controller';
import { authenticateToken, requireRole } from '../middleware/auth.middleware';
import { UserRole } from '@prisma/client';
import { body, param } from 'express-validator';
import { validateRequest } from '../middleware/validation.middleware';

const router = Router();

// Validaciones para crear cita
const createAppointmentValidation = [
  body('date')
    .isISO8601()
    .withMessage('La fecha debe estar en formato ISO 8601'),
  body('duration')
    .isInt({ min: 15, max: 480 })
    .withMessage('La duración debe estar entre 15 y 480 minutos'),
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Las notas no pueden exceder 500 caracteres'),
  body('serviceId')
    .isUUID()
    .withMessage('El ID del servicio debe ser un UUID válido'),
  body('clientId')
    .isUUID()
    .withMessage('El ID del cliente debe ser un UUID válido')
];

// Validaciones para actualizar cita
const updateAppointmentValidation = [
  body('date')
    .optional()
    .isISO8601()
    .withMessage('La fecha debe estar en formato ISO 8601'),
  body('duration')
    .optional()
    .isInt({ min: 15, max: 480 })
    .withMessage('La duración debe estar entre 15 y 480 minutos'),
  body('status')
    .optional()
    .isIn(['PENDING', 'CONFIRMED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED', 'NO_SHOW'])
    .withMessage('Estado de cita inválido'),
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Las notas no pueden exceder 500 caracteres')
];

// Validaciones para parámetros
const businessIdValidation = [
  param('businessId')
    .isUUID()
    .withMessage('El ID del negocio debe ser un UUID válido')
];

const clientIdValidation = [
  param('clientId')
    .isUUID()
    .withMessage('El ID del cliente debe ser un UUID válido')
];

const appointmentIdValidation = [
  param('id')
    .isUUID()
    .withMessage('El ID de la cita debe ser un UUID válido')
];

const dateValidation = [
  param('date')
    .matches(/^\d{4}-\d{2}-\d{2}$/)
    .withMessage('La fecha debe estar en formato YYYY-MM-DD')
];

// Rutas públicas
router.get('/business/:businessId', 
  businessIdValidation, 
  validateRequest, 
  AppointmentController.getAppointmentsByBusiness
);

router.get('/business/:businessId/date/:date', 
  businessIdValidation, 
  dateValidation, 
  validateRequest, 
  AppointmentController.getAppointmentsByDate
);

router.get('/client/:clientId', 
  clientIdValidation, 
  validateRequest, 
  AppointmentController.getAppointmentsByClient
);

router.get('/:id', 
  appointmentIdValidation, 
  validateRequest, 
  AppointmentController.getAppointmentById
);

// Rutas protegidas
router.post('/business/:businessId', 
  authenticateToken, 
  businessIdValidation, 
  createAppointmentValidation, 
  validateRequest, 
  AppointmentController.createAppointment
);

router.get('/my/appointments', 
  authenticateToken, 
  AppointmentController.getMyAppointments
);

router.put('/:id', 
  authenticateToken, 
  appointmentIdValidation, 
  updateAppointmentValidation, 
  validateRequest, 
  AppointmentController.updateAppointment
);

router.put('/:id/cancel', 
  authenticateToken, 
  appointmentIdValidation, 
  validateRequest, 
  AppointmentController.cancelAppointment
);

router.put('/:id/confirm', 
  authenticateToken, 
  appointmentIdValidation, 
  validateRequest, 
  AppointmentController.confirmAppointment
);

export default router;

