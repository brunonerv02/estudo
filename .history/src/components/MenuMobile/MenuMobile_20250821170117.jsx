import React from 'react';
import './MenuMobile.css';
import Header from '../Header/Header';
import MenuContent from '../MenuContent/MenuContent';

const MenuMobile = () => {
  return (
    <div className="menu-mobile">
      <Header />
      <div className="menu-mobile__container">
        <MenuContent />
      </div>
    </div>
  );
};

export default MenuMobile;
