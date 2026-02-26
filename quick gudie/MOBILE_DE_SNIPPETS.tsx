// ========================================
// MOBILE.DE SPECIFIC SNIPPETS
// Copy/paste these for car marketplace tasks
// ========================================

import { useState, useEffect } from 'react';

// ========================================
// CAR INTERFACE (Copy this first!)
// ========================================

interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuelType: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
  imageUrl?: string;
}

// ========================================
// 1. CAR LISTING COMPONENT (Most Likely Task!)
// ========================================

export default function CarListing() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
  if (cars.length === 0) return <div>No cars available</div>;

  return (
    <div className="car-listing">
      <h1>Available Cars</h1>
      <p>{cars.length} cars found</p>
      
      <div className="cars-grid">
        {cars.map(car => (
          <div key={car.id} className="car-card">
            <h3>{car.make} {car.model}</h3>
            <p>Year: {car.year}</p>
            <p>Price: €{car.price.toLocaleString()}</p>
            <p>Mileage: {car.mileage.toLocaleString()} km</p>
            <p>Fuel: {car.fuelType}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ========================================
// 2. CAR LISTING WITH PRICE FILTER
// ========================================

export function CarListingWithFilter() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [priceFilter, setPriceFilter] = useState('all');

  useEffect(() => {
    // Fetch cars (same as above)
  }, []);

  const filteredCars = cars.filter(car => {
    if (priceFilter === 'all') return true;
    if (priceFilter === 'under20k') return car.price < 20000;
    if (priceFilter === '20k-40k') return car.price >= 20000 && car.price < 40000;
    if (priceFilter === 'over40k') return car.price >= 40000;
    return true;
  });

  return (
    <div>
      <select value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
        <option value="all">All Prices</option>
        <option value="under20k">Under €20,000</option>
        <option value="20k-40k">€20,000 - €40,000</option>
        <option value="over40k">Over €40,000</option>
      </select>

      <p>{filteredCars.length} cars found</p>

      {filteredCars.map(car => (
        <div key={car.id}>
          {car.make} {car.model} - €{car.price.toLocaleString()}
        </div>
      ))}
    </div>
  );
}

// ========================================
// 3. CAR SEARCH COMPONENT
// ========================================

export function CarSearch() {
  const [cars, setCars] = useState<Car[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const searchedCars = cars.filter(car =>
    car.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
    car.model.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search by make or model..."
      />

      <p>{searchedCars.length} cars found</p>

      {searchedCars.map(car => (
        <div key={car.id}>
          {car.make} {car.model}
        </div>
      ))}
    </div>
  );
}

// ========================================
// 4. ADD CAR FORM
// ========================================

export function AddCarForm() {
  const [formData, setFormData] = useState({
    make: '',
    model: '',
    year: '',
    price: '',
    mileage: '',
    fuelType: '' as Car['fuelType'] | ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.make || !formData.model) {
      alert('Make and model are required');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/cars', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          make: formData.make,
          model: formData.model,
          year: parseInt(formData.year),
          price: parseFloat(formData.price),
          mileage: parseInt(formData.mileage),
          fuelType: formData.fuelType
        })
      });

      if (response.ok) {
        setSuccess(true);
        setFormData({ make: '', model: '', year: '', price: '', mileage: '', fuelType: '' });
      }
    } catch (error) {
      alert('Failed to add car');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="make" value={formData.make} onChange={handleChange} placeholder="Make" />
      <input name="model" value={formData.model} onChange={handleChange} placeholder="Model" />
      <input name="year" type="number" value={formData.year} onChange={handleChange} placeholder="Year" />
      <input name="price" type="number" value={formData.price} onChange={handleChange} placeholder="Price" />
      <input name="mileage" type="number" value={formData.mileage} onChange={handleChange} placeholder="Mileage" />
      
      <select name="fuelType" value={formData.fuelType} onChange={handleChange}>
        <option value="">Select Fuel Type</option>
        <option value="Petrol">Petrol</option>
        <option value="Diesel">Diesel</option>
        <option value="Electric">Electric</option>
        <option value="Hybrid">Hybrid</option>
      </select>

      <button type="submit" disabled={loading}>
        {loading ? 'Adding...' : 'Add Car'}
      </button>

      {success && <p>Car added successfully!</p>}
    </form>
  );
}

// ========================================
// 5. DELETE CAR FUNCTION
// ========================================

async function deleteCar(carId: string) {
  try {
    const response = await fetch(`/api/cars/${carId}`, {
      method: 'DELETE'
    });

    if (!response.ok) {
      throw new Error('Failed to delete car');
    }

    return true;
  } catch (error) {
    console.error('Delete failed:', error);
    return false;
  }
}

// Usage in component:
function CarCardWithDelete({ car }: { car: Car }) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    const success = await deleteCar(car.id);
    
    if (success) {
      // Refresh list or remove from state
      alert('Car deleted');
    } else {
      alert('Delete failed');
    }
    
    setDeleting(false);
  };

  return (
    <div>
      <h3>{car.make} {car.model}</h3>
      <button onClick={handleDelete} disabled={deleting}>
        {deleting ? 'Deleting...' : 'Delete'}
      </button>
    </div>
  );
}

// ========================================
// 6. FAVORITE BUTTON COMPONENT
// ========================================

function FavoriteButton({ carId }: { carId: string }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleFavorite = async () => {
    setLoading(true);

    try {
      const method = isFavorite ? 'DELETE' : 'POST';
      const response = await fetch('/api/favorites', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ carId })
      });

      if (response.ok) {
        setIsFavorite(!isFavorite);
      }
    } catch (error) {
      alert('Failed to update favorite');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button onClick={toggleFavorite} disabled={loading}>
      {isFavorite ? '❤️ Favorited' : '🤍 Favorite'}
    </button>
  );
}

// ========================================
// 7. CAR CARD COMPONENT (Reusable)
// ========================================

interface CarCardProps {
  car: Car;
  onSelect?: (car: Car) => void;
}

function CarCard({ car, onSelect }: CarCardProps) {
  return (
    <div className="car-card">
      {car.imageUrl && <img src={car.imageUrl} alt={`${car.make} ${car.model}`} />}
      
      <h3>{car.make} {car.model}</h3>
      
      <div className="details">
        <p><strong>Year:</strong> {car.year}</p>
        <p><strong>Price:</strong> €{car.price.toLocaleString()}</p>
        <p><strong>Mileage:</strong> {car.mileage.toLocaleString()} km</p>
        <p><strong>Fuel:</strong> {car.fuelType}</p>
      </div>

      {onSelect && (
        <button onClick={() => onSelect(car)}>
          View Details
        </button>
      )}
    </div>
  );
}

// ========================================
// 8. MULTIPLE FILTERS COMBINED
// ========================================

function MultiFilterCarList() {
  const [cars, setCars] = useState<Car[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [priceFilter, setPriceFilter] = useState('all');
  const [fuelFilter, setFuelFilter] = useState('all');

  const filteredCars = cars.filter(car => {
    // Search filter
    const matchesSearch = searchTerm === '' ||
      car.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.model.toLowerCase().includes(searchTerm.toLowerCase());

    // Price filter
    let matchesPrice = true;
    if (priceFilter === 'under20k') matchesPrice = car.price < 20000;
    else if (priceFilter === '20k-40k') matchesPrice = car.price >= 20000 && car.price < 40000;
    else if (priceFilter === 'over40k') matchesPrice = car.price >= 40000;

    // Fuel filter
    const matchesFuel = fuelFilter === 'all' || car.fuelType === fuelFilter;

    return matchesSearch && matchesPrice && matchesFuel;
  });

  return (
    <div>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search..."
      />

      <select value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
        <option value="all">All Prices</option>
        <option value="under20k">Under €20,000</option>
        <option value="20k-40k">€20,000 - €40,000</option>
        <option value="over40k">Over €40,000</option>
      </select>

      <select value={fuelFilter} onChange={(e) => setFuelFilter(e.target.value)}>
        <option value="all">All Fuel Types</option>
        <option value="Petrol">Petrol</option>
        <option value="Diesel">Diesel</option>
        <option value="Electric">Electric</option>
        <option value="Hybrid">Hybrid</option>
      </select>

      <p>{filteredCars.length} cars found</p>

      {filteredCars.map(car => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
}

// ========================================
// END - MOBILE.DE SNIPPETS
// ========================================

/*
QUICK COPY/PASTE GUIDE:

TASK 1 - Display Cars:
→ Copy: CarListing component

TASK 2 - Add Price Filter:
→ Copy: CarListingWithFilter component

TASK 3 - Add Search:
→ Copy: CarSearch component

TASK 4 - Add Car Form:
→ Copy: AddCarForm component

TASK 5 - Delete Car:
→ Copy: deleteCar function + CarCardWithDelete

TASK 6 - Favorite Feature:
→ Copy: FavoriteButton component

TASK 7 - Multiple Filters:
→ Copy: MultiFilterCarList component

Always start with Car interface!
*/
