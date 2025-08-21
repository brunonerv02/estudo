import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import MenuMobile from './components/MenuMobile/MenuMobile';
import HamburgerIcon from './assets/hamburger.svg?react';
import './styles/App.css';

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Start with menu closed

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    // Cleanup function to restore scroll on component unmount
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  return (
    <div className="app-container">
      <header className="app-header">
        <button className="hamburger-button" onClick={() => setIsMenuOpen(true)}>
          <HamburgerIcon />
        </button>
        <h1>Página Principal</h1>
      </header>
      <main className="app-content">
        <p>Este é o conteúdo principal da página.</p>
        {/* Add more content here to test scrolling */}
      </main>

      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              className="overlay"
              onClick={() => setIsMenuOpen(false)}
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
            />
            <MenuMobile handleClose={() => setIsMenuOpen(false)} />
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
