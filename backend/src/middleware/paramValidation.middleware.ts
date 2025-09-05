import { Request, Response, NextFunction } from 'express';

/**
 * Middleware para validar que los parámetros requeridos existan
 */
export const validateRequiredParams = (paramNames: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const missingParams: string[] = [];
    
    for (const paramName of paramNames) {
      if (!req.params[paramName]) {
        missingParams.push(paramName);
      }
    }
    
    if (missingParams.length > 0) {
      res.status(400).json({
        success: false,
        message: `Parámetros requeridos faltantes: ${missingParams.join(', ')}`
      });
      return;
    }
    
    next();
  };
};

