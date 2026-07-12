import { useState } from "react";
import {
  FaBars,
  FaTimes,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

import "../styles/Navbar.css";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (

    <nav className="navbar">

      <div className="navbar-top">

        <div className="brand">

          <h2>Sivapriya T</h2>

          <p>
            Electronics & Instrumentation Engineer
          </p>

        </div>

        <div className="contact-info">

          <div>
            <FaEnvelope />
            <span>
              sivapriyat2007@gmail.com
            </span>
          </div>

          <div>
            <FaPhone />
            <span>
              +91 97150 11770
            </span>
          </div>

        </div>

      </div>

      <div className="navbar-bottom">

        <ul className={menuOpen ? "nav-links active" : "nav-links"}>

          <li><a href="#home">Home</a></li>

          <li><a href="#about">About</a></li>

          <li><a href="#skills">Skills</a></li>

          <li><a href="#projects">Projects</a></li>

          <li><a href="#education">Education</a></li>

          <li><a href="#certifications">Certificates</a></li>

          <li><a href="#achievements">Achievements</a></li>

          <li><a href="#leadership">Leadership</a></li>

          <li><a href="#contact">Contact</a></li>

        </ul>

        <div
          className="menu-icon"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

      </div>

    </nav>

  );

}

export default Navbar;