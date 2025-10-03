import React, { Fragment } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <Fragment>
      <header className="navbar-header">
        <div className="container py-3">
          <nav className="navbar navbar-expand-lg">
            <Link to="/" className="navbar-brand animated-logo">
              <span>TONYCORP </span>CONSTRUCTIONS
            </Link>
            <div className="navbar-collapse collapse show">
              <div className="ms-auto navbar-nav">
                <Link to="/" className="nav-link">
                  HOME
                </Link>
                <Link to="/About" className="nav-link">
                  ABOUT US
                </Link>
                <Link to="/Services" className="nav-link">
                  SERVICES
                </Link>
                <Link to="/Project" className="nav-link">
                  PROJECTS
                </Link>
                <Link to="/Blog" className="nav-link">
                  BLOGS
                </Link>
                <Link to="/Contact" className="nav-link">
                  CONTACT US
                </Link>
              </div>
            </div>
          </nav>
        </div>
      </header>
    </Fragment>
  );
};

export default Navbar;
