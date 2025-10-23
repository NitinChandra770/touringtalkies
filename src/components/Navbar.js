import React, { Component } from "react";
import { Link } from "react-router-dom";

export class Navbar extends Component {

  render() {
    return (
      <div>
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
          <div className="container-fluid">
            <a className="navbar-brand" href="/">
              <img src="logo.png" alt="not available"/> 
            </a>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div
              className="collapse navbar-collapse"
              id="navbarSupportedContent"
            >
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <Link
                    className="nav-link"
                    aria-current="page"
                    to="/"
                  >
                    Home
                  </Link>
                </li>
                <li  className="nav-item">
                  <Link className="nav-link" to="/#about"
                  onClick={(e) => window.handleSectionClick && window.handleSectionClick('about', e)}>
                    About
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/#service"
                  onClick={(e) => window.handleSectionClick && window.handleSectionClick('service', e)}>
                    Services
                  </Link>
                </li>
                <li className="nav-item dropdown">
                  <a
                    className="nav-link dropdown-toggle"
                    href="#whoIsItFor"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    Who is it for?
                  </a>
                  <ul className="dropdown-menu">
                    <li>
                      <Link  className="dropdown-item" to="/fleetoperators">
                        Fleet Operators
                      </Link>
                    </li>
                    <hr className="dropdown-divider" />
                    <li>
                      <Link className="dropdown-item" to="/moviemakers">
                        Content Owners
                      </Link>
                    </li>
                    <hr className="dropdown-divider" />
                    <li>
                      <Link className="dropdown-item" to="/travellers">
                        Passengers
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/#career"
                  onClick={(e) => window.handleSectionClick && window.handleSectionClick('career', e)}>
                    Careers
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/#contact"
                  onClick={(e) => window.handleSectionClick && window.handleSectionClick('contact', e)}>
                  Contact us
                  </Link>            
                </li>
              </ul>
              <form className="d-flex">
                <a
                  href="https://touringtalkies.in/tt/home.do"
                  className="btn btn-outline-success me-3"
                >
                  Login/Sign Up
                </a>
              </form>
            </div>
          </div>
        </nav>
      </div>
    );
  }
}

export default Navbar;
