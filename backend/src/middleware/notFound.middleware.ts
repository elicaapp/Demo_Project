import { Request, Response } from 'express';

/**
 * Middleware para manejar rutas no encontradas
 */
export const notFoundHandler = (req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada',
    error: `La ruta ${req.method} ${req.originalUrl} no existe`,
    availableRoutes: [
      'GET /',
      'GET /api/health',
      'POST /api/auth/register',
      'POST /api/auth/login',
      'POST /api/auth/refresh-token',
      'GET /api/auth/profile',
      'POST /api/auth/logout'
    ]
  });
};

