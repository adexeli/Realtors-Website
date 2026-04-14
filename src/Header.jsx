import React, { useState, useEffect } from "react";
import "./Header.css";
import { GoArrowUpRight } from "react-icons/go";
import { LiaUserCircleSolid } from "react-icons/lia";
import { MdMenu, MdClose, MdMapsHomeWork } from "react-icons/md";


function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className={`nav ${isScrolled ? "scrolled" : ""}`}>
      <div className="container_main">
        <div className="nav_container">
          <div className="logo">
            <div className="logo-circle">
              <MdMapsHomeWork size={30} color="#ffffff" />
            </div>
            <h1>Realtors</h1>
          </div>

          <button className="mobile-menu-btn" onClick={toggleMenu}>
            {isMobileMenuOpen ? (
              <MdClose size={30} color="#fff" />
            ) : (
              <MdMenu size={30} color="#fff" />
            )}
          </button>

          <div className={`nav-menu-wrapper ${isMobileMenuOpen ? "open" : ""}`}>
            <div className="nav_links">
              <a href="#" className="nav-link active" onClick={toggleMenu}>
                Home
              </a>
              <a href="#" className="nav-link" onClick={toggleMenu}>
                Listings
              </a>
              <a href="#" className="nav-link" onClick={toggleMenu}>
                Members
              </a>
              <a href="#" className="nav-link" onClick={toggleMenu}>
                Blog
              </a>
              <a href="#" className="nav-link" onClick={toggleMenu}>
                Pages
              </a>
            </div>

            <div className="nav_buttons">
              <div className="register nav_button">
                <LiaUserCircleSolid size={25} color="#fff" />
                <h3>Login/Register</h3>
              </div>

              <button className="nav_button btn-add-property">
                <h3>Add Property</h3>
                <GoArrowUpRight size={25} color="#000" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Header;
