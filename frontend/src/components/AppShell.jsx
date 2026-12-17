import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import Icon from './Icon';

function AppShell({ children, className = '' }) {
  return (
    <div className={`app-shell ${className}`}>
      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/" className="brand" aria-label="Studyroom home">
            <span className="brand-mark"><Icon name="book" size={19} /></span>
            <span>studyroom</span>
          </Link>
          <nav className="main-nav" aria-label="Main navigation">
            <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
              Overview
            </NavLink>
            <NavLink to="/generate" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
              Create quiz
            </NavLink>
            <NavLink to="/library" className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
              Library
            </NavLink>
          </nav>
          <Link to="/generate" className="topbar-cta">
            <span>New quiz</span><Icon name="plus" size={16} />
          </Link>
        </div>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="footer-inner">
          <span>studyroom</span>
          <span>Make time for what you want to remember.</span>
        </div>
      </footer>
    </div>
  );
}

export default AppShell;
