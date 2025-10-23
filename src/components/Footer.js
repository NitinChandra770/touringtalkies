import React, { Component } from "react";
import { Link } from "react-router-dom";

export default class Footer extends Component {
  render() {
    return (
      <div>
        <section className="footer">
          <div className="section__container footer__container">
            <div className="footer__col">
              <a href="/" className="footer__logo">
                <img src="assets/logo.png" alt="logo" />
              </a>
              <ul className="footer__links">
                <li>
                  <span>
                    <i className="ri-phone-line"></i>
                  </span>{" "}
                  95359 82121
                </li>
                <li>
                  <span>
                    <i className="ri-map-pin-line"></i>
                  </span>{" "}
                  Bangalore, Karnataka
                </li>
                <li>
                  <a href="mailto:careers@touringtalkies.in">
                    careers@touringtalkies.in
                  </a>
                </li>
              </ul>
            </div>
            <div className="footer__col">
              <h4>Quick Links</h4>
              <ul className="footer__links">
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link
                    to="/#about"
                    onClick={(e) =>
                      window.handleSectionClick &&
                      window.handleSectionClick("about", e)
                    }
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    to="/#service"
                    onClick={(e) =>
                      window.handleSectionClick &&
                      window.handleSectionClick("service", e)
                    }
                  >
                    Services
                  </Link>
                </li>
                <li>
                  <Link
                    to="/#career"
                    onClick={(e) =>
                      window.handleSectionClick &&
                      window.handleSectionClick("career", e)
                    }
                  >
                    Careers
                  </Link>
                </li>
                <li>
                  <Link
                    to="/#contact"
                    onClick={(e) =>
                      window.handleSectionClick &&
                      window.handleSectionClick("contact", e)
                    }
                  >
                    Contact us
                  </Link>
                </li>
              </ul>
            </div>
            <div className="footer__col">
              <h4>Working Hours</h4>
              <ul className="footer__links">
                <li>Monday to Saturday</li>
                <li>8:30am - 5:30pm</li>
              </ul>
            </div>
          </div>
          <div className="footer__bar">
            <div className="footer-content">
              <div className="social-links">
                <a
                  href="https://www.facebook.com/pages/TouringTalkies/135959263177150"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn_fb"
                >
                  <img
                    src="assets/facebook-circle-fill.svg"
                    alt="Facebook"
                    className="social-icon"
                  />{" "}
                  Find us on Facebook
                </a>
                <a
                  href="https://twitter.com/#!/TTalkies"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn_tw"
                >
                  <img
                    src="assets/twitter-x-line.svg"
                    alt="Twitter"
                    className="social-icon"
                  />{" "}
                  Follow us on Twitter
                </a>
              </div>
              <div className="legal-links">
                <Link to="/privacy" className="f_links">
                  <i className="ri-privacy-fill"></i>Privacy Policy
                </Link>
                <a href="terms" className="f_links">
                  <i className="ri-terms-fill"></i>Terms of Use
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }
}
