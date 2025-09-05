import { Request, Response } from 'express';
import { ServiceService } from '../services/service.service';
import { CreateServiceRequest, UpdateServiceRequest } from '../types/service.types';

export class ServiceController {
  /**
   * Crea un nuevo servicio
   */
  static async createService(req: Request, res: Response): Promise<void> {
    try {
      const { businessId } = req.params;
      const data: CreateServiceRequest = req.body;
      const userId = req.user?.userId;
      const userRole = req.user?.role;

      if (!userId || !userRole) {
        res.status(401).json({
          success: false,
          message: 'Usuario no autenticado'
        });
        return;
      }

      const service = await ServiceService.createService(data, businessId!, userId!, userRole!);

      res.status(201).json({
        success: true,
        message: 'Servicio creado exitosamente',
        data: service
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Error al crear servicio',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }

  /**
   * Obtiene un servicio por ID
   */
  static async getServiceById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const service = await ServiceService.getServiceById(id!);

      if (!service) {
        res.status(404).json({
          success: false,
          message: 'Servicio no encontrado'
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Servicio obtenido exitosamente',
        data: service
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener servicio',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }

  /**
   * Obtiene servicios de un negocio
   */
  static async getServicesByBusiness(req: Request, res: Response): Promise<void> {
    try {
      const { businessId } = req.params;
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const search = req.query.search as string;

      const result = await ServiceService.getServicesByBusiness(businessId!, page, limit, search);

      res.status(200).json({
        success: true,
        message: 'Servicios obtenidos exitosamente',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener servicios',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }

  /**
   * Actualiza un servicio
   */
  static async updateService(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const data: UpdateServiceRequest = req.body;
      const userId = req.user?.userId;
      const userRole = req.user?.role;

      if (!userId || !userRole) {
        res.status(401).json({
          success: false,
          message: 'Usuario no autenticado'
        });
        return;
      }

      const service = await ServiceService.updateService(id!, data, userId!, userRole!);

      res.status(200).json({
        success: true,
        message: 'Servicio actualizado exitosamente',
        data: service
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Error al actualizar servicio',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }

  /**
   * Elimina un servicio
   */
  static async deleteService(req: Request, res: Response): Promise<void> {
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

      await ServiceService.deleteService(id!, userId!, userRole!);

      res.status(200).json({
        success: true,
        message: 'Servicio eliminado exitosamente'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Error al eliminar servicio',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }

  /**
   * Obtiene servicios por categoría
   */
  static async getServicesByCategory(req: Request, res: Response): Promise<void> {
    try {
      const { businessId, category } = req.params;
      const services = await ServiceService.getServicesByCategory(businessId!, category!);

      res.status(200).json({
        success: true,
        message: 'Servicios por categoría obtenidos exitosamente',
        data: services
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener servicios por categoría',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }

  /**
   * Obtiene categorías de servicios
   */
  static async getServiceCategories(req: Request, res: Response): Promise<void> {
    try {
      const { businessId } = req.params;
      const categories = await ServiceService.getServiceCategories(businessId!);

      res.status(200).json({
        success: true,
        message: 'Categorías obtenidas exitosamente',
        data: categories
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener categorías',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }
}
