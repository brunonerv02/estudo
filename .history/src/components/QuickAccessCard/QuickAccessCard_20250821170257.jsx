import React from 'react';
import { motion } from 'framer-motion';
import './QuickAccessCard.css';

const QuickAccessCard = ({ icon, text }) => {
  return (
    <motion.div 
      className="quick-access-card"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="quick-access-card__icon">
        <img src={icon} alt="" />
      </div>
      <p className="quick-access-card__text">{text}</p>
    </motion.div>
  );
};

export default QuickAccessCard;
