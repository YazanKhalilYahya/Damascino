import React from "react";
import { FaInstagram, FaFacebookF } from "react-icons/fa";
import "../App.css";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      className="site-footer"
      id="footer"
    >
      <div className="footer-inner">
        <div className="footer-brand">
          <h2 className="footer-logo">Damascino</h2>
          <p className="footer-tagline">
            Minimalist luxury inspired by Damascene geometry—crafted for calm,
            editorial commerce.
          </p>
          <div
            className="footer-socials"
            aria-label="Social links"
          >
            <a
              href="#instagram"
              className="footer-social-link"
              aria-label="Instagram"
            >
              <FaInstagram className="footer-icon" />
            </a>
            <a
              href="#facebook"
              className="footer-social-link"
              aria-label="Facebook"
            >
              <FaFacebookF className="footer-icon" />
            </a>
          </div>
        </div>

        <nav
          className="footer-column"
          aria-label="Storefront links"
        >
          <h3 className="footer-heading">Storefront</h3>
          <ul className="footer-list">
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#products">Products</a>
            </li>
            <li>
              <a href="#about">About Us</a>
            </li>
          </ul>
        </nav>

        <nav
          className="footer-column"
          aria-label="Customer care links"
        >
          <h3 className="footer-heading">Customer Care</h3>
          <ul className="footer-list">
            <li>
              <a href="#shipping">Shipping &amp; Returns</a>
            </li>
            <li>
              <a href="#faq">FAQ</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <span>&copy; {year} Damascino. All rights reserved.</span>
          <div className="footer-legal">
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
