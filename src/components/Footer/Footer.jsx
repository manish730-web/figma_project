// import React from "react";
// import { Container, Row, Col } from "react-bootstrap";
// import "./Footer.css";

// function Footer() {
//   return (
//     <footer className="footer-section">
//       <Container>
//         <Row>
//           <Col md={4}>
//             <h3>Furniro</h3>
//             <p>Beautiful furniture for beautiful homes.</p>
//           </Col>

//           <Col md={4}>
//             <h5>Links</h5>
//             <p>Home</p>
//             <p>Shop</p>
//             <p>About</p>
//             <p>Contact</p>
//           </Col>

//           <Col md={4}>
//             <h5>Help</h5>
//             <p>Payment Options</p>
//             <p>Returns</p>
//             <p>Privacy Policies</p>
//           </Col>
//         </Row>

//         <hr />

//         <p className="text-center">
//           © 2026 Furniro. All rights reserved.
//         </p>
//       </Container>
//     </footer>
//   );
// }

// export default Footer;




import React, { useState } from "react";
import { Link } from "react-router-dom";

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

import "./Footer.css";

function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    alert("Thank you for subscribing!");
    setEmail("");
  };

  return (
    <footer className="furniro-footer">

      <div className="container">

        <div className="row footer-main">

          {/* Company Information */}
          <div className="col-lg-4 col-md-6 footer-company">

            <h2 className="footer-logo">Furniro.</h2>

            <p className="footer-address">
              400 University Drive Suite 200
              <br />
              Coral Gables,
              <br />
              FL 33134 USA
            </p>

          </div>

          {/* Links */}
          <div className="col-lg-2 col-md-6 col-6 footer-column">

            <h4>Links</h4>

            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/shop">Shop</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>

          </div>

          {/* Help */}
          <div className="col-lg-2 col-md-6 col-6 footer-column">

            <h4>Help</h4>

            <ul>
              <li><a href="#payment">Payment Options</a></li>
              <li><a href="#returns">Returns</a></li>
              <li><a href="#privacy">Privacy Policies</a></li>
            </ul>

          </div>

          {/* Newsletter */}
          <div className="col-lg-4 col-md-6 footer-newsletter">

            <h4>Newsletter</h4>

            <form onSubmit={handleSubscribe} className="newsletter-form">

              <input
                type="email"
                placeholder="Enter Your Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <button type="submit">
                SUBSCRIBE
              </button>

            </form>

            {/* Social Media */}
            <div className="footer-social">

              <a href="#facebook" aria-label="Facebook">
                <FaFacebookF />
              </a>

              <a href="#instagram" aria-label="Instagram">
                <FaInstagram />
              </a>

              <a href="#twitter" aria-label="Twitter">
                <FaTwitter />
              </a>

              <a href="#linkedin" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>

            </div>

          </div>

        </div>

        {/* Copyright */}
        <div className="footer-bottom">

          <p>
            2026 Furniro. All rights reserved.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;