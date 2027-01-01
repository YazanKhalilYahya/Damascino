import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MdFavorite } from "react-icons/md";
import { FaShoppingCart } from "react-icons/fa";
import "../App.css";

const Navbar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <header className="site-header">
      <div className="navbar-inner">
        <div className="title">
          <button
            type="button"
            className="brand-link"
            onClick={() => navigate("/")}
          >
            <h1>Damascino</h1>
          </button>
        </div>

        <nav
          className="nav-links-section"
          aria-label="Primary navigation"
        >
          <ul className="nav-links">
            <li className="nav-link">
              <button
                type="button"
                className={`nav-btn ${pathname === "/" ? "is-active" : ""}`}
                aria-current={pathname === "/" ? "page" : undefined}
                onClick={() => navigate("/")}
              >
                Home
              </button>
            </li>
            <li className="nav-link">
              <button
                type="button"
                className={`nav-btn ${
                  pathname === "/products" || pathname.startsWith("/products/")
                    ? "is-active"
                    : ""
                }`}
                aria-current={
                  pathname === "/products" || pathname.startsWith("/products/")
                    ? "page"
                    : undefined
                }
                onClick={() => navigate("/products")}
              >
                Products
              </button>
            </li>
            <li className="nav-link">
              <button
                type="button"
                className={`nav-btn ${pathname === "/about" ? "is-active" : ""}`}
                aria-current={pathname === "/about" ? "page" : undefined}
                onClick={() => navigate("/about")}
              >
                About Us
              </button>
            </li>
          </ul>
        </nav>

        <div className="icons-section">
          <button
            type="button"
            className="icon-btn"
            aria-label="Shopping cart"
            onClick={() => navigate("/cart")}
          >
            <FaShoppingCart className="nav-icon" />
          </button>
          <button
            type="button"
            className="icon-btn"
            aria-label="Favorites"
            onClick={() => navigate("/favorites")}
          >
            <MdFavorite className="nav-icon" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
