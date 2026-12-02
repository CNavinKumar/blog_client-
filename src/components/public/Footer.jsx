import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1: Brand & Bio */}
          <div className="footer-col footer-brand">
            <Link to="/" className="footer-logo">
              <span className="brand-icon">⚡</span>
              <span className="brand-name">TechPulse</span>
            </Link>
            <p className="footer-desc">
              Empowering engineers and tech leaders with deep technical insights,
              architectural patterns, and industry software development tutorials.
            </p>
          </div>

          {/* Column 2: Core Categories */}
          <div className="footer-col">
            <h4 className="footer-heading">Categories</h4>
            <ul className="footer-links">
              <li>
                <Link to="/category/software-development">Software Development</Link>
              </li>
              <li>
                <Link to="/category/artificial-intelligence-machine-learning">
                  AI & Machine Learning
                </Link>
              </li>
              <li>
                <Link to="/category/web-and-mobile-app-development">
                  Web & Mobile Apps
                </Link>
              </li>
              <li>
                <Link to="/category/cloud-computing">Cloud Computing</Link>
              </li>
              <li>
                <Link to="/category/cybersecurity">Cybersecurity</Link>
              </li>
              <li>
                <Link to="/category/technology-and-innovation">
                  Technology & Innovation
                </Link>
              </li>
              <li>
                <Link to="/category/industry-insights">Industry Insights</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="footer-col">
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-links">
              <li>
                <Link to="/about">About TechPulse</Link>
              </li>
              <li>
                <Link to="/blog">All Articles</Link>
              </li>
              <li>
                <a href="#newsletter">Newsletter</a>
              </li>
              <li>
                <Link to="/admin/login">Staff Portal</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div className="footer-col">
            <h4 className="footer-heading">Connect</h4>
            <ul className="footer-links">
              <li>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                  Twitter / X
                </a>
              </li>
              <li>
                <Link to="/sitemap.xml">XML Sitemap</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {currentYear} TechPulse Inc. All rights reserved. Built with the MERN Stack.
          </p>
          <div className="footer-legal">
            <Link to="/about">Privacy Policy</Link>
            <span className="dot">•</span>
            <Link to="/about">Terms of Service</Link>
            <span className="dot">•</span>
            <Link to="/about">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
