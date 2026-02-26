// ========================================
// REACT + TYPESCRIPT CHEAT SHEET
// Keep this open on second screen during interview!
// ========================================

// ========================================
// 1. FETCH DATA PATTERN (USE THIS 90% OF TIME!)
// ========================================

import { useState, useEffect } from 'react';

interface Item {
  id: string;
  name: string;
}

export default function FetchExample() {
  const [data, setData] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const response = await fetch('/api/endpoint');
        
        if (!response.ok) {
          throw new Error('Failed to fetch');
        }
        
        const result = await response.json();
        setData(result);
        
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []); // Empty array = run once on mount

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (data.length === 0) return <div>No items found</div>;

  return (
    <div>
      {data.map(item => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
}

// ========================================
// 2. FILTER ARRAY PATTERN
// ========================================

function FilterExample() {
  const [items, setItems] = useState<Item[]>([]);
  const [filter, setFilter] = useState('all');

  const filteredItems = items.filter(item => {
    if (filter === 'all') return true;
    // Add your filter logic here
    return item.name.includes(filter);
  });

  return (
    <div>
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="specific">Specific</option>
      </select>

      {filteredItems.map(item => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
}

// ========================================
// 3. SEARCH PATTERN
// ========================================

function SearchExample() {
  const [items, setItems] = useState<Item[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const searchedItems = items.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search..."
      />

      {searchedItems.map(item => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
}

// ========================================
// 4. FORM HANDLING PATTERN
// ========================================

function FormExample() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // IMPORTANT!

    // Validation
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        alert('Success!');
        setFormData({ name: '', email: '', age: '' }); // Reset
      }
    } catch (error) {
      console.error('Submission failed:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Name"
      />
      {errors.name && <span>{errors.name}</span>}

      <button type="submit">Submit</button>
    </form>
  );
}

// ========================================
// 5. BUTTON CLICK / TOGGLE PATTERN
// ========================================

function ToggleExample() {
  const [isActive, setIsActive] = useState(false);

  const handleToggle = () => {
    setIsActive(!isActive);
  };

  return (
    <button onClick={handleToggle}>
      {isActive ? 'Active' : 'Inactive'}
    </button>
  );
}

// ========================================
// 6. POST REQUEST PATTERN
// ========================================

async function postData(data: any) {
  try {
    const response = await fetch('/api/endpoint', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      throw new Error('Failed to post');
    }

    const result = await response.json();
    return result;

  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}

// ========================================
// 7. DELETE REQUEST PATTERN
// ========================================

async function deleteItem(id: string) {
  try {
    const response = await fetch(`/api/items/${id}`, {
      method: 'DELETE'
    });

    if (!response.ok) {
      throw new Error('Failed to delete');
    }

    return true;

  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}

// ========================================
// 8. TYPESCRIPT INTERFACES (COMMON ONES)
// ========================================

interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuelType: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
}

interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: string;
}

interface FormErrors {
  [key: string]: string;
}

// ========================================
// 9. CONDITIONAL RENDERING PATTERNS
// ========================================

function ConditionalExample() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<any>(null);

  // Pattern 1: Early return
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!data) return <div>No data</div>;

  // Pattern 2: Inline &&
  return (
    <div>
      {isLoading && <div>Loading...</div>}
      {error && <div>Error: {error}</div>}
      {data && <div>Data loaded!</div>}
    </div>
  );

  // Pattern 3: Ternary
  return (
    <div>
      {isLoading ? <div>Loading...</div> : <div>Content</div>}
    </div>
  );
}

// ========================================
// 10. COMMON ARRAY METHODS
// ========================================

const items = [
  { id: '1', name: 'Item 1', price: 100 },
  { id: '2', name: 'Item 2', price: 200 }
];

// Filter
const cheap = items.filter(item => item.price < 150);

// Map
const names = items.map(item => item.name);

// Find
const found = items.find(item => item.id === '1');

// Sort
const sorted = items.sort((a, b) => a.price - b.price);

// Reduce
const total = items.reduce((sum, item) => sum + item.price, 0);

// ========================================
// 11. EVENT HANDLER TYPES
// ========================================

// Input change
const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const value = e.target.value;
};

// Select change
const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
  const value = e.target.value;
};

// Form submit
const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
};

// Button click
const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
  console.log('Clicked');
};

// ========================================
// 12. LOADING SPINNER COMPONENT
// ========================================

function LoadingSpinner() {
  return (
    <div className="loading">
      <div className="spinner"></div>
      <p>Loading...</p>
    </div>
  );
}

// ========================================
// 13. ERROR MESSAGE COMPONENT
// ========================================

function ErrorMessage({ message }: { message: string }) {
  return (
    <div className="error">
      <p>❌ {message}</p>
      <button onClick={() => window.location.reload()}>
        Try Again
      </button>
    </div>
  );
}

// ========================================
// 14. EMPTY STATE COMPONENT
// ========================================

function EmptyState({ message }: { message: string }) {
  return (
    <div className="empty">
      <p>{message}</p>
    </div>
  );
}

// ========================================
// END OF CHEAT SHEET
// ========================================

/*
QUICK REFERENCE:

FETCHING DATA:
- useState for data, loading, error
- useEffect with async function
- try/catch/finally
- if statements for loading/error/empty

FILTERING:
- useState for filter value
- .filter() method on array
- Return filtered array in JSX

FORMS:
- useState for formData object
- handleChange with e.target.name/value
- handleSubmit with e.preventDefault()
- Validation before submit

COMMON MISTAKES TO AVOID:
- Forgetting key in .map()
- Not using e.preventDefault() in forms
- Mutating state directly
- Missing error handling
- No loading/error/empty states4

CONDITIONAL RENDERING:
- Early return for loading/error/empty
- Inline && for simple conditions
- Ternary for two options

{loading && <div>Loading...</div>}
{error && <div>Error: {error}</div>}
{items.length === 0 && <div>No items</div>}

HOOKS:
- useState for state management
- useEffect for side effects (fetching data)
- useMemo for expensive calculations
- useCallback for memoizing functions
-useRef for mutable values that persist across renders

react context:
- createContext to create a context
- useContext to consume context in components
- Context.Provider to wrap components and provide value
-why use context? 
To avoid prop drilling and share state across multiple components 
without passing props down manually at every level.

HMR (HOT MODULE REPLACEMENT):
- Automatically updates modules in the browser without a full reload
- Preserves state during development
- Speeds up development by providing instant feedback on changes
why use HMR?
- Faster development experience
- No need to refresh the page manually
- State is preserved, so you don't lose your place when making changes

TreeshAKING:
- Removes unused code from the final bundle
- Reduces bundle size and improves performance
- Works with ES6 module syntax (import/export)
- Use tools like Webpack or Rollup for treeshaking
why use treeshaking?
- Smaller bundle size
- Faster load times
- Improved performance
CLIENT-SIDE RENDERING (CSR):
- Renders content in the browser using JavaScript
- Initial load may be slower, but subsequent interactions are faster
- Good for dynamic applications with lots of user interaction
- SEO can be a challenge without server-side rendering

SERVER-SIDE RENDERING (SSR):
- Renders content on the server and sends HTML to the client
- Faster initial load and better SEO
- Can be more complex to set up and maintain
- Good for content-heavy sites or those that rely on SEO  
TYPESCRIPT:
- Define interfaces for data structures
- Type event handlers (e.g. React.ChangeEvent<HTMLInputElement>)
- Use union types for filters (e.g. 'all' | 'completed' | 'pending')  

*/
