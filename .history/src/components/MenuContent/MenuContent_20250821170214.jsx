import React from 'react';
import './MenuContent.css';
import MenuItem from '../MenuItem/MenuItem';
import QuickAccess from '../QuickAccess/QuickAccess';
import QuickAccessCard from '../QuickAccessCard/QuickAccessCard';
import PadlockIcon from '../../assets/padlock-closed.svg';
import HelpIcon from '../../assets/icon-shape.svg'; // Assuming icon-shape is the help icon

const MenuContent = () => {
  return (
    <main className="menu-content">
      <h1 className="menu-content__title">
        A conta completa <br />
        do Mercado Livre
      </h1>
      <div className="menu-content__items">
        <MenuItem 
          title="Conta Digital" 
          subtitle="A conta que mais rende do Brasil" 
        />
        <MenuItem 
          title="Conta Negócio" 
          subtitle="Soluções de venda, gestão e crédito" 
        />
      </div>
      <QuickAccess>
        <QuickAccessCard icon={PadlockIcon} text="Me roubaram" />
        <QuickAccessCard icon={HelpIcon} text="Ajuda" />
      </QuickAccess>
    </main>
  );
};

export default MenuContent;
