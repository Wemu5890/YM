import React, { useState, useEffect } from 'react';
import './StickyNavigationBar.css';
import { MdSearch } from 'react-icons/md';

const StickyNavigationBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky-nav ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <div className="brand-logo">
          <h1>VICTORIA</h1>
          <span>MEDICAL AESTHETICS</span>
        </div>
        
        <nav className="main-menu">
          <a href="#home">首页 / Home</a>
          <a href="#services">核心项目 / Core Projects</a>
          <a href="#doctors">医生团队 / Doctor Team</a>
          <a href="#equipment">设备技术 / Equipment & Tech</a>
          <a href="#cases">蜕变案例 / Cases</a>
          <a href="#story">品牌故事 / Brand Story</a>
        </nav>

        <div className="nav-actions">
          <button className="search-btn">
            <MdSearch size={24} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default StickyNavigationBar;
