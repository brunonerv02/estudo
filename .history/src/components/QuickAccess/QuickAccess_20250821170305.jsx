import React from 'react';
import './QuickAccess.css';

const QuickAccess = ({ children }) => {
  return (
    <section className="quick-access">
      <h3 className="quick-access__title">Acesso rápido</h3>
      <div className="quick-access__cards">
        {children}
      </div>
    </section>
  );
};

export default QuickAccess;
