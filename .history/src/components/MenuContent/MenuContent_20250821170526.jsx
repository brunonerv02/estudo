import React from 'react';
import { motion } from 'framer-motion';
import './MenuContent.css';
import MenuItem from '../MenuItem/MenuItem';
import QuickAccess from '../QuickAccess/QuickAccess';
import QuickAccessCard from '../QuickAccessCard/QuickAccessCard';
import { ReactComponent as PadlockIcon } from '../../assets/padlock-closed.svg';
import { ReactComponent as HelpIcon } from '../../assets/icon-shape.svg';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1
  }
};

const MenuContent = () => {
  return (
    <motion.main 
      className="menu-content"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h1 className="menu-content__title" variants={itemVariants}>
        A conta completa <br />
        do Mercado Livre
      </motion.h1>
      <motion.div className="menu-content__items" variants={itemVariants}>
        <MenuItem 
          title="Conta Digital" 
          subtitle="A conta que mais rende do Brasil" 
        />
        <MenuItem 
          title="Conta Negócio" 
          subtitle="Soluções de venda, gestão e crédito" 
        />
      </motion.div>
      <motion.div variants={itemVariants}>
        <QuickAccess>
          <QuickAccessCard icon={PadlockIcon} text="Me roubaram" />
          <QuickAccessCard icon={HelpIcon} text="Ajuda" />
        </QuickAccess>
      </motion.div>
    </motion.main>
  );
};

export default MenuContent;
