import jwt, { SignOptions } from 'jsonwebtoken';
import { config } from '../config';
import { JWTPayload } from '../types/auth.types';

export class JWTUtil {
  /**
   * Genera un token de acceso JWT
   */
  static generateAccessToken(payload: JWTPayload): string {
    return jwt.sign(payload, config.jwtSecret, {
      expiresIn: config.jwtExpiresIn,
    } as SignOptions);
  }

  /**
   * Genera un token de refresh JWT
   */
  static generateRefreshToken(payload: JWTPayload): string {
    return jwt.sign(payload, config.jwtRefreshSecret, {
      expiresIn: config.jwtRefreshExpiresIn,
    } as SignOptions);
  }

  /**
   * Verifica un token de acceso JWT
   */
  static verifyAccessToken(token: string): JWTPayload {
    try {
      return jwt.verify(token, config.jwtSecret) as JWTPayload;
    } catch (error) {
      throw new Error('Token de acceso inválido o expirado');
    }
  }

  /**
   * Verifica un token de refresh JWT
   */
  static verifyRefreshToken(token: string): JWTPayload {
    try {
      return jwt.verify(token, config.jwtRefreshSecret) as JWTPayload;
    } catch (error) {
      throw new Error('Token de refresh inválido o expirado');
    }
  }

  /**
   * Decodifica un token JWT sin verificar (para obtener información)
   */
  static decodeToken(token: string): JWTPayload | null {
    try {
      return jwt.decode(token) as JWTPayload;
    } catch (error) {
      return null;
    }
  }
}
