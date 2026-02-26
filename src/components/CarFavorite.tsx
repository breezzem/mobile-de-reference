//task is to craete save feature for fav cars
//frontend
//list of cars
//each car with favorite button
//clicking button add to fav
//show message - alert or toast
//diaplay the count 

//backend 
//get /api/cars - get list of cars
//post /api/favorites - add car to fav list
//valiadtion 
//return fav car with sucess mesggage

//frontend
//interface first 
//useState to manage fav cars
//fetch list of cars from backend
//useeffect to fetch cars on mount
//handleFavClick to add car to fav list
//display fav count and message
import React from 'react'
import { useState, useEffect } from 'react';

interface Car {
  id: string;
  make: string;
  model: string;
  price: number;
}
export default function CarList() {
    const [cars, setCars] = useState<Car[]>([]);
    const [loading, setLoading] = useState(true);
    const [favCars, setFavCars] = useState<Car[]>([]);
  
    const [message, setMessage] = useState('');
 const favCount = favCars.length;
    useEffect(() => {
        try {
            const fetchCars = async () => {
                const res = await fetch('/api/cars');
                if (!res.ok) throw new Error('Failed to fetch cars');
                const data = await res.json();
                setCars(data);
            };
            fetchCars();
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);
//empty string so add a check
if cars.length === 0 && !loading) return <div>No cars available</div>;
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  await fetch('/api/cars', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  });
  
  setFormData({ make: '', model: '', year: '', price: '' }); 
};

const handleFavClick = (car: Car) => {
    try {
        async function addToFavorites() {
            const res = await fetch('/api/favorites', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(car)
            });
            if (favCars.some(f => f.id === car.id)) {
    setMessage("Already in your favorites!");
    return;
  }
            if (!res.ok) throw new Error('Failed to add to favorites');
            const data = await res.json();
            setFavCars(prev => [...prev, data.car]);
            setFavCount(prev => prev + 1);
            setMessage('Car added to favorites');
        }
        addToFavorites();
    } catch (err) {
        console.error(err);
    }           
                
    if (loading) return <div>Loading cars...</div>; 
    return (
<div>
        <h2>Car List</h2>   
        {cars.map(car => (
            <div key={car.id}>
                <p>{car.make} {car.model}</p>
                <button onClick={() => handleFavClick(car)}>Favorite</button>
            </div>
        ))}
        <p>Favorites: {favCount}</p>
        {message && <p>{message}</p>}
</div>

//backend
//expresssrver setup
//in memory array to store fav cars
//post route to add fav car
//validation for incoming data
//return success message and fav car details
const express = require('express');
const app = express();
app.use(express.json());

// YOUR CODE HERE:
// 1. Create cars array
app.get('/api/cars', (req, res) => {
    try {
        const cars = [  
            { id: '1', make: 'BMW', model: '320i', price: 25000 },
            { id: '2', make: 'Audi', model: 'A4', price: 30000 },
            { id: '3', make: 'Mercedes', model: 'C300', price: 35000 }
        ];
        res.status(200).json(cars);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch cars' });
    }

});

// 2. Create favorites array
const favorites = [];
app.post('/api/favorites', (req, res) => {
    const { id, make, model, price } = req.body;
    const { id } = req.body;
    const isAlreadyFav = favorites.some(f => f.id === id);
    
    if (isAlreadyFav) {
        return res.status(400).json({ error: 'Car already favorited' });
    }
    if (!id || !make || !model || !price) {

        return res.status(400).json({ error: 'All fields are required' });
    }   
// 3. GET /api/cars endpoint
    const newFav = { id, make, model, price };
    favorites.push(newFav);
    res.status(201).json({ message: 'Car added to favorites', car: newFav });
});
// 4. POST /api/favorites endpoint with validation

