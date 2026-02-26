import React from 'react'
import { useState, useEffect } from 'react';

//from with make, mmodel, year,price, fueltype
//sunbmit to backend and save in memory array
//show suessfulsumbit messge or error mesgge
//displaylist of cars from the backend in grid 
interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  fuelType: string;
}

function Carlisting() {
    const [cars, setCars] = useState<Car[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const[formData, setFormData] = useState({
        make: '',
        model: '',
        year: '',
        price: '',
        fuelType: ''
    });
    const [success, setSuccess] = useState(false);

    useEffect(() => {
       const fetchCars = async () => {
            setLoading(true);
        try {            const res = await fetch('/api/cars');
            if (!res.ok) throw new Error('Failed to fetch cars');
            const data = await res.json();
            setCars(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error loading cars');
        } finally {
            setLoading(false);
        }
    }, []);

handlesubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
        const res = await fetch('/api/cars', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        if (!res.ok) throw new Error('Failed to submit car');
        const newCar = await res.json();
        setCars(prevCars => [...prevCars, newCar]);
        setSuccess(true);
        setFormData({
            make: '',
            model: '',
            year: '',
            price: '',
            fuelType: ''
        });
    } catch (err) {
        setError(err instanceof Error ? err.message : 'Error submitting car');
    }
  return (
    <div>Carlisting</div>
    <form onSubmit={handlesubmit}>
        <input name="make" value={formData.make} onChange={e => setFormData({...formData, make: e.target.value})} placeholder="Make" required />            
        <input name="model" value={formData.model} onChange={e => setFormData({...formData, model: e.target.value})} placeholder="Model" required />
        <input name="year" value={formData.year} onChange={e => setFormData({...formData, year: e.target.value})} placeholder="Year" type="number" required />
        <input name="price" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} placeholder="Price" type="number" required />
        <select name="fuelType" value={formData.fuelType} onChange={e => setFormData({...formData, fuelType: e.target.value})} required>            
            <option value="">Select Fuel Type</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="Electric">Electric</option>      
            <option value="Hybrid">Hybrid</option>
        </select>
        <button type="submit">Add Car</button>
    </form>
    {success && <div>Car added successfully!</div>}
    {error && <div>Error: {error}</div>}
    <div className="car-grid">
        {cars.map(car => (
            <div key={car.id} className="car-card">
                <h3>{car.make} {car.model}
                </h3>
                <p>Year: {car.year}</p>
                <p>Price: €{car.price.toLocaleString()}</p>
                <p>Fuel Type: {car.fuelType}</p>        
            </div>
        ))}
    </div>
  )
}

export default Carlisting

//backend 
//craete post api to add car to in memory array
//create get api to get list of cars
//validation of feild 
//return new car in response of post api
//return erroor if valdiation fails

//to  connet them the forms shpould sub,it to backend 
//handle the resposnse 
//update the ui