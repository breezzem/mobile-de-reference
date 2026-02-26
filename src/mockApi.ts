// Mock API functions to simulate backend calls
// These simulate async API requests with delays

import { Car, ApiResponse, CreateCarRequest } from './types';

// Mock data store (simulates database)
let mockCars: Car[] = [
  {
    id: '1',
    make: 'BMW',
    model: '320d',
    year: 2020,
    price: 35000,
    mileage: 45000,
    fuelType: 'Diesel',
    location: 'Berlin',
    description: 'Well maintained, full service history'
  },
  {
    id: '2',
    make: 'Mercedes-Benz',
    model: 'C-Class',
    year: 2021,
    price: 42000,
    mileage: 30000,
    fuelType: 'Petrol',
    location: 'Munich',
    description: 'Premium package, low mileage'
  },
  {
    id: '3',
    make: 'Tesla',
    model: 'Model 3',
    year: 2022,
    price: 45000,
    mileage: 15000,
    fuelType: 'Electric',
    location: 'Hamburg',
    description: 'Long range, autopilot included'
  },
  {
    id: '4',
    make: 'Audi',
    model: 'A4',
    year: 2019,
    price: 28000,
    mileage: 60000,
    fuelType: 'Diesel',
    location: 'Cologne',
    description: 'Good condition, one owner'
  },
  {
    id: '5',
    make: 'Volkswagen',
    model: 'Golf',
    year: 2020,
    price: 22000,
    mileage: 50000,
    fuelType: 'Petrol',
    location: 'Frankfurt',
    description: 'Popular model, reliable'
  },
  {
    id: '6',
    make: 'Toyota',
    model: 'Prius',
    year: 2021,
    price: 32000,
    mileage: 25000,
    fuelType: 'Hybrid',
    location: 'Stuttgart',
    description: 'Excellent fuel economy'
  }
];

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Fetch all cars
 * Simulates: GET /api/cars
 */
export async function fetchCars(): Promise<ApiResponse<Car[]>> {
  await delay(500); // Simulate network delay
  
  return {
    success: true,
    data: [...mockCars]
  };
}

/**
 * Fetch a single car by ID
 * Simulates: GET /api/cars/:id
 */
export async function fetchCarById(id: string): Promise<ApiResponse<Car | null>> {
  await delay(300);
  
  const car = mockCars.find(c => c.id === id);
  
  if (!car) {
    return {
      success: false,
      data: null,
      error: 'Car not found'
    };
  }
  
  return {
    success: true,
    data: car
  };
}

/**
 * Create a new car
 * Simulates: POST /api/cars
 */
export async function createCar(carData: CreateCarRequest): Promise<ApiResponse<Car>> {
  await delay(400);
  
  // Validation
  if (!carData.make || !carData.model) {
    return {
      success: false,
      data: {} as Car,
      error: 'Make and model are required'
    };
  }
  
  const newCar: Car = {
    id: String(mockCars.length + 1),
    ...carData
  };
  
  mockCars.push(newCar);
  
  return {
    success: true,
    data: newCar
  };
}

/**
 * Update an existing car
 * Simulates: PUT /api/cars/:id
 */
export async function updateCar(id: string, carData: Partial<CreateCarRequest>): Promise<ApiResponse<Car | null>> {
  await delay(400);
  
  const carIndex = mockCars.findIndex(c => c.id === id);
  
  if (carIndex === -1) {
    return {
      success: false,
      data: null,
      error: 'Car not found'
    };
  }
  
  mockCars[carIndex] = {
    ...mockCars[carIndex],
    ...carData
  };
  
  return {
    success: true,
    data: mockCars[carIndex]
  };
}

/**
 * Delete a car
 * Simulates: DELETE /api/cars/:id
 */
export async function deleteCar(id: string): Promise<ApiResponse<boolean>> {
  await delay(300);
  
  const carIndex = mockCars.findIndex(c => c.id === id);
  
  if (carIndex === -1) {
    return {
      success: false,
      data: false,
      error: 'Car not found'
    };
  }
  
  mockCars.splice(carIndex, 1);
  
  return {
    success: true,
    data: true
  };
}

/**
 * Search cars by make or model
 * Simulates: GET /api/cars/search?q=query
 */
export async function searchCars(query: string): Promise<ApiResponse<Car[]>> {
  await delay(300);
  
  const lowerQuery = query.toLowerCase();
  const results = mockCars.filter(car =>
    car.make.toLowerCase().includes(lowerQuery) ||
    car.model.toLowerCase().includes(lowerQuery)
  );
  
  return {
    success: true,
    data: results
  };
}
