import React from 'react';
import { motion } from 'framer-motion';
import './MenuItem.css';
import ChevronRight from '../../assets/chevron-right.svg';

const MenuItem = ({ title, subtitle }) => {
  return (
    <motion.div 
      className="menu-item"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="menu-item__text">
        <h2 className="menu-item__title">{title}</h2>
        <p className="menu-item__subtitle">{subtitle}</p>
      </div>
      <div className="menu-item__icon">
        <img src={ChevronRight} alt="Ver mais" />
      </div>
    </motion.div>
  );
};

export default MenuItem;
