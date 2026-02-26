import React, { useState } from 'react'
import { useState } from 'react';

interface Car {
  id: string;
    make: string;       
    model: string;
    year: number;
    price: number;
    fuelType: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
}

export default function CarPagination() {
     const[currentPage, setCurrentPage] = useState(1);
        const carsPerPage = 5;      
        const totalPages = Math.ceil(cars.length / carsPerPage);
        const startIndex = (currentPage - 1) * carsPerPage;
        const endIndex = startIndex + carsPerPage;  
        const currentCars = cars.slice(startIndex, endIndex);   
    
    const handleNext = () => {
        if(currentPage < totalPages) {
            setCurrentPage(prev => prev + 1);
        }
    }
    const handlePrevious = () => {
        if(currentPage > 1) {
            setCurrentPage(prev => prev - 1);
        }
    }   
  return (
    <><div>Car Pagination</div><div className="car-listings">
          {currentCars.map(car => (
              <div key={car.id}>
                  {car.make} {car.model} - €{car.price.toLocaleString()}
              </div>
          ))}
          <div>
              <button onClick={handlePrevious} disabled={currentPage === 1}>Previous</button>
              <span> Page {currentPage} of {totalPages} </span>
              <button onClick={handleNext} disabled={currentPage === totalPages}>Next</button>
          </div>

          )
          }
      </></>
