export interface Business {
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
  createdAt: string;
  updatedAt: string;
  owner: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
}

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

export interface BusinessListResponse {
  businesses: Business[];
  total: number;
  page: number;
  limit: number;
}
