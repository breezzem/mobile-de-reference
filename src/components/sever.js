const express = require('express');
const app = express();
app.use(express.json());

let cars = [
    { id: 1, make: 'Toyota', model: 'Camry', year: 2020, price: 20000, fuelType: 'Gasoline' },  
    { id: 2, make: 'Honda', model: 'Civic', year: 2019, price: 18000, fuelType: 'Gasoline' },
    { id: 3, make: 'Tesla', model: 'Model 3', year: 2021, price: 35000, fuelType: 'Electric' }
];

app.get('/api/cars', (req, res) => {

    try {
        res.status(200).json(cars);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch cars' });
    }
    //do error handling
});

app.post('/api/cars', (req, res) => {
    //get data from req.body
    //validation
    //create new car
    //add to arry
    //return to 201 or 400
     //do error handling
     //validation
     //craetion new car with id
     //add to array
     //return to 201 or 400
     //do error handling
    try {
        if (!req.body.make || !req.body.model || !req.body.year || !req.body.price || !req.body.fuelType) {
            return res.status(400).json({ error: 'All fields are required' });
        }
        const newCar = {
            id: cars.length + 1,//cam use date.now() or uuid
            make: req.body.make,
            model: req.body.model,
            year: req.body.year,
            price: req.body.price,
            fuelType: req.body.fuelType
        };
        cars.push(newCar);
        res.status(201).json(newCar);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create car' });
    }
});



app.listen(3000, () => {
  console.log('Server is running on port 3000');
});