import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductShowcase from './components/ProductShowcase';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import './App.css';

function App() {
  return (
    <>
      <Preloader />
      <div className="noise-overlay"></div>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <ProductShowcase />
      </main>

      <footer style={{ padding: '40px', textAlign: 'center', borderTop: '1px solid #333' }}>
        <p style={{ opacity: 0.5 }}>© 2026 REMZIE WORLDWIDE.</p>
      </footer>
    </>
  );
}

export default App;
