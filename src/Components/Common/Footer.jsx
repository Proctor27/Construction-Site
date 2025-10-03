import React, { Fragment } from "react";

const Footer = () => {
  return (
    <Fragment>
      <footer className="footer animated-footer">
        <div className="footer-container">
          <div className="footer-row">
            {/* Company Info */}
            <div className="footer-column">
              <h3>UrbanEdge Constructions</h3>
              <p>
                Our post-construction services give you peace of mind knowing
                that we are still here for you even after.
              </p>
            </div>

            {/* Services */}
            <div className="footer-column">
              <h3>Our Services</h3>
              <ul>
                {[...Array(4)].map((_, i) => (
                  <li key={i}>
                    <a href="#">Specialty Construction</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div className="footer-column">
              <h3>Quick Links</h3>
              <ul>
                <li>
                  <a href="#">About Us</a>
                </li>
                <li>
                  <a href="#">Services</a>
                </li>
                <li>
                  <a href="#">Projects</a>
                </li>
                <li>
                  <a href="#">Blogs</a>
                </li>
                <li>
                  <a href="#">Contact Us</a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="footer-column">
              <h3>Contact Us</h3>
              <ul>
                <li>
                  <a href="#">(888-000-0000)</a>
                </li>
                <li>
                  <a href="#">info@example.com</a>
                </li>
              </ul>
              <p>
                B-18X, Rajaji Puram <br />
                Lucknow, Uttar Pradesh, 226017 <br />
                0522400XXXX
              </p>
            </div>
          </div>

          <hr />
          <div className="footer-bottom">
            &copy; 2024 UrbanEdge Constructions. All Rights Reserved.
          </div>
        </div>
      </footer>
    </Fragment>
  );
};

export default Footer;
