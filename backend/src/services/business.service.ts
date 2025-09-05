import prisma from '../config/database';
import { 
  CreateBusinessRequest, 
  UpdateBusinessRequest, 
  BusinessResponse,
  BusinessListResponse 
} from '../types/business.types';
import { UserRole } from '@prisma/client';

export class BusinessService {
  /**
   * Crea un nuevo negocio
   */
  static async createBusiness(data: CreateBusinessRequest, ownerId: string): Promise<BusinessResponse> {
    const business = await prisma.business.create({
      data: {
        ...data,
        ownerId,
        primaryColor: data.primaryColor || '#3B82F6',
        secondaryColor: data.secondaryColor || '#1E40AF'
      },
      include: {
        owner: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true
          }
        }
      }
    });

    return business as BusinessResponse;
  }

  /**
   * Obtiene un negocio por ID
   */
  static async getBusinessById(id: string): Promise<BusinessResponse | null> {
    const business = await prisma.business.findUnique({
      where: { id },
      include: {
        owner: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true
          }
        }
      }
    });

    return business as BusinessResponse | null;
  }

  /**
   * Obtiene negocios con paginación
   */
  static async getBusinesses(
    page: number = 1, 
    limit: number = 10,
    search?: string
  ): Promise<BusinessListResponse> {
    const skip = (page - 1) * limit;
    
    const where = search ? {
      OR: [
        { name: { contains: search, mode: 'insensitive' as const } },
        { description: { contains: search, mode: 'insensitive' as const } },
        { address: { contains: search, mode: 'insensitive' as const } }
      ]
    } : {};

    const [businesses, total] = await Promise.all([
      prisma.business.findMany({
        where,
        skip,
        take: limit,
        include: {
          owner: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true
            }
          }
        },
        orderBy: { createdAt: 'desc' }
      }),
      prisma.business.count({ where })
    ]);

    return {
      businesses: businesses as BusinessResponse[],
      total,
      page,
      limit
    };
  }

  /**
   * Actualiza un negocio
   */
  static async updateBusiness(
    id: string, 
    data: UpdateBusinessRequest, 
    userId: string,
    userRole: UserRole
  ): Promise<BusinessResponse> {
    // Verificar permisos
    const business = await prisma.business.findUnique({
      where: { id },
      include: { owner: true }
    });

    if (!business) {
      throw new Error('Negocio no encontrado');
    }

    // Solo el dueño puede actualizar su negocio
    if (userRole !== UserRole.OWNER || business.ownerId !== userId) {
      throw new Error('No tienes permisos para actualizar este negocio');
    }

    const updatedBusiness = await prisma.business.update({
      where: { id },
      data,
      include: {
        owner: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true
          }
        }
      }
    });

    return updatedBusiness as BusinessResponse;
  }

  /**
   * Elimina un negocio (soft delete)
   */
  static async deleteBusiness(id: string, userId: string, userRole: UserRole): Promise<void> {
    const business = await prisma.business.findUnique({
      where: { id }
    });

    if (!business) {
      throw new Error('Negocio no encontrado');
    }

    // Solo el dueño puede eliminar su negocio
    if (userRole !== UserRole.OWNER || business.ownerId !== userId) {
      throw new Error('No tienes permisos para eliminar este negocio');
    }

    await prisma.business.update({
      where: { id },
      data: { isActive: false }
    });
  }

  /**
   * Obtiene negocios por dueño
   */
  static async getBusinessesByOwner(ownerId: string): Promise<BusinessResponse[]> {
    const businesses = await prisma.business.findMany({
      where: { 
        ownerId,
        isActive: true 
      },
      include: {
        owner: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    return businesses as BusinessResponse[];
  }

  /**
   * Actualiza el logo del negocio
   */
  static async updateBusinessLogo(
    id: string, 
    logoUrl: string, 
    userId: string, 
    userRole: UserRole
  ): Promise<BusinessResponse> {
    const business = await prisma.business.findUnique({
      where: { id }
    });

    if (!business) {
      throw new Error('Negocio no encontrado');
    }

    if (userRole !== UserRole.OWNER || business.ownerId !== userId) {
      throw new Error('No tienes permisos para actualizar este negocio');
    }

    const updatedBusiness = await prisma.business.update({
      where: { id },
      data: { logo: logoUrl },
      include: {
        owner: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true
          }
        }
      }
    });

    return updatedBusiness as BusinessResponse;
  }
}

