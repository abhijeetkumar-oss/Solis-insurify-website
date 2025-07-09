import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import './App.css';
import Layout from "./component/layout.js";
import AboutUs from './pages/AboutUs';
import NewApp from './pages/home';
import Products from './pages/products';
import Insurance from './pages/insuranceliteracy';
import Advisory from './pages/advisory';
import Contact from './pages/contact';
import KeyPeople from './pages/keypeople';
import Grievance from './pages/Grievance';
import Homeinsurance from './InsurancecatPage/Homeinsurance.js';
import Businessinsurance from './InsurancecatPage/Businessinsurance.js';
import Autoinsurance from './InsurancecatPage/Autoinsurance.js';
import CalculatorPage from './component/CalculatorPage.js';
import Healthinsurance from './InsurancecatPage/Healthinsurance.js';
// import Lifeinsurance from './InsurancecatPage/LifeInsurancePage.js/LifeInsurance.js';
import Travelinsurance from './InsurancecatPage/Travelinsurance.js';
import Lifeinsurance from './InsurancecatPage/Lifeinsurance.js';
import Groupinsurance from './InsurancecatPage/Groupinsurance.js';
import NonMotorinsurance from './InsurancecatPage/Nonmotorinsurance.js';
import Personalinsurance from './InsurancecatPage/Personalinsurance.js';
import Motorinsurance from './InsurancecatPage/Motorinsurance.js';
import BusinessInsuranceDetail from './Businesspage/Businessdetails.js';
import LifeInsuranceLanding from './InsurancecatPage/Lifeinsurance.js';
import GroupInsuranceLanding from './InsurancecatPage/Groupinsurance.js';
import GroupInsuranceDetail from './InsurancecatPage/GroupInsurancePage.js/GroupInsurance.js';
import HealthInsuranceLanding from './InsurancecatPage/Healthinsurance.js';
import LifeInsuranceDetail from './InsurancecatPage/LifeInsurancePage.js/LifeInsurance.js';
import HealthInsuranceDetail from './InsurancecatPage/HealthInsurancePage.js/HealthInsurance.js';
import MotorInsuranceLanding from './InsurancecatPage/Motorinsurance.js';
import MotorInsuranceDetail from './InsurancecatPage/MotorInsurancePage.js/MotorInsurance.js';
import PersonalInsuranceLanding from './InsurancecatPage/Personalinsurance.js';
import PersonalInsuranceDetail from './InsurancecatPage/PersonalInsurancePage.js/PersonalInsurance.js';
import TravelInsuranceLanding from './InsurancecatPage/Travelinsurance.js';
import TravelInsuranceDetail from './InsurancecatPage/TravelInsurancePage/TravelInsurance.js';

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
            <Route path="/businessinsurance" element={<Businessinsurance />} />
            <Route path="/lifeinsurance" element={<Lifeinsurance />} />
            <Route path="/autoinsurance" element={<Autoinsurance />} />
            <Route path="/lifeinsurance" element={<Lifeinsurance />} />
            <Route path="/healthinsurance" element={<Healthinsurance />} />
            <Route path="/travelinsurance" element={<Travelinsurance />} />
            <Route path="/groupinsurance" element={<Groupinsurance />} />
            <Route path="/motorinsurance" element={<Motorinsurance />} />
            <Route path="/nonmotorinsurance" element={<NonMotorinsurance />} />
            <Route path="/personalinsurance" element={<Personalinsurance />} />
            <Route path="/business-insurance/:id" element={<BusinessInsuranceDetail />} />
            <Route path="/calculator/:type" element={<CalculatorPage />} />
            <Route path="/lifeinsurance" element={<LifeInsuranceLanding />} />
            <Route path="/healthinsurance" element={<HealthInsuranceLanding />} />
            <Route path="/groupinsurance" element={<GroupInsuranceLanding />} />
            <Route path="/motorinsurance" element={<MotorInsuranceLanding />} />
            <Route path="/lifeinsurance/:id" element={<LifeInsuranceDetail />} />
              <Route path="/groupinsurance/:id" element={<GroupInsuranceDetail />} />
            <Route path="/healthinsurance/:id" element={<HealthInsuranceDetail />} />
            <Route path="/motorinsurance/:id" element={<MotorInsuranceDetail />} />
              <Route path="/personalinsurance" element={<PersonalInsuranceLanding />} />
               <Route path="/personalinsurance/:id" element={<PersonalInsuranceDetail />} />
                  <Route path="/travelinsurance" element={<TravelInsuranceLanding />} />
               <Route path="/travelinsurance/:id" element={<TravelInsuranceDetail />} />
          </Route>
        </Routes>
      </div>
      <a
        href="https://wa.me/919999999999"
        className="fixed bottom-14 right-6 z-50"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp"
          className="w-14 h-14 rounded-full shadow-lg border-2 border-white hover:scale-110 transition-transform duration-200"
        />
      </a>
    </Router>
  );
}

export default App;