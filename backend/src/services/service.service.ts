import prisma from '../config/database';
import { 
  CreateServiceRequest, 
  UpdateServiceRequest, 
  ServiceResponse,
  ServiceListResponse 
} from '../types/service.types';
import { UserRole } from '@prisma/client';

export class ServiceService {
  /**
   * Crea un nuevo servicio
   */
  static async createService(
    data: CreateServiceRequest, 
    businessId: string, 
    userId: string,
    userRole: UserRole
  ): Promise<ServiceResponse> {
    // Verificar que el usuario tenga permisos sobre el negocio
    const business = await prisma.business.findUnique({
      where: { id: businessId }
    });

    if (!business) {
      throw new Error('Negocio no encontrado');
    }

    if (userRole !== UserRole.OWNER || business.ownerId !== userId) {
      throw new Error('No tienes permisos para crear servicios en este negocio');
    }

    const service = await prisma.service.create({
      data: {
        ...data,
        businessId
      },
      include: {
        business: {
          select: {
            id: true,
            name: true
          }
        }
      }
    });

    return {
      ...service,
      price: service.price.toNumber()
    } as ServiceResponse;
  }

  /**
   * Obtiene un servicio por ID
   */
  static async getServiceById(id: string): Promise<ServiceResponse | null> {
    const service = await prisma.service.findUnique({
      where: { id },
      include: {
        business: {
          select: {
            id: true,
            name: true
          }
        }
      }
    });

    return service as ServiceResponse | null;
  }

  /**
   * Obtiene servicios de un negocio
   */
  static async getServicesByBusiness(
    businessId: string,
    page: number = 1,
    limit: number = 10,
    search?: string
  ): Promise<ServiceListResponse> {
    const skip = (page - 1) * limit;
    
    const where = {
      businessId,
      isActive: true,
      ...(search && {
        OR: [
          { name: { contains: search, mode: 'insensitive' as const } },
          { description: { contains: search, mode: 'insensitive' as const } },
          { category: { contains: search, mode: 'insensitive' as const } }
        ]
      })
    };

    const [services, total] = await Promise.all([
      prisma.service.findMany({
        where,
        skip,
        take: limit,
        include: {
          business: {
            select: {
              id: true,
              name: true
            }
          }
        },
        orderBy: { createdAt: 'desc' }
      }),
      prisma.service.count({ where })
    ]);

    return {
      services: services.map(service => ({
        ...service,
        price: service.price.toNumber()
      })) as ServiceResponse[],
      total,
      page,
      limit
    };
  }

  /**
   * Actualiza un servicio
   */
  static async updateService(
    id: string, 
    data: UpdateServiceRequest, 
    userId: string,
    userRole: UserRole
  ): Promise<ServiceResponse> {
    const service = await prisma.service.findUnique({
      where: { id },
      include: { business: true }
    });

    if (!service) {
      throw new Error('Servicio no encontrado');
    }

    // Verificar permisos
    if (userRole !== UserRole.OWNER || service.business.ownerId !== userId) {
      throw new Error('No tienes permisos para actualizar este servicio');
    }

    const updatedService = await prisma.service.update({
      where: { id },
      data,
      include: {
        business: {
          select: {
            id: true,
            name: true
          }
        }
      }
    });

    return {
      ...updatedService,
      price: updatedService.price.toNumber()
    } as ServiceResponse;
  }

  /**
   * Elimina un servicio (soft delete)
   */
  static async deleteService(id: string, userId: string, userRole: UserRole): Promise<void> {
    const service = await prisma.service.findUnique({
      where: { id },
      include: { business: true }
    });

    if (!service) {
      throw new Error('Servicio no encontrado');
    }

    if (userRole !== UserRole.OWNER || service.business.ownerId !== userId) {
      throw new Error('No tienes permisos para eliminar este servicio');
    }

    await prisma.service.update({
      where: { id },
      data: { isActive: false }
    });
  }

  /**
   * Obtiene servicios por categoría
   */
  static async getServicesByCategory(
    businessId: string, 
    category: string
  ): Promise<ServiceResponse[]> {
    const services = await prisma.service.findMany({
      where: {
        businessId,
        category,
        isActive: true
      },
      include: {
        business: {
          select: {
            id: true,
            name: true
          }
        }
      },
      orderBy: { name: 'asc' }
    });

    return services.map(service => ({
      ...service,
      price: service.price.toNumber()
    })) as ServiceResponse[];
  }

  /**
   * Obtiene todas las categorías de servicios de un negocio
   */
  static async getServiceCategories(businessId: string): Promise<string[]> {
    const categories = await prisma.service.findMany({
      where: {
        businessId,
        isActive: true,
        category: { not: null }
      },
      select: { category: true },
      distinct: ['category']
    });

    return categories
      .map(c => c.category)
      .filter((category): category is string => category !== null);
  }
}
