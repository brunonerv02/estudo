import React from 'react';
import './Header.css';
import Logo from '../../assets/logo.svg?react';
import CloseIcon from '../../assets/close.svg?react';

const Header = ({ handleClose }) => {
  return (
    <header className="header">
      <div className="header__content">
        <div className="header__logo">
          <Logo />
        </div>
        <div className="header__actions">
          <button className="header__login-button">Iniciar sessão</button>
          <button className="header__close-button" onClick={handleClose}>
            <CloseIcon />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
