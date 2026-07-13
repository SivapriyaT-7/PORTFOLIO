import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaDownload,
} from "react-icons/fa";

import { motion } from "framer-motion";
import "../styles/Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .7 }}
        viewport={{ once: true }}
      >
        Contact
      </motion.h2>

      {/* <p className="contact-subtitle">
        I'm always interested in internships, collaborations and exciting
        opportunities. Feel free to connect with me.
      </p> */}

      <motion.div
        className="contact-container"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .7 }}
        viewport={{ once: true }}
      >

        <div className="contact-card">

          <div className="contact-item">

            <div className="icon">
              <FaEnvelope />
            </div>

            <div>
              <h4>Email</h4>
              <p>sivapriyat2007@gmail.com</p>
            </div>

          </div>

          <div className="contact-item">

            <div className="icon">
              <FaPhone />
            </div>

            <div>
              <h4>Phone</h4>
              <p>+91 97150 11770</p>
            </div>

          </div>

          <div className="contact-item">

            <div className="icon">
              <FaMapMarkerAlt />
            </div>

            <div>
              <h4>Location</h4>
              <p>Erode, Tamil Nadu, India</p>
            </div>

          </div>

          <div className="social-links">

            <a
              href="https://github.com/SivapriyaT-7"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/sivapriya-t-7b151532a"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

            <a
              // href="/resume.pdf"
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              target="_blank"
              rel="noreferrer"
            >
              <FaDownload />
            </a>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=sivapriyat2007@gmail.com"
            target="_blank"
              rel="noreferrer"
              >
  <FaEnvelope /> 
</a>
          </div>

        </div>

      </motion.div>

    </section>
  );
}

export default Contact;