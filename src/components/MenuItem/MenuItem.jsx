import React from 'react';
import { motion } from 'framer-motion';
import './MenuItem.css';
import SetaIcon from '../../assets/seta.svg?react';

const MenuItem = ({ title, subtitle }) => {
  return (
    <motion.div 
      className="menu-item"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="menu-item__text">
        <h2 className="menu-item__title">{title}</h2>
        {subtitle && <p className="menu-item__subtitle">{subtitle}</p>}
      </div>
      <div className="menu-item__icon">
        <SetaIcon />
      </div>
    </motion.div>
  );
};

export default MenuItem;
