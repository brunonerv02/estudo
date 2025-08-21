import React from 'react';
import './QuickAccessCard.css';

const QuickAccessCard = ({ icon, text }) => {
  return (
    <div className="quick-access-card">
      <div className="quick-access-card__icon">
        <img src={icon} alt="" />
      </div>
      <p className="quick-access-card__text">{text}</p>
    </div>
  );
};

export default QuickAccessCard;
