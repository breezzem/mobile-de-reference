import { useState, useEffect } from 'react';

interface Car {
 id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  fuelType: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
 
} 


export default function CarListing() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);  
  const [priceFilter, setPriceFilter] = useState('all');

  useEffect(() => {
    const fetchCars = async () => {
      setLoading(true);
      try {
        const response = await fetch('/api/cars');
        if (!response.ok) throw new Error('Failed to fetch cars');
        const data = await response.json();
        setCars(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error loading cars');
      } finally {
        setLoading(false);
      }
    };
    fetchCars();
  }, []);

  
  if (loading) return <div>Loading cars...</div>;
  if (error) return <div>Error: {error}</div>;

const filteredCars = cars.filter(car => {
  if (priceFilter === 'all') return true;
  if (priceFilter === 'under20k') return car.price < 20000;
  if (priceFilter === '20k-40k') return car.price >= 20000 && car.price < 40000;
  if (priceFilter === 'over40k') return car.price >= 40000;
  return true;
});

  return (
    <>
    <div className="car-listings">
      <h2>Car Listings</h2>
       <div>
          <select value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
            <option value="all">All Prices</option>
            <option value="under20k">Under €20,000</option>
            <option value="20k-40k">€20,000 - €40,000</option>
            <option value="over40k">Over €40,000</option>
          </select>
        </div>
      <p>{filteredCars.length} cars found</p>
      {filteredCars.length === 0 ? (
        <p>No cars available</p>
      ) : (
        <div className="car-grid">
          {filteredCars.map(car => (
            <div key={car.id} className="car-card">
              <h3>{car.make} {car.model}</h3>
              <p>Year: {car.year}</p>
              <p>Price: €{car.price.toLocaleString()}</p>
              <p>Fuel Type: {car.fuelType}</p>
            </div>
          ))}
        </div>
       
        
      )}

    </div>
    </>
  )
}


export default function CarListingWithSearch() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

const seachCars = cars.filter(car => {
  const term = searchTerm.toLowerCase();
  return (
    car.make.toLowerCase().includes(term) ||
    car.model.toLowerCase().includes(term) 

  );  
  
  return (
    <div>
      <h2>Car Listings</h2>
      <input
        type="text"
        placeholder="Search by make or model"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
        <p>{seachCars.length} cars found</p>
      {seachCars.length === 0 ? (
        <p>No cars available</p>
      ) : (
        <div className="car-grid">   
          {seachCars.map(car => (
            <div key={car.id} className="car-card">
              <h3>{car.make} {car.model}</h3>     
            
      
            </div>
          ))}
        </div>
      )}
    
    </div>
  );
}



app.post('/api/cars', (req, res) => {
  const { make, model, year, price, fuelType } = req.body;  
 
  if (!make || !model || !year || !price || !fuelType) {
    return res.status(400).json({ error: 'All fields are required' });
  }

   const newCar = {
    id: Date.now().toString(),
    make,
    model,
    year,
    price,
    fuelType
  };
  
  cars.push(newCar);
  res.status(201).json(newCar);
});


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

  useEffect(() => {
    fetch('/api/car')
      .then(res => res.json())
      .then(data => setCars(data));
  }, []);

  if (loading) return <div>Loading cars...</div>;
 setLoading(false)
  return
  return (
    <div>
      {cars.map(car => (
        <div key={car.id}>
          {car.make} {car.model}
        </div>
      ))}
    </div>
  );
}
