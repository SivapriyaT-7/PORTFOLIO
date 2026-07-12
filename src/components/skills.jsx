import { motion } from "framer-motion";
import {
  FaCode,
  FaTools,
  FaMicrochip,
} from "react-icons/fa";
import "../styles/Skills.css";

function Skills() {

  const skills = [
    {
      icon: <FaCode />,
      title: "Programming",
      items: [
        "C",
        "Java"
      ],
    },

    {
      icon: <FaTools />,
      title: "Tools & Software",
      items: [
        "Git",
        "GitHub",
        "MATLAB",
        "Node-RED",
        "Factory IO"
      ],
    },

    {
      icon: <FaMicrochip />,
      title: "Core Skills",
      items: [
        "IoT",
        "Embedded Systems",
        "Sensors",
        "Instrumentation"
      ],
    },
  ];

  return (
    <section className="skills" id="skills">

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .7 }}
        viewport={{ once: true }}
      >
        Skills
      </motion.h2>

      <p className="skills-subtitle">
        Technologies and tools that I use for software development,
        embedded systems, IoT projects and engineering applications.
      </p>

      <div className="skills-grid">

        {skills.map((skill, index) => (

          <motion.div
            key={index}
            className="skill-card"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: .5,
              delay: index * .15,
            }}
            whileHover={{
              y: -12,
              scale: 1.02,
            }}
            viewport={{ once: true }}
          >

            <div className="skill-icon">
              {skill.icon}
            </div>

            <h3>{skill.title}</h3>

            <div className="skill-list">

              {skill.items.map((item) => (

                <span key={item}>
                  {item}
                </span>

              ))}

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Skills;