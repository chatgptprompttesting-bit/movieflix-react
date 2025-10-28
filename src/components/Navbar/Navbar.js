import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import './Navbarvertical.css';
// import './Navbar.css';
import logo from '../../assets/images/logo.jpg'; // Import the logo (put logo.jpg inside src/assets)

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);       
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [dropdownOpen, setDropdownOpen] = useState(false); 

  // Update isMobile on window resize
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleNav = () => setIsOpen(!isOpen);
  const closeNav = () => {
    setIsOpen(false);
    setDropdownOpen(false);
  };
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  return (
    <>
      {/* Hamburger Icon - only on mobile */}
      {isMobile && (
        <div className="hamburger" onClick={toggleNav}>
          &#9776;
        </div>
      )}

      {/* Sidebar Navbar */}
      <nav className={`navbar ${isMobile ? (isOpen ? "mobile-open" : "mobile-closed") : ""}`}>
        <div className="navbar-logo">
          <img 
            src={logo} 
            alt="Logo" 
            onError={(e) => { e.target.src = "https://placehold.co/150x50.png"; }} 
          />
        </div>

        <ul className="nav-links">
          <li><Link to="/" onClick={closeNav}>Home</Link></li>
          <li><Link to="/about" onClick={closeNav}>About</Link></li>

          <li className="dropdown">
            <button className="dropdown-toggle" onClick={toggleDropdown}>
              Services ▾
            </button>
            <ul className={`dropdown-content ${dropdownOpen ? "open" : ""}`}>
              <li><Link to="/services/web" onClick={closeNav}>Web Development</Link></li>
              <li><Link to="/services/mobile" onClick={closeNav}>Mobile App</Link></li>
              <li><Link to="/services/seo" onClick={closeNav}>SEO</Link></li>
            </ul>
          </li>

          <li><Link to="/contact" onClick={closeNav}>Contact</Link></li>
        </ul>
      </nav>

      {/* Overlay for mobile */}
      {isMobile && isOpen && <div className="overlay" onClick={closeNav}></div>}
    </>
  );
};

export default Navbar;
