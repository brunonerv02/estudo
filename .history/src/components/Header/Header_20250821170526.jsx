import React from 'react';
import './Header.css';
import { ReactComponent as Logo } from '../../assets/logo.svg';
import { ReactComponent as CloseIcon } from '../../assets/close.svg';

const Header = () => {
  return (
    <header className="header">
      <div className="header__content">
        <div className="header__logo">
          <Logo />
        </div>
        <div className="header__actions">
          <button className="header__login-button">Iniciar sessão</button>
          <button className="header__close-button">
            <CloseIcon />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
