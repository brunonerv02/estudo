import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import MenuMobile from './components/MenuMobile/MenuMobile';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(true); // Start with menu open

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <button 
        onClick={toggleMenu} 
        style={{ position: 'fixed', top: '20px', left: '20px', zIndex: 1000, padding: '10px' }}
      >
        {isMenuOpen ? 'Fechar Menu' : 'Abrir Menu'}
      </button>
      <AnimatePresence>
        {isMenuOpen && <MenuMobile handleClose={toggleMenu} />}
      </AnimatePresence>
    </>
  )
}

export default App
