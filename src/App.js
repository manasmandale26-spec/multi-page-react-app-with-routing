import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import About from './About';

function App() {
  // STATE MANAGEMENT: We define the state here so both pages can access it
  const [userName, setUserName] = useState('');

  return (
    // ROUTING: BrowserRouter wraps the whole app to enable navigation
    <BrowserRouter>
      <div>
        
        <nav style={{ padding: '10px', backgroundColor: '#f0f0f0', marginBottom: '20px' }}>
          <Link to="/" style={{ marginRight: '15px' }}>Home</Link>
          <Link to="/about">About</Link>
        </nav>

        
        <div style={{ padding: '20px' }}>
          <Routes>
            
            <Route path="/" 
            element={<Home userName= {userName} setUserName= {setUserName} />}
            />
            
            
            <Route path="/about" 
            element={<About userName= {userName} />} 
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;


