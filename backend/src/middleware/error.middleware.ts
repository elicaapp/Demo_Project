import { Request, Response, NextFunction } from 'express';

/**
 * Middleware para manejo de errores
 */
export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error('Error:', error);

  // Error de validación de Prisma
  if (error.name === 'PrismaClientValidationError') {
    res.status(400).json({
      success: false,
      message: 'Datos de entrada inválidos',
      error: 'Error de validación de datos'
    });
    return;
  }

  // Error de restricción única de Prisma
  if (error.name === 'PrismaClientKnownRequestError') {
    res.status(409).json({
      success: false,
      message: 'Conflicto de datos',
      error: 'El recurso ya existe'
    });
    return;
  }

  // Error de JWT
  if (error.name === 'JsonWebTokenError') {
    res.status(401).json({
      success: false,
      message: 'Token inválido',
      error: 'Token de autenticación inválido'
    });
    return;
  }

  // Error de token expirado
  if (error.name === 'TokenExpiredError') {
    res.status(401).json({
      success: false,
      message: 'Token expirado',
      error: 'El token de autenticación ha expirado'
    });
    return;
  }

  // Error genérico del servidor
  res.status(500).json({
    success: false,
    message: 'Error interno del servidor',
    error: process.env.NODE_ENV === 'development' ? error.message : 'Error interno'
  });
};
