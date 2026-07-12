import { motion } from "framer-motion";
import {
  FaUserGraduate,
  FaLaptopCode,
  FaMicrochip,
  FaBullseye,
} from "react-icons/fa";
import "../styles/About.css";

const cards = [
  {
    icon: <FaUserGraduate />,
    title: "Education",
    text: "B.E. Electronics & Instrumentation Engineering\nCGPA: 8.76",
  },
  {
    icon: <FaLaptopCode />,
    title: "Software Development",
    text: "React • Node.js • Express • MongoDB • JavaScript",
  },
  {
    icon: <FaMicrochip />,
    title: "Embedded & IoT",
    text: "Sensors • Node-RED • MATLAB • IoT • Factory Io",
  },
  {
    icon: <FaBullseye />,
    title: "Career Goal",
    text: "Build innovative software and embedded solutions that create real-world impact.",
  },
];

function About() {
  return (
    <section className="about" id="about">

      <motion.div
        className="about-content"
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >

        <span className="section-tag">
          ABOUT ME
        </span>

        {/* <h2>
          Passionate Engineer &
          <span>  </span>
        </h2> */}

        <p className="about-text">
          I am a passionate Electronics and Instrumentation Engineering
          student at <strong>Kongu Engineering College</strong> with a CGPA
          of <strong>8.76</strong>. I enjoy designing modern web
          applications, IoT solutions and embedded systems that solve
          real-world problems through innovation, teamwork and continuous
          learning.
        </p>

        <div className="about-grid">

          {cards.map((card, index) => (

            <motion.div
              key={index}
              className="about-card"
              whileHover={{
                y: -12,
                scale: 1.03,
              }}
            >

              <div className="icon-box">
                {card.icon}
              </div>

              <h3>{card.title}</h3>

              <p>{card.text}</p>

            </motion.div>

          ))}

        </div>

      </motion.div>

    </section>
  );
}

export default About;