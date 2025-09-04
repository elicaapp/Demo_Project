export interface Appointment {
  id: string;
  date: string;
  duration: number;
  status: 'PENDING' | 'CONFIRMED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW';
  notes?: string;
  createdAt: string;
  updatedAt: string;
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

export interface CreateAppointmentRequest {
  date: string;
  duration: number;
  notes?: string;
  serviceId: string;
  clientId: string;
}

export interface AppointmentListResponse {
  appointments: Appointment[];
  total: number;
  page: number;
  limit: number;
}

export interface AppointmentCalendarResponse {
  date: string;
  appointments: Appointment[];
}
