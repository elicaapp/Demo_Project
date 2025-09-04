// Configuración de la API
export const API_CONFIG = {
  BASE_URL: __DEV__ 
    ? 'http://localhost:3000/api' 
    : 'https://your-production-api.com/api',
  TIMEOUT: 10000,
};

// Endpoints de la API
export const API_ENDPOINTS = {
  // Autenticación
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REFRESH_TOKEN: '/auth/refresh-token',
    PROFILE: '/auth/profile',
    LOGOUT: '/auth/logout',
  },
  
  // Usuarios
  USERS: {
    PROFILE: '/users/profile',
  },
  
  // Negocios
  BUSINESSES: {
    LIST: '/businesses',
    CREATE: '/businesses',
    GET_BY_ID: (id: string) => `/businesses/${id}`,
    UPDATE: (id: string) => `/businesses/${id}`,
    DELETE: (id: string) => `/businesses/${id}`,
    MY_BUSINESSES: '/businesses/my/businesses',
    UPDATE_LOGO: (id: string) => `/businesses/${id}/logo`,
  },
  
  // Servicios
  SERVICES: {
    BY_BUSINESS: (businessId: string) => `/services/business/${businessId}`,
    CREATE: (businessId: string) => `/services/business/${businessId}`,
    GET_BY_ID: (id: string) => `/services/${id}`,
    UPDATE: (id: string) => `/services/${id}`,
    DELETE: (id: string) => `/services/${id}`,
    BY_CATEGORY: (businessId: string, category: string) => 
      `/services/business/${businessId}/category/${category}`,
    CATEGORIES: (businessId: string) => `/services/business/${businessId}/categories`,
  },
  
  // Citas
  APPOINTMENTS: {
    BY_BUSINESS: (businessId: string) => `/appointments/business/${businessId}`,
    BY_CLIENT: (clientId: string) => `/appointments/client/${clientId}`,
    BY_DATE: (businessId: string, date: string) => 
      `/appointments/business/${businessId}/date/${date}`,
    CREATE: (businessId: string) => `/appointments/business/${businessId}`,
    GET_BY_ID: (id: string) => `/appointments/${id}`,
    UPDATE: (id: string) => `/appointments/${id}`,
    CANCEL: (id: string) => `/appointments/${id}/cancel`,
    CONFIRM: (id: string) => `/appointments/${id}/confirm`,
    MY_APPOINTMENTS: '/appointments/my/appointments',
  },
};
