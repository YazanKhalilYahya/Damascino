import React from "react";
import { MdFavorite } from "react-icons/md";
import { FaShoppingCart } from "react-icons/fa";
import "../App.css";

const Navbar = () => {
  return (
    <header className="site-header">
      <div className="navbar-inner">
        <div className="title">
          <a
            href="#top"
            className="brand-link"
          >
            <h1>Damascino</h1>
          </a>
        </div>

        <nav
          className="nav-links-section"
          aria-label="Primary navigation"
        >
          <ul className="nav-links">
            <li className="nav-link">
              <a href="#home">Home</a>
            </li>
            <li className="nav-link">
              <a href="#products">Products</a>
            </li>
            <li className="nav-link">
              <a href="#about">About Us</a>
            </li>
          </ul>
        </nav>

        <div className="icons-section">
          <button
            type="button"
            className="icon-btn"
            aria-label="Shopping cart"
          >
            <FaShoppingCart className="nav-icon" />
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="Favorites"
          >
            <MdFavorite className="nav-icon" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
