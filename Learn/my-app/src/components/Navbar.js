import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // Optional styling

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Inline SVG Logo */}
      <Link to="/home" className="navbar-logo" aria-label="Home">
        <svg
          width="40"
          height="40"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="50" cy="50" r="48" stroke="#00ffcc" strokeWidth="4" />
          <text
            x="50%"
            y="55%"
            textAnchor="middle"
            fill="#00ffcc"
            fontSize="40px"
            fontFamily="Arial"
            dy=".3em"
          >
            C
            
          </text>
        </svg>
        <span className="site-name">Coding.com</span>
      </Link>

      <div className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
};

export default Navbar;
