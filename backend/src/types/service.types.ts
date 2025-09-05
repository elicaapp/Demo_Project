export interface CreateServiceRequest {
  name: string;
  description?: string;
  duration: number; // duración en minutos
  price: number;
  category?: string;
}

export interface UpdateServiceRequest {
  name?: string;
  description?: string;
  duration?: number;
  price?: number;
  category?: string;
  isActive?: boolean;
}

export interface ServiceResponse {
  id: string;
  name: string;
  description?: string;
  duration: number;
  price: number;
  category?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  business: {
    id: string;
    name: string;
  };
}

export interface ServiceListResponse {
  services: ServiceResponse[];
  total: number;
  page: number;
  limit: number;
}

