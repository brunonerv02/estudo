import React from 'react';
import './MenuMobile.css';
import Header from '../Header/Header';
import MenuContent from '../MenuContent/MenuContent';
import Footer from '../Footer/Footer';

const MenuMobile = () => {
  return (
    <div className="menu-mobile">
      <Header />
      <div className="menu-mobile__container">
        <MenuContent />
      </div>
      <Footer />
    </div>
  );
};

export default MenuMobile;
