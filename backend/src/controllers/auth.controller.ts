import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { LoginRequest, RegisterRequest, RefreshTokenRequest } from '../types/auth.types';

export class AuthController {
  /**
   * Registra un nuevo usuario
   */
  static async register(req: Request, res: Response) {
    try {
      const data: RegisterRequest = req.body;
      
      const result = await AuthService.register(data);
      
      res.status(201).json({
        success: true,
        message: 'Usuario registrado exitosamente',
        data: result
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Error al registrar usuario',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
      error instanceof Error && console.error(error.message);
      console.error(error);
    }
  }

  /**
   * Autentica un usuario
   */
  static async login(req: Request, res: Response) {
    try {
      const data: LoginRequest = req.body;
      
      const result = await AuthService.login(data);
      
      res.status(200).json({
        success: true,
        message: 'Inicio de sesión exitoso',
        data: result
      });
    } catch (error) {
      res.status(401).json({
        success: false,
        message: error instanceof Error ? error.message : 'Error al iniciar sesión',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }

  /**
   * Refresca un token de acceso
   */
  static async refreshToken(req: Request, res: Response) {
    try {
      const data: RefreshTokenRequest = req.body;
      
      const result = await AuthService.refreshToken(data);
      
      res.status(200).json({
        success: true,
        message: 'Token refrescado exitosamente',
        data: result
      });
    } catch (error) {
      res.status(401).json({
        success: false,
        message: error instanceof Error ? error.message : 'Error al refrescar token',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }

  /**
   * Obtiene el perfil del usuario autenticado
   */
  static async getProfile(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.userId;
      
      if (!userId) {
        res.status(401).json({
          success: false,
          message: 'Usuario no autenticado'
        });
        return;
      }
      
      const profile = await AuthService.getProfile(userId);
      
      res.status(200).json({
        success: true,
        message: 'Perfil obtenido exitosamente',
        data: profile
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error instanceof Error ? error.message : 'Error al obtener perfil',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }

  /**
   * Cierra la sesión del usuario (invalidación de token en el cliente)
   */
  static async logout(req: Request, res: Response) {
    try {
      // En una implementación más avanzada, aquí se podría invalidar el token
      // agregándolo a una lista negra en Redis o base de datos
      
      res.status(200).json({
        success: true,
        message: 'Sesión cerrada exitosamente'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al cerrar sesión',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }
}
