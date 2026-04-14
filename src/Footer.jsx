import React from "react";
import "./Footer.css";
import {
  FaApple,
  FaGooglePlay,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { MdMapsHomeWork } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="container_main">
        <div className="newsletter-section">
          <h2>Subscribe To Our Newsletter</h2>
          <p>We don't send spam so don't worry.</p>

          <form
            className="newsletter-form"
            onSubmit={(e) => e.preventDefault()}
          >
            <input type="email" placeholder="Your email" required />
            <button type="submit">Subscribe</button>
          </form>
        </div>

        <div className="footer-content">
          <div className="footer-col brand-col">
            <div className="footer-logo">
              <div className="logo-circle">
                <MdMapsHomeWork size={20} color="#ffffff" />
              </div>
              <h3>Realtors</h3>
            </div>

            <div className="contact-info">
              <span className="label">Address</span>
              <p>
                789 Queensberry Street, North
                <br />
                Melbourne VIC 3051, Australia.
              </p>

              <span className="label">Total Free Customer Care</span>
              <p className="highlight">+(088) 123 456 789</p>

              <span className="label">Live Support?</span>
              <p className="highlight">hi@realtors.com</p>
            </div>
          </div>

          <div className="footer-col">
            <h4>Popular Search</h4>
            <ul>
              <li>
                <a href="#">Apartment for Sale</a>
              </li>
              <li>
                <a href="#">Apartment for Rent</a>
              </li>
              <li>
                <a href="#">Offices for Sale</a>
              </li>
              <li>
                <a href="#">Offices for Rent</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="#">Terms of Use</a>
              </li>
              <li>
                <a href="#">Privacy Policy</a>
              </li>
              <li>
                <a href="#">Pricing Plans</a>
              </li>
              <li>
                <a href="#">Our Services</a>
              </li>
              <li>
                <a href="#">Contact</a>
              </li>
              <li>
                <a href="#">Careers</a>
              </li>
              <li>
                <a href="#">FAQs</a>
              </li>
            </ul>
          </div>

          <div className="footer-col apps-col">
            <h4>Apps</h4>
            <a href="#" className="app-button">
              <FaApple size={28} />
              <div className="app-text">
                <span>Download on the</span>
                <strong>Apple Store</strong>
              </div>
            </a>
            <a href="#" className="app-button">
              <FaGooglePlay size={24} />
              <div className="app-text">
                <span>Get in on</span>
                <strong>Google Play</strong>
              </div>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="copyright">© Homez – All rights reserved</div>

          <div className="social-links">
            <span>Follow Us</span>
            <a href="#">
              <FaFacebookF />
            </a>
            <a href="#">
              <FaTwitter />
            </a>
            <a href="#">
              <FaInstagram />
            </a>
            <a href="#">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
