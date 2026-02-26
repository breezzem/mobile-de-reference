import React from "react";
import { useState } from "react";

interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  fuelType: "Petrol" | "Diesel" | "Electric" | "Hybrid";
}

const cars: Car[] = [
  { id: "1", make: "Toyota", model: "Corolla", year: 2020, price: 20000, fuelType: "Petrol" },
  { id: "2", make: "Honda", model: "Civic", year: 2019, price: 22000, fuelType: "Diesel" },
  { id: "3", make: "Tesla", model: "Model 3", year: 2021, price: 35000, fuelType: "Electric" },
  { id: "4", make: "Ford", model: "Focus", year: 2018, price: 18000, fuelType: "Hybrid" },
];

export const CarFilter = () => {
  const [filter, setFilter] = useState("");
  
  // Filter cars by fuel type
  const filteredCars = cars.filter((car) => {
    if (filter === "") return true;
    return car.fuelType === filter;
  });

  return (
    <div>
      <h2>Car Filter</h2>
      
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="">All</option>
        <option value="Petrol">Petrol</option>
        <option value="Diesel">Diesel</option>
        <option value="Electric">Electric</option>
        <option value="Hybrid">Hybrid</option>
      </select>
      
      <p>Filtered Count: {filteredCars.length}</p>
      
      {filteredCars.map((car) => (
        <div key={car.id}>
          {car.make} {car.model} - €{car.price.toLocaleString()}
        </div>
      ))}
    </div>
  );
};