// ========================================
// BACKEND (NODE.JS + EXPRESS) CHEAT SHEET
// Keep this open during interview!
// ========================================
const express = require('express');
const app = express();
app.use(express.json());

//bascis js str

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
// ========================================
// 1. BASIC SERVER SETUP
// ========================================

const express = require('express');
const app = express();

// Middleware
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// ========================================
// 2. GET REQUEST (Fetch Data)
// ========================================

// Get all items
app.get('/api/cars', (req, res) => {
  try {
    // In real app: fetch from database
    const cars = [
      { id: '1', make: 'BMW', model: '320i', price: 25000 }
    ];
    
    res.status(200).json(cars);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch cars' });
  }
});

// Get single item by ID
app.get('/api/cars/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    // Find car (in real app: query database)
    const car = cars.find(c => c.id === id);
    
    if (!car) {
      return res.status(404).json({ error: 'Car not found' });
    }
    
    res.status(200).json(car);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch car' });
  }
});

// ========================================
// 3. POST REQUEST (Create Data)
// ========================================

app.post('/api/cars', (req, res) => {
  try {
    const { make, model, year, price, fuelType } = req.body;
    
    // VALIDATION (ALWAYS DO THIS!)
    if (!make || !model || !year || !price || !fuelType) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    
    // Additional validation
    if (year < 1900 || year > new Date().getFullYear() + 1) {
      return res.status(400).json({ error: 'Invalid year' });
    }
    
    if (price <= 0) {
      return res.status(400).json({ error: 'Price must be greater than 0' });
    }
    
    const validFuelTypes = ['Petrol', 'Diesel', 'Electric', 'Hybrid'];
    if (!validFuelTypes.includes(fuelType)) {
      return res.status(400).json({ error: 'Invalid fuel type' });
    }
    
    // Create new car
    const newCar = {
      id: Date.now().toString(), // In real app: use UUID
      make,
      model,
      year: parseInt(year),
      price: parseFloat(price),
      fuelType
    };
    
    // Save to database (in real app)
    cars.push(newCar);
    
    res.status(201).json(newCar); // 201 = Created
  } catch (error) {
    res.status(500).json({ error: 'Failed to create car' });
  }
});

// ========================================
// 4. PUT REQUEST (Update Data)
// ========================================

app.put('/api/cars/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { make, model, year, price, fuelType } = req.body;
    
    // Find car
    const carIndex = cars.findIndex(c => c.id === id);
    
    if (carIndex === -1) {
      return res.status(404).json({ error: 'Car not found' });
    }
    
    // Validation
    if (!make || !model || !year || !price || !fuelType) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    
    // Update car
    cars[carIndex] = {
      id,
      make,
      model,
      year: parseInt(year),
      price: parseFloat(price),
      fuelType
    };
    
    res.status(200).json(cars[carIndex]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update car' });
  }
});

// ========================================
// 5. DELETE REQUEST (Remove Data)
// ========================================

app.delete('/api/cars/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    // Find car
    const carIndex = cars.findIndex(c => c.id === id);
    
    if (carIndex === -1) {
      return res.status(404).json({ error: 'Car not found' });
    }
    
    // Remove car
    const deletedCar = cars.splice(carIndex, 1)[0];
    
    res.status(200).json({ 
      message: 'Car deleted successfully',
      car: deletedCar 
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete car' });
  }
});

// ========================================
// 6. QUERY PARAMETERS (Filtering)
// ========================================

// GET /api/cars?maxPrice=30000&fuelType=Electric
app.get('/api/cars', (req, res) => {
  try {
    let results = [...cars];
    
    // Filter by maxPrice if provided
    if (req.query.maxPrice) {
      const maxPrice = parseFloat(req.query.maxPrice);
      results = results.filter(car => car.price <= maxPrice);
    }
    
    // Filter by fuelType if provided
    if (req.query.fuelType) {
      results = results.filter(car => car.fuelType === req.query.fuelType);
    }
    
    res.status(200).json(results);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch cars' });
  }
});

// ========================================
// 7. ERROR HANDLING MIDDLEWARE
// ========================================

// 404 handler (must be after all routes)
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Global error handler (must be last)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// ========================================
// 8. HTTP STATUS CODES (MEMORIZE THESE!)
// ========================================

// Success
// 200 OK - General success
// 201 Created - Resource created (POST)
// 204 No Content - Success with no body (DELETE)

// Client Errors
// 400 Bad Request - Invalid input/validation error
// 401 Unauthorized - Authentication required
// 403 Forbidden - Authenticated but no permission
// 404 Not Found - Resource doesn't exist

// Server Errors
// 500 Internal Server Error - Server-side error

// ========================================
// 9. VALIDATION HELPER FUNCTION
// ========================================

function validateCar(data) {
  const errors = [];
  
  if (!data.make) errors.push('Make is required');
  if (!data.model) errors.push('Model is required');
  if (!data.year) errors.push('Year is required');
  if (!data.price) errors.push('Price is required');
  if (!data.fuelType) errors.push('Fuel type is required');
  
  if (data.year && (data.year < 1900 || data.year > new Date().getFullYear() + 1)) {
    errors.push('Invalid year');
  }
  
  if (data.price && data.price <= 0) {
    errors.push('Price must be greater than 0');
  }
  
  const validFuelTypes = ['Petrol', 'Diesel', 'Electric', 'Hybrid'];
  if (data.fuelType && !validFuelTypes.includes(data.fuelType)) {
    errors.push('Invalid fuel type');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

// Usage:
app.post('/api/cars', (req, res) => {
  const validation = validateCar(req.body);
  
  if (!validation.isValid) {
    return res.status(400).json({ errors: validation.errors });
  }
  
  // Proceed with creating car...
});

// ========================================
// 10. ASYNC/AWAIT WITH DATABASE
// ========================================

// If using a database (MongoDB, PostgreSQL, etc.)
app.get('/api/cars', async (req, res) => {
  try {
    // Example with MongoDB
    const cars = await Car.find();
    
    // Example with PostgreSQL
    // const cars = await db.query('SELECT * FROM cars');
    
    res.status(200).json(cars);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Failed to fetch cars' });
  }
});

// ========================================
// 11. CORS (If Frontend on Different Port)
// ========================================

const cors = require('cors');

// Allow all origins (development only!)
app.use(cors());

// Or specific origin (production)
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

// ========================================
// 12. REQUEST BODY EXAMPLES
// ========================================

// POST /api/cars
// Body:
{
  "make": "BMW",
  "model": "320i",
  "year": 2020,
  "price": 25000,
  "fuelType": "Petrol"
}

// PUT /api/cars/123
// Body: (same as POST)

// ========================================
// 13. COMMON PATTERNS
// ========================================

// Pattern 1: Find or 404
const car = cars.find(c => c.id === id);
if (!car) {
  return res.status(404).json({ error: 'Car not found' });
}

// Pattern 2: Validate then Process
if (!data.make || !data.model) {
  return res.status(400).json({ error: 'Required fields missing' });
}
// Process data...

// Pattern 3: Try-Catch All Routes
app.get('/api/route', async (req, res) => {
  try {
    // Logic here
  } catch (error) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});

// ========================================
// 14. TESTING ENDPOINTS (Use these tools)
// ========================================

// Command line (curl):
// GET
curl http://localhost:3001/api/cars

// POST
curl -X POST http://localhost:3001/api/cars \
  -H "Content-Type: application/json" \
  -d '{"make":"BMW","model":"320i","year":2020,"price":25000,"fuelType":"Petrol"}'

// DELETE
curl -X DELETE http://localhost:3001/api/cars/1

// Or use: Postman, Insomnia, Thunder Client (VS Code extension)

// ========================================
// END OF BACKEND CHEAT SHEET
// ========================================

/*
QUICK CHECKLIST FOR EVERY ENDPOINT:

□ Try-catch block
□ Input validation
□ Proper HTTP status code
□ Error messages
□ Return appropriate data
□ Handle edge cases (not found, invalid input)

COMMON MISTAKES TO AVOID:

❌ No validation
❌ No error handling
❌ Wrong status codes (200 for everything)
❌ Not checking if resource exists (404)
❌ Mutating request data
❌ Not parsing numbers (year, price)
❌ SQL injection (if using raw queries)
*/
