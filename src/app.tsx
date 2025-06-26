import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import './App.css';
import Layout from "./component/layout.tsx";
import AboutUs from './pages/AboutUs.tsx';
import NewApp from './pages/home.tsx';
import Products from './pages/products.tsx';
import Insurance from './pages/insuranceliteracy.tsx';
import Advisory from './pages/advisory.tsx';
import Contact from './pages/contact.tsx';
import KeyPeople from './pages/keypeople.tsx';
import Grievance from './pages/Grievance.tsx';
import Homeinsurance from './pages/Homeinsurance.tsx';
// ...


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
           <Route element={<Layout />}>
          <Route path="/" element={<NewApp />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/products" element={<Products />} />
          <Route path="/insuranceliteracy" element={<Insurance />} />
          <Route path="/advisory" element={<Advisory />} />
          <Route path="/keypeople" element={<KeyPeople />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path="/grievance" element={<Grievance />} />
           <Route path="/homeinsurance" element={<Homeinsurance />} />
           </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;