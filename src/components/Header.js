import React from 'react';

function Header() {
  return (
    <header className="main-header">
      <nav className="navigation">
        <div className="logo">
          <img src="/logo.png" alt="Reflexlabs" className="logo-img" />
          <span className="logo-text">REFLEXLABS.AI</span>
        </div>
        <ul className="nav-menu">
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
