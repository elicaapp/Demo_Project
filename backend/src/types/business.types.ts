import { UserRole } from '@prisma/client';

export interface CreateBusinessRequest {
  name: string;
  description?: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  primaryColor?: string;
  secondaryColor?: string;
}

export interface UpdateBusinessRequest {
  name?: string;
  description?: string;
  address?: string;
  phone?: string;
  email?: string;
  website?: string;
  primaryColor?: string;
  secondaryColor?: string;
}

export interface BusinessResponse {
  id: string;
  name: string;
  description?: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  logo?: string;
  primaryColor: string;
  secondaryColor: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  owner: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
}

export interface BusinessListResponse {
  businesses: BusinessResponse[];
  total: number;
  page: number;
  limit: number;
}

