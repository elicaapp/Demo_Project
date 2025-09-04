import prisma from '../config/database';
import { JWTUtil } from '../utils/jwt.util';
import { PasswordUtil } from '../utils/password.util';
import { 
  LoginRequest, 
  RegisterRequest, 
  AuthResponse, 
  RefreshTokenRequest,
  JWTPayload
} from '../types/auth.types';
import { UserRole } from '@prisma/client';

export class AuthService {
  /**
   * Registra un nuevo usuario
   */
  static async register(data: RegisterRequest): Promise<AuthResponse> {
    const { email, password, firstName, lastName, phone, role = UserRole.CLIENT } = data;

    // Verificar si el usuario ya existe
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      throw new Error('El usuario con este email ya existe');
    }

    // Validar fortaleza de la contraseña
    const passwordValidation = PasswordUtil.validatePasswordStrength(password);
    if (!passwordValidation.isValid) {
      throw new Error(`Contraseña inválida: ${passwordValidation.errors.join(', ')}`);
    }

    // Encriptar contraseña
    const hashedPassword = await PasswordUtil.hashPassword(password);

    // Crear usuario
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        firstName,
        lastName,
        phone: phone || null,
        role
      }
    });

    // Generar tokens
    const payload: JWTPayload = {
      userId: user.id,
      email: user.email,
      role: user.role
    };

    const accessToken = JWTUtil.generateAccessToken(payload);
    const refreshToken = JWTUtil.generateRefreshToken(payload);

    return {
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role
      },
      accessToken,
      refreshToken
    };
  }

  /**
   * Autentica un usuario existente
   */
  static async login(data: LoginRequest): Promise<AuthResponse> {
    const { email, password } = data;

    // Buscar usuario
    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user) {
      throw new Error('Credenciales inválidas');
    }

    if (!user.isActive) {
      throw new Error('La cuenta está desactivada');
    }

    // Verificar contraseña
    const isPasswordValid = await PasswordUtil.comparePassword(password, user.password);
    if (!isPasswordValid) {
      throw new Error('Credenciales inválidas');
    }

    // Obtener businessId si es dueño
    let businessId: string | undefined;
    if (user.role === UserRole.OWNER) {
      const business = await prisma.business.findFirst({
        where: { ownerId: user.id }
      });
      businessId = business?.id;
    }

    // Generar tokens
    const payload: JWTPayload = {
      userId: user.id,
      email: user.email,
      role: user.role,
      businessId
    };

    const accessToken = JWTUtil.generateAccessToken(payload);
    const refreshToken = JWTUtil.generateRefreshToken(payload);

    return {
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        businessId
      },
      accessToken,
      refreshToken
    };
  }

  /**
   * Refresca un token de acceso
   */
  static async refreshToken(data: RefreshTokenRequest): Promise<{ accessToken: string }> {
    const { refreshToken } = data;

    try {
      const payload = JWTUtil.verifyRefreshToken(refreshToken);
      
      // Verificar que el usuario aún existe y está activo
      const user = await prisma.user.findUnique({
        where: { id: payload.userId }
      });

      if (!user || !user.isActive) {
        throw new Error('Usuario no encontrado o inactivo');
      }

      // Obtener businessId si es dueño
      let businessId: string | undefined;
      if (user.role === UserRole.OWNER) {
        const business = await prisma.business.findFirst({
          where: { ownerId: user.id }
        });
        businessId = business?.id;
      }

      // Generar nuevo token de acceso
      const newPayload: JWTPayload = {
        userId: user.id,
        email: user.email,
        role: user.role,
        businessId
      };

      const accessToken = JWTUtil.generateAccessToken(newPayload);

      return { accessToken };
    } catch (error) {
      throw new Error('Token de refresh inválido o expirado');
    }
  }

  /**
   * Obtiene el perfil del usuario autenticado
   */
  static async getProfile(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        role: true,
        isActive: true,
        createdAt: true,
        updatedAt: true
      }
    });

    if (!user) {
      throw new Error('Usuario no encontrado');
    }

    return user;
  }
}
