import { Request, Response } from 'express';
import { BusinessService } from '../services/business.service';
import { CreateBusinessRequest, UpdateBusinessRequest } from '../types/business.types';

export class BusinessController {
  /**
   * Crea un nuevo negocio
   */
  static async createBusiness(req: Request, res: Response): Promise<void> {
    try {
      const data: CreateBusinessRequest = req.body;
      const userId = req.user?.userId;

      if (!userId) {
        res.status(401).json({
          success: false,
          message: 'Usuario no autenticado'
        });
        return;
      }

      const business = await BusinessService.createBusiness(data, userId);

      res.status(201).json({
        success: true,
        message: 'Negocio creado exitosamente',
        data: business
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Error al crear negocio',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }

  /**
   * Obtiene un negocio por ID
   */
  static async getBusinessById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const business = await BusinessService.getBusinessById(id!);

      if (!business) {
        res.status(404).json({
          success: false,
          message: 'Negocio no encontrado'
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Negocio obtenido exitosamente',
        data: business
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener negocio',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }

  /**
   * Obtiene lista de negocios
   */
  static async getBusinesses(req: Request, res: Response): Promise<void> {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const search = req.query.search as string;

      const result = await BusinessService.getBusinesses(page, limit, search);

      res.status(200).json({
        success: true,
        message: 'Negocios obtenidos exitosamente',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener negocios',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }

  /**
   * Actualiza un negocio
   */
  static async updateBusiness(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const data: UpdateBusinessRequest = req.body;
      const userId = req.user?.userId;
      const userRole = req.user?.role;

      if (!userId || !userRole) {
        res.status(401).json({
          success: false,
          message: 'Usuario no autenticado'
        });
        return;
      }

      const business = await BusinessService.updateBusiness(id!, data, userId!, userRole!);

      res.status(200).json({
        success: true,
        message: 'Negocio actualizado exitosamente',
        data: business
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Error al actualizar negocio',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }

  /**
   * Elimina un negocio
   */
  static async deleteBusiness(req: Request, res: Response): Promise<void> {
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

      await BusinessService.deleteBusiness(id!, userId!, userRole!);

      res.status(200).json({
        success: true,
        message: 'Negocio eliminado exitosamente'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Error al eliminar negocio',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }

  /**
   * Obtiene negocios del usuario autenticado
   */
  static async getMyBusinesses(req: Request, res: Response): Promise<void> {
    try {
      const userId = req.user?.userId;

      if (!userId) {
        res.status(401).json({
          success: false,
          message: 'Usuario no autenticado'
        });
        return;
      }

      const businesses = await BusinessService.getBusinessesByOwner(userId);

      res.status(200).json({
        success: true,
        message: 'Mis negocios obtenidos exitosamente',
        data: businesses
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error al obtener mis negocios',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }

  /**
   * Actualiza el logo del negocio
   */
  static async updateBusinessLogo(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { logoUrl } = req.body;
      const userId = req.user?.userId;
      const userRole = req.user?.role;

      if (!userId || !userRole) {
        res.status(401).json({
          success: false,
          message: 'Usuario no autenticado'
        });
        return;
      }

      if (!logoUrl) {
        res.status(400).json({
          success: false,
          message: 'URL del logo es requerida'
        });
        return;
      }

      const business = await BusinessService.updateBusinessLogo(id!, logoUrl, userId!, userRole!);

      res.status(200).json({
        success: true,
        message: 'Logo actualizado exitosamente',
        data: business
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Error al actualizar logo',
        error: error instanceof Error ? error.message : 'Error desconocido'
      });
    }
  }
}
