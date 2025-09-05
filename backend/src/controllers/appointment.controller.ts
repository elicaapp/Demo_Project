import { Request, Response } from 'express';
import { AppointmentService } from '../services/appointment.service';
import { CreateAppointmentRequest, UpdateAppointmentRequest } from '../types/appointment.types';
import { AppointmentStatus } from '@prisma/client';

export class AppointmentController {
  /**
   * Crea una nueva cita
   */
  static async createAppointment(req: Request, res: Response): Promise<void> {
    try {
      const { businessId } = req.params;
      const data: CreateAppointmentRequest = req.body;
      const userId = req.user?.userId;
      const userRole = req.user?.role;

      if (!userId || !userRole) {
        res.status(401).json({
          success: false,
          message: 'Usuario no autenticado'
        });
        return;
      }

      const appointment = await AppointmentService.createAppointment(
        data, 
        businessId!, 
        userId!, 
        userRole!
      );

      res.status(201).json({
        success: true,
        message: 'Cita creada exitosamente',
        data: appointment
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Error al crear cita',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }

  /**
   * Obtiene una cita por ID
   */
  static async getAppointmentById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const appointment = await AppointmentService.getAppointmentById(id!);

      if (!appointment) {
        res.status(404).json({
          success: false,
          message: 'Cita no encontrada'
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Cita obtenida exitosamente',
        data: appointment
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener cita',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }

  /**
   * Obtiene citas de un negocio
   */
  static async getAppointmentsByBusiness(req: Request, res: Response): Promise<void> {
    try {
      const { businessId } = req.params;
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const status = req.query.status as AppointmentStatus;
      const dateFrom = req.query.dateFrom as string;
      const dateTo = req.query.dateTo as string;

      const result = await AppointmentService.getAppointmentsByBusiness(
        businessId!, 
        page, 
        limit, 
        status, 
        dateFrom, 
        dateTo
      );

      res.status(200).json({
        success: true,
        message: 'Citas obtenidas exitosamente',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener citas',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }

  /**
   * Obtiene citas de un cliente
   */
  static async getAppointmentsByClient(req: Request, res: Response): Promise<void> {
    try {
      const { clientId } = req.params;
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;

      const result = await AppointmentService.getAppointmentsByClient(clientId!, page, limit);

      res.status(200).json({
        success: true,
        message: 'Citas del cliente obtenidas exitosamente',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener citas del cliente',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }

  /**
   * Obtiene mis citas (del usuario autenticado)
   */
  static async getMyAppointments(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.userId;
      const userRole = req.user?.role;

      if (!userId || !userRole) {
        res.status(401).json({
          success: false,
          message: 'Usuario no autenticado'
        });
        return;
      }

      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;

      let result;
      if (userRole === 'CLIENT') {
        result = await AppointmentService.getAppointmentsByClient(userId, page, limit);
      } else {
        // Para dueños y empleados, obtener citas de sus negocios
        const businessId = req.query.businessId as string;
        if (!businessId) {
          res.status(400).json({
            success: false,
            message: 'ID del negocio es requerido'
          });
          return;
        }
        result = await AppointmentService.getAppointmentsByBusiness(businessId!, page, limit);
      }

      res.status(200).json({
        success: true,
        message: 'Mis citas obtenidas exitosamente',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener mis citas',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }

  /**
   * Actualiza una cita
   */
  static async updateAppointment(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const data: UpdateAppointmentRequest = req.body;
      const userId = req.user?.userId;
      const userRole = req.user?.role;

      if (!userId || !userRole) {
        res.status(401).json({
          success: false,
          message: 'Usuario no autenticado'
        });
        return;
      }

      const appointment = await AppointmentService.updateAppointment(id!, data, userId!, userRole!);

      res.status(200).json({
        success: true,
        message: 'Cita actualizada exitosamente',
        data: appointment
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Error al actualizar cita',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }

  /**
   * Cancela una cita
   */
  static async cancelAppointment(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const userId = req.user?.userId;
      const userRole = req.user?.role;

      if (!userId || !userRole) {
        res.status(401).json({
          success: false,
          message: 'Usuario no autenticado'
        });
        return;
      }

      const appointment = await AppointmentService.cancelAppointment(id!, userId!, userRole!);

      res.status(200).json({
        success: true,
        message: 'Cita cancelada exitosamente',
        data: appointment
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Error al cancelar cita',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }

  /**
   * Confirma una cita
   */
  static async confirmAppointment(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const userId = req.user?.userId;
      const userRole = req.user?.role;

      if (!userId || !userRole) {
        res.status(401).json({
          success: false,
          message: 'Usuario no autenticado'
        });
        return;
      }

      const appointment = await AppointmentService.confirmAppointment(id!, userId!, userRole!);

      res.status(200).json({
        success: true,
        message: 'Cita confirmada exitosamente',
        data: appointment
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Error al confirmar cita',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }

  /**
   * Obtiene citas por fecha (para calendario)
   */
  static async getAppointmentsByDate(req: Request, res: Response): Promise<void> {
    try {
      const { businessId, date } = req.params;

      const result = await AppointmentService.getAppointmentsByDate(businessId!, date!);

      res.status(200).json({
        success: true,
        message: 'Citas por fecha obtenidas exitosamente',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener citas por fecha',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }
}
