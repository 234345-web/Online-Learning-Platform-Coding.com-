// src/components/MainLayout.jsx
import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import './MainLayout.css'; // Layout styles

const MainLayout = ({ children }) => {
  return (
    <div className="layout">
      <Navbar />
      <main className="main-content">{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;
