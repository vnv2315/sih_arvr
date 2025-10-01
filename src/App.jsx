import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ResponsiveHome from './components/ResponsiveHome'; // Adjust path as needed
import Cards from './components/Cards'; // Adjust path as needed
import Shop from './components/OdishaMarketplace'; // Adjust path as needed

function App() {
  const [language, setLanguage] = useState('eng');

  return (

      <Routes>
        <Route 
          path="/" 
          element={<ResponsiveHome language={language} setLanguage={setLanguage} />} 
        />
        <Route 
          path="/site-details" 
          element={<Cards language={language} />} 
        />
        <Route 
          path="/shop" 
          element={<Shop language={language} />} 
        />
      </Routes>
  );
}

export default App;