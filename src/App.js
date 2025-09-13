import CanvaClone from './components/CanvaClone/CanvaClone';
import Home from './components/Home/Home';
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import './App.css';

function NavBar() {
  const location = useLocation();
  
  return (
    <nav className="navigation">
      <div className="nav-links">
        <Link to="/" className={`nav-button ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
        <Link to="/editor" className={`nav-button ${location.pathname === '/editor' ? 'active' : ''}`}>Editor</Link>
      </div>
      <div className="search-bar">
        <input type="text" placeholder="Search..." />
        <button>🔍</button>
      </div>
    </nav>
  );
}

function AppContent() {
  return (
    <>
      <NavBar />
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/editor" element={<CanvaClone />} />
        </Routes>
      </div>
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <AppContent />

      </div>
    </Router>
  );
}

export default App;
