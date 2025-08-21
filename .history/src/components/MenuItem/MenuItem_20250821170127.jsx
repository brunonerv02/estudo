import React from 'react';
import './MenuItem.css';
import ChevronRight from '../../assets/chevron-right.svg';

const MenuItem = ({ title, subtitle }) => {
  return (
    <div className="menu-item">
      <div className="menu-item__text">
        <h2 className="menu-item__title">{title}</h2>
        <p className="menu-item__subtitle">{subtitle}</p>
      </div>
      <div className="menu-item__icon">
        <img src={ChevronRight} alt="Ver mais" />
      </div>
    </div>
  );
};

export default MenuItem;
