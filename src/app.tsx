import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import './App.css';
import AboutUs from './AboutUs.tsx';
import NewApp from './home.tsx';
import Products from './products.tsx';
import Insurance from './insuranceliteracy.tsx';
import Advisory from './advisory.tsx';
import Contact from './contact.tsx';
import KeyPeople from './keypeople.tsx';

// ScrollToTop component
function ScrollToTop() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="App">
        {/* Route Configuration */}
        <Routes>
          <Route path="/" element={<NewApp />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/products" element={<Products />} />
          <Route path="/insuranceliteracy" element={<Insurance />} />
          <Route path="/advisory" element={<Advisory />} />
          <Route path="/keypeople" element={<KeyPeople />} />
          <Route path="/contactus" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;