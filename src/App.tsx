// Main app entry point
// This is the root component of the application

import CarList from './components/CarList';
import './App.css';
import { Create } from './components/Create';

function App() {
  return (
    <div className="App">
     
      <Create/>
       <CarList />
    </div>
  );
}

export default App;
