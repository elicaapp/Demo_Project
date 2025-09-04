export interface Service {
  id: string;
  name: string;
  description?: string;
  duration: number; // duración en minutos
  price: number;
  category?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  business: {
    id: string;
    name: string;
  };
}

export interface CreateServiceRequest {
  name: string;
  description?: string;
  duration: number;
  price: number;
  category?: string;
}

export interface ServiceListResponse {
  services: Service[];
  total: number;
  page: number;
  limit: number;
}
