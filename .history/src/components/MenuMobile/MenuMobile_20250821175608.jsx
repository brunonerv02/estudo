import React from 'react';
import { motion } from 'framer-motion';
import './MenuMobile.css';
import Header from '../Header/Header';
import MenuContent from '../MenuContent/MenuContent';
import Footer from '../Footer/Footer';

const menuVariants = {
  hidden: {
    x: '100%',
    transition: {
      type: 'tween',
      duration: 0.3
    }
  },
  visible: {
    x: 0,
    transition: {
      type: 'tween',
      duration: 0.3
    }
  }
};

const MenuMobile = ({ handleClose }) => {
  return (
    <motion.div 
      className="menu-mobile"
      variants={menuVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
    >
      <Header handleClose={handleClose} />
      <div className="menu-mobile__container">
        <MenuContent />
      </div>
      <Footer />
    </motion.div>
  );
};

export default MenuMobile;
