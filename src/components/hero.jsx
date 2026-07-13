import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaDownload, FaArrowRight } from "react-icons/fa";
import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      <motion.div
        className="hero-left"
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >

        <TypeAnimation
          sequence={[
            "Electronics & Instrumentation Engineer",
            1000,
            "Frontend Developer",
            1000,
            "IoT Enthusiast",
            1000,
          ]}
          speed={50}
          repeat={Infinity}
          className="typing"
        />

        <p className="hero-description">
          Passionate Electronics & Instrumentation Engineering student with
          strong interest in IoT, Embedded Systems and Full Stack Development.
          I enjoy building innovative solutions that combine hardware and
          software to solve real-world problems.
        </p>

        <div className="hero-buttons">

          <a
            // href="/resume.pdf"
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            target="_blank"
            rel="noreferrer"
            className="btn primary-btn"
          >
            <FaDownload />
            Resume
          </a>

          <a href="#projects" className="btn secondary-btn">
            <FaArrowRight />
            View Projects
          </a>

        </div>

      </motion.div>

      <motion.div
        className="hero-right"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
      >

        <div className="image-wrapper">

          {/* <img
            src="/profile.jpeg"
            alt="Sivapriya"
            className="profile-image"
          /> */}
          <img
  src={`${import.meta.env.BASE_URL}profile.jpeg`}
  alt="Sivapriya"
  className="profile-image"
/>

        </div>

      </motion.div>

    </section>
  );
}

export default Hero;