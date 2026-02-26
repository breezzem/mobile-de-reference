// Main practice component for displaying and managing cars
// This is the primary component for interview practice

import { useState, useEffect } from 'react';
import { Car } from '../types';
import { fetchCars, deleteCar, searchCars, updateCar } from '../mockApi';

export default function CarList() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch cars on component mount
  useEffect(() => {
    loadCars();
  }, []);

  // Listen for external notifications (e.g. Create component) to reload list
  useEffect(() => {
    const handler = () => loadCars();
    window.addEventListener('cars-updated', handler as EventListener);
    return () => window.removeEventListener('cars-updated', handler as EventListener);
  }, []);

  const loadCars = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetchCars();
      
      if (response.success) {
        setCars(response.data);
      } else {
        setError(response.error || 'Failed to load cars');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (carId: string) => {
    if (!confirm('Are you sure you want to delete this car?')) {
      return;
    }

    try {
      const response = await deleteCar(carId);
      
      if (response.success) {
        // Remove car from local state
        setCars(prevCars => prevCars.filter(car => car.id !== carId));
      } else {
        alert(response.error || 'Failed to delete car');
      }
    } catch (err) {
      alert('Error deleting car');
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      loadCars();
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await searchCars(searchTerm);
      
      if (response.success) {
        setCars(response.data);
      } else {
        setError(response.error || 'Search failed');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Search error');
    } finally {
      setLoading(false);
    }
  };

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editFields, setEditFields] = useState<Partial<Car>>({});

  const startEdit = (car: Car) => {
    setEditingId(car.id);
    setEditFields({ price: car.price, mileage: car.mileage, description: car.description, location: car.location });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditFields({});
  };

  const saveEdit = async (carId: string) => {
    try {
      const payload: Partial<Car> = {
        price: editFields.price,
        mileage: editFields.mileage,
        description: editFields.description,
        location: editFields.location
      };

      const res = await updateCar(carId, payload as any);
      if (res.success && res.data) {
        setCars(prev => prev.map(c => (c.id === carId ? res.data as Car : c)));
        setEditingId(null);
        setEditFields({});
      } else {
        alert(res.error || 'Failed to update car');
      }
    } catch (err) {
      alert('Error updating car');
    }
  };

  // Filter cars based on search term (client-side filtering as alternative)
  const filteredCars = searchTerm.trim()
    ? cars.filter(car =>
        car.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.model.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : cars;

  if (loading) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <p>Loading cars...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '20px', color: 'red' }}>
        <p>Error: {error}</p>
        <button onClick={loadCars}>Retry</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Car Marketplace</h1>
      
      {/* Search Section */}
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by make or model..."
          style={{
            padding: '8px',
            marginRight: '10px',
            width: '300px',
            fontSize: '14px'
          }}
        />
        <button
          onClick={handleSearch}
          style={{
            padding: '8px 16px',
            fontSize: '14px',
            cursor: 'pointer'
          }}
        >
          Search
        </button>
        {searchTerm && (
          <button
            onClick={() => {
              setSearchTerm('');
              loadCars();
            }}
            style={{
              padding: '8px 16px',
              marginLeft: '10px',
              fontSize: '14px',
              cursor: 'pointer'
            }}
          >
            Clear
          </button>
        )}
      </div>

      {/* Results Count */}
      <p style={{ marginBottom: '20px' }}>
        {filteredCars.length} {filteredCars.length === 1 ? 'car' : 'cars'} found
      </p>

      {/* Car List */}
      {filteredCars.length === 0 ? (
        <div style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
          <p>No cars found</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '20px' }}>
          {filteredCars.map(car => (
            <div
              key={car.id}
              style={{
                border: '1px solid #ddd',
                borderRadius: '8px',
                padding: '16px',
                backgroundColor: '#f9f9f9'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div>
                  <h2 style={{ margin: '0 0 8px 0' }}>
                    {car.make} {car.model}
                  </h2>
                  <div style={{ color: '#666', fontSize: '14px', lineHeight: '1.6' }}>
                    <p style={{ margin: '4px 0' }}>
                      <strong>Year:</strong> {car.year}
                    </p>
                    {editingId === car.id ? (
                      <>
                        <p style={{ margin: '4px 0' }}>
                          <strong>Price:</strong>{' '}
                          <input type="number" value={editFields.price ?? ''} onChange={e => setEditFields(f => ({ ...f, price: Number(e.target.value) }))} />
                        </p>
                        <p style={{ margin: '4px 0' }}>
                          <strong>Mileage:</strong>{' '}
                          <input type="number" value={editFields.mileage ?? ''} onChange={e => setEditFields(f => ({ ...f, mileage: Number(e.target.value) }))} />
                        </p>
                        <p style={{ margin: '4px 0' }}>
                          <strong>Fuel Type:</strong> {car.fuelType}
                        </p>
                        <p style={{ margin: '4px 0' }}>
                          <strong>Location:</strong>{' '}
                          <input value={editFields.location ?? ''} onChange={e => setEditFields(f => ({ ...f, location: e.target.value }))} />
                        </p>
                        <p style={{ margin: '4px 0' }}>
                          <strong>Description:</strong>{' '}
                          <input value={editFields.description ?? ''} onChange={e => setEditFields(f => ({ ...f, description: e.target.value }))} />
                        </p>
                      </>
                    ) : (
                      <>
                        <p style={{ margin: '4px 0' }}>
                          <strong>Price:</strong> €{car.price.toLocaleString()}
                        </p>
                        <p style={{ margin: '4px 0' }}>
                          <strong>Mileage:</strong> {car.mileage.toLocaleString()} km
                        </p>
                        <p style={{ margin: '4px 0' }}>
                          <strong>Fuel Type:</strong> {car.fuelType}
                        </p>
                        {car.location && (
                          <p style={{ margin: '4px 0' }}>
                            <strong>Location:</strong> {car.location}
                          </p>
                        )}
                        {car.description && (
                          <p style={{ margin: '4px 0', fontStyle: 'italic' }}>
                            {car.description}
                          </p>
                        )}
                      </>
                    )}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {editingId === car.id ? (
                    <>
                      <button onClick={() => saveEdit(car.id)} style={{ padding: '6px 12px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}>Save</button>
                      <button onClick={cancelEdit} style={{ padding: '6px 12px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}>Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEdit(car)} style={{ padding: '6px 12px', backgroundColor: '#0d6efd', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}>Edit</button>
                      <button
                        onClick={() => handleDelete(car.id)}
                        style={{
                          padding: '6px 12px',
                          backgroundColor: '#dc3545',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '12px'
                        }}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
