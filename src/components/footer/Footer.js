import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
        <div className="footer-logo">🎬 MovieFlix</div>

        <div className="footer-columns">
          <div>
            <h4>Company</h4>
            <ul>
              <li>About</li>
              <li>Careers</li>
              <li>Blog</li>
              <li>Press</li>
            </ul>
          </div>
          <div>
            <h4>Features</h4>
            <ul>
              <li>Plans</li>
              <li>Originals</li>
              <li>Genres</li>
              <li>Premium</li>
            </ul>
          </div>
          <div>
            <h4>Support</h4>
            <ul>
              <li>Help Center</li>
              <li>FAQs</li>
              <li>Contact Us</li>
              <li>Report Issue</li>
            </ul>
          </div>
          <div>
            <h4>Watch</h4>
            <ul>
              <li>Trending</li>
              <li>Top Rated</li>
              <li>TV Shows</li>
              <li>Movies</li>
            </ul>
          </div>
        </div>

        <div className="footer-social">
          <a href="#" title="Facebook">📘 Facebook</a>
          <a href="#" title="Twitter">🐦 Twitter</a>
          <a href="#" title="Instagram">📸 Instagram</a>
        </div>

      <div className="footer-bottom">
        &copy; 2025 MovieFlix. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
