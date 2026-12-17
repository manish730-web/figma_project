import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";

import {
  FaUser,
  FaSearch,
  FaHeart,
  FaShoppingCart,
  FaBars,
  FaTimes,
} from "react-icons/fa";

import logo from "../../assets/icons/Meubel House_Logos-05.png";

import "./Navbar.css";

function Navbar({ cartCount = 0, openCart }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="furniro-header">
      <nav className="navbar navbar-expand-lg furniro-navbar">
        <div className="container-fluid furniro-container">

          {/* Logo */}
          <Link to="/" className="navbar-brand furniro-logo" onClick={closeMenu}>
            <img src={logo} alt="Furniro Logo" />
            <span>Furniro</span>
          </Link>

          {/* Mobile Toggle */}
          <button
            className="navbar-toggler furniro-toggler"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

          {/* Navigation Links */}
          <div
            className={`navbar-collapse furniro-menu ${menuOpen ? "show" : ""
              }`}
          >
            <ul className="navbar-nav furniro-nav-links">

              <li className="nav-item">
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : ""}`
                  }
                  onClick={closeMenu}
                >
                  Home
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  to="/shop"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : ""}`
                  }
                  onClick={closeMenu}
                >
                  Shop
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  to="/Blog"
                  className={({ isActive})=>
                  `nav-link ${isActive ? "active": ""}`}
                  
                  onClick={closeMenu}
                >
                  About
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  to="/contact"
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : ""}`
                  }
                  onClick={closeMenu}
                >
                  Contact
                </NavLink>
              </li>

            </ul>

            {/* Right Side Icons */}
            <div className="furniro-icons">

              <button type="button" className="icon-btn" aria-label="Account">
                <FaUser />
              </button>

              <button type="button" className="icon-btn" aria-label="Search">
                <FaSearch />
              </button>

              <button type="button" className="icon-btn" aria-label="Wishlist">
                <FaHeart />
              </button>

                <button
                  type="button"
                  className="icon-btn cart-icon"
                  onClick={openCart}
                  aria-label="Open shopping cart"
                >

                  <FaShoppingCart />

                  {cartCount > 0 && (
                    <span className="cart-count">{cartCount} </span>)}</button>
                 



            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;