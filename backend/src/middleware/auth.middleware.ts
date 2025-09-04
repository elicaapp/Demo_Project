import { Request, Response, NextFunction } from 'express';
import { JWTUtil } from '../utils/jwt.util';
import { UserRole } from '@prisma/client';
import { JWTPayload } from '../types/auth.types';

// Extender la interfaz Request para incluir el usuario autenticado
declare global {
  namespace Express {
    interface Request {
      user?: JWTPayload;
    }
  }
}

/**
 * Middleware para verificar la autenticación JWT
 */
export const authenticateToken = (req: Request, res: Response, next: NextFunction): void => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    res.status(401).json({
      error: 'Token de acceso requerido',
      message: 'Debes proporcionar un token de acceso válido'
    });
    return;
  }

  try {
    const payload = JWTUtil.verifyAccessToken(token);
    req.user = payload;
    next();
  } catch (error) {
    res.status(403).json({
      error: 'Token inválido',
      message: 'El token de acceso proporcionado no es válido o ha expirado'
    });
  }
};

/**
 * Middleware para verificar roles específicos
 */
export const requireRole = (...roles: UserRole[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({
        error: 'No autenticado',
        message: 'Debes estar autenticado para acceder a este recurso'
      });
      return;
    }

    if (!roles.includes(req.user.role)) {
      res.status(403).json({
        error: 'Acceso denegado',
        message: 'No tienes permisos para acceder a este recurso'
      });
      return;
    }

    next();
  };
};

/**
 * Middleware para verificar que el usuario sea dueño del negocio
 */
export const requireBusinessOwner = (req: Request, res: Response, next: NextFunction): void => {
  if (!req.user) {
    res.status(401).json({
      error: 'No autenticado',
      message: 'Debes estar autenticado para acceder a este recurso'
    });
    return;
  }

  if (req.user.role !== UserRole.OWNER) {
    res.status(403).json({
      error: 'Acceso denegado',
      message: 'Solo los dueños de negocio pueden acceder a este recurso'
    });
    return;
  }

  next();
};

/**
 * Middleware opcional para autenticación (no falla si no hay token)
 */
export const optionalAuth = (req: Request, res: Response, next: NextFunction): void => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (token) {
    try {
      const payload = JWTUtil.verifyAccessToken(token);
      req.user = payload;
    } catch (error) {
      // No hacer nada, continuar sin usuario autenticado
    }
  }

  next();
};
