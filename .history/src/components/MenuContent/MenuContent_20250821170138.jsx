import React from 'react';
import './MenuContent.css';
import MenuItem from '../MenuItem/MenuItem';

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
      {/* Quick access will go here */}
    </main>
  );
};

export default MenuContent;
