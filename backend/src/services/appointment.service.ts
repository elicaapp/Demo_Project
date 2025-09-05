import prisma from '../config/database';
import { 
  CreateAppointmentRequest, 
  UpdateAppointmentRequest, 
  AppointmentResponse,
  AppointmentListResponse,
  AppointmentCalendarResponse
} from '../types/appointment.types';
import { UserRole, AppointmentStatus } from '@prisma/client';

export class AppointmentService {
  /**
   * Crea una nueva cita
   */
  static async createAppointment(
    data: CreateAppointmentRequest,
    businessId: string,
    userId: string,
    userRole: UserRole
  ): Promise<AppointmentResponse> {
    // Verificar que el servicio pertenezca al negocio
    const service = await prisma.service.findFirst({
      where: {
        id: data.serviceId,
        businessId,
        isActive: true
      }
    });

    if (!service) {
      throw new Error('Servicio no encontrado o no disponible');
    }

    // Verificar que el cliente existe
    const client = await prisma.user.findUnique({
      where: { id: data.clientId }
    });

    if (!client) {
      throw new Error('Cliente no encontrado');
    }

    // Verificar disponibilidad (simplificado - en producción sería más complejo)
    const appointmentDate = new Date(data.date);
    const existingAppointment = await prisma.appointment.findFirst({
      where: {
        businessId,
        date: {
          gte: new Date(appointmentDate.getTime() - 30 * 60000), // 30 minutos antes
          lte: new Date(appointmentDate.getTime() + 30 * 60000)  // 30 minutos después
        },
        status: {
          in: [AppointmentStatus.PENDING, AppointmentStatus.CONFIRMED]
        }
      }
    });

    if (existingAppointment) {
      throw new Error('Ya existe una cita en ese horario');
    }

    const appointment = await prisma.appointment.create({
      data: {
        date: appointmentDate,
        duration: data.duration,
        notes: data.notes || null,
        clientId: data.clientId,
        businessId,
        serviceId: data.serviceId,
        status: AppointmentStatus.PENDING
      },
      include: {
        client: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            phone: true
          }
        },
        business: {
          select: {
            id: true,
            name: true,
            address: true,
            phone: true
          }
        },
        service: {
          select: {
            id: true,
            name: true,
            duration: true,
            price: true,
            category: true
          }
        }
      }
    });

    return {
      ...appointment,
      service: {
        ...appointment.service,
        price: appointment.service.price.toNumber()
      }
    } as AppointmentResponse;
  }

  /**
   * Obtiene una cita por ID
   */
  static async getAppointmentById(id: string): Promise<AppointmentResponse | null> {
    const appointment = await prisma.appointment.findUnique({
      where: { id },
      include: {
        client: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            phone: true
          }
        },
        business: {
          select: {
            id: true,
            name: true,
            address: true,
            phone: true
          }
        },
        service: {
          select: {
            id: true,
            name: true,
            duration: true,
            price: true,
            category: true
          }
        }
      }
    });

    if (!appointment) return null;
    
    return {
      ...appointment,
      service: {
        ...appointment.service,
        price: appointment.service.price.toNumber()
      }
    } as AppointmentResponse;
  }

  /**
   * Obtiene citas de un negocio
   */
  static async getAppointmentsByBusiness(
    businessId: string,
    page: number = 1,
    limit: number = 10,
    status?: AppointmentStatus,
    dateFrom?: string,
    dateTo?: string
  ): Promise<AppointmentListResponse> {
    const skip = (page - 1) * limit;
    
    const where: any = { businessId };
    
    if (status) {
      where.status = status;
    }
    
    if (dateFrom || dateTo) {
      where.date = {};
      if (dateFrom) where.date.gte = new Date(dateFrom);
      if (dateTo) where.date.lte = new Date(dateTo);
    }

    const [appointments, total] = await Promise.all([
      prisma.appointment.findMany({
        where,
        skip,
        take: limit,
        include: {
          client: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
              phone: true
            }
          },
          business: {
            select: {
              id: true,
              name: true,
              address: true,
              phone: true
            }
          },
          service: {
            select: {
              id: true,
              name: true,
              duration: true,
              price: true,
              category: true
            }
          }
        },
        orderBy: { date: 'asc' }
      }),
      prisma.appointment.count({ where })
    ]);

    return {
      appointments: appointments.map(appointment => ({
        ...appointment,
        service: {
          ...appointment.service,
          price: appointment.service.price.toNumber()
        }
      })) as AppointmentResponse[],
      total,
      page,
      limit
    };
  }

  /**
   * Obtiene citas de un cliente
   */
  static async getAppointmentsByClient(
    clientId: string,
    page: number = 1,
    limit: number = 10
  ): Promise<AppointmentListResponse> {
    const skip = (page - 1) * limit;

    const [appointments, total] = await Promise.all([
      prisma.appointment.findMany({
        where: { clientId },
        skip,
        take: limit,
        include: {
          client: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
              phone: true
            }
          },
          business: {
            select: {
              id: true,
              name: true,
              address: true,
              phone: true
            }
          },
          service: {
            select: {
              id: true,
              name: true,
              duration: true,
              price: true,
              category: true
            }
          }
        },
        orderBy: { date: 'desc' }
      }),
      prisma.appointment.count({ where: { clientId } })
    ]);

    return {
      appointments: appointments.map(appointment => ({
        ...appointment,
        service: {
          ...appointment.service,
          price: appointment.service.price.toNumber()
        }
      })) as AppointmentResponse[],
      total,
      page,
      limit
    };
  }

  /**
   * Actualiza una cita
   */
  static async updateAppointment(
    id: string,
    data: UpdateAppointmentRequest,
    userId: string,
    userRole: UserRole
  ): Promise<AppointmentResponse> {
    const appointment = await prisma.appointment.findUnique({
      where: { id },
      include: { business: true }
    });

    if (!appointment) {
      throw new Error('Cita no encontrada');
    }

    // Verificar permisos
    const canUpdate = 
      userRole === UserRole.OWNER && appointment.business.ownerId === userId ||
      userRole === UserRole.CLIENT && appointment.clientId === userId;

    if (!canUpdate) {
      throw new Error('No tienes permisos para actualizar esta cita');
    }

    const updateData: any = { ...data };
    if (data.date) {
      updateData.date = new Date(data.date);
    }

    const updatedAppointment = await prisma.appointment.update({
      where: { id },
      data: updateData,
      include: {
        client: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            phone: true
          }
        },
        business: {
          select: {
            id: true,
            name: true,
            address: true,
            phone: true
          }
        },
        service: {
          select: {
            id: true,
            name: true,
            duration: true,
            price: true,
            category: true
          }
        }
      }
    });

    return {
      ...updatedAppointment,
      service: {
        ...updatedAppointment.service,
        price: updatedAppointment.service.price.toNumber()
      }
    } as AppointmentResponse;
  }

  /**
   * Cancela una cita
   */
  static async cancelAppointment(
    id: string,
    userId: string,
    userRole: UserRole
  ): Promise<AppointmentResponse> {
    return this.updateAppointment(id, { status: AppointmentStatus.CANCELLED }, userId, userRole);
  }

  /**
   * Confirma una cita
   */
  static async confirmAppointment(
    id: string,
    userId: string,
    userRole: UserRole
  ): Promise<AppointmentResponse> {
    return this.updateAppointment(id, { status: AppointmentStatus.CONFIRMED }, userId, userRole);
  }

  /**
   * Obtiene citas por fecha (para calendario)
   */
  static async getAppointmentsByDate(
    businessId: string,
    date: string
  ): Promise<AppointmentCalendarResponse> {
    const startDate = new Date(date);
    const endDate = new Date(date);
    endDate.setDate(endDate.getDate() + 1);

    const appointments = await prisma.appointment.findMany({
      where: {
        businessId,
        date: {
          gte: startDate,
          lt: endDate
        }
      },
      include: {
        client: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            phone: true
          }
        },
        business: {
          select: {
            id: true,
            name: true,
            address: true,
            phone: true
          }
        },
        service: {
          select: {
            id: true,
            name: true,
            duration: true,
            price: true,
            category: true
          }
        }
      },
      orderBy: { date: 'asc' }
    });

    return {
      date,
      appointments: appointments.map(appointment => ({
        ...appointment,
        service: {
          ...appointment.service,
          price: appointment.service.price.toNumber()
        }
      })) as AppointmentResponse[]
    };
  }
}
