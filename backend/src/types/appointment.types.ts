import { AppointmentStatus } from '@prisma/client';

export interface CreateAppointmentRequest {
  date: string; // ISO string
  duration: number; // duración en minutos
  notes?: string;
  serviceId: string;
  clientId: string;
}

export interface UpdateAppointmentRequest {
  date?: string;
  duration?: number;
  status?: AppointmentStatus;
  notes?: string;
}

export interface AppointmentResponse {
  id: string;
  date: Date;
  duration: number;
  status: AppointmentStatus;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  client: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
  };
  business: {
    id: string;
    name: string;
    address: string;
    phone: string;
  };
  service: {
    id: string;
    name: string;
    duration: number;
    price: number;
    category?: string;
  };
}

export interface AppointmentListResponse {
  appointments: AppointmentResponse[];
  total: number;
  page: number;
  limit: number;
}

export interface AppointmentCalendarResponse {
  date: string; // YYYY-MM-DD
  appointments: AppointmentResponse[];
}

