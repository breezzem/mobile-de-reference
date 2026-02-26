// TypeScript interfaces for mobile.de car marketplace

export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuelType: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
  imageUrl?: string;
  description?: string;
  location?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

export interface CarFilters {
  make?: string;
  minPrice?: number;
  maxPrice?: number;
  fuelType?: Car['fuelType'];
  minYear?: number;
  maxYear?: number;
}

export interface CreateCarRequest {
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuelType: Car['fuelType'];
  imageUrl?: string;
  description?: string;
  location?: string;
}
