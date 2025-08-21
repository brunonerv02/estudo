import React from 'react';
import './Header.css';
import Logo from '../../assets/logo.svg';
import CloseIcon from '../../assets/close.svg';

const Header = () => {
  return (
    <header className="header">
      <div className="header__content">
        <div className="header__logo">
          <img src={Logo} alt="Logo Mercado Pago" />
        </div>
        <div className="header__actions">
          <button className="header__login-button">Iniciar sessão</button>
          <button className="header__close-button">
            <img src={CloseIcon} alt="Fechar menu" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
