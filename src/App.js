import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './components/Home';
import LanguageSwitcher from './components/LanguageSwitcher';
import Farmacias from './pages/Farmacias';
import Restaurantes from './pages/Restaurantes';

import './i18n';

function App() {
  return (
    <div className="App">
      <Router>
        <LanguageSwitcher />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/farmacias" element={<Farmacias />} />
          <Route path="/restaurantes" element={<Restaurantes />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
