import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaLaptopCode,
} from "react-icons/fa";
import "../styles/Projects.css";

const projects = [
  {
    title: "Attendance Management System",
    description:
      "A MERN Stack application for managing daily student attendance with secure MongoDB Atlas storage and a responsive user interface.",

    github: "https://github.com/SivapriyaT-7/attendance_system_2",
    live: "https://attendance-system-2-1-frontend1.onrender.com/",
  },

  {
    title: "Insole Based Ground Reaction Force Measurement and Gait Analysis",
    description:
      "A wearable healthcare system using ESP32 and FSR sensors for real-time gait analysis, pressure monitoring and Ground Reaction Force measurement.",

    github: "",
    live: "",
  },

  {
    title: "Personal Portfolio",
    description:
      "A premium responsive portfolio developed using React, Framer Motion and modern UI principles with smooth animations and attractive design.",

    github: "",
    live: "",
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Projects
      </motion.h2>

      <p className="projects-subtitle">
        A collection of software and hardware projects showcasing my
        development skills, embedded systems knowledge and IoT experience.
      </p>

      <div className="projects-grid">

        {projects.map((project, index) => (

          <motion.div
            key={index}
            className="project-card"
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: index * 0.15,
            }}
            whileHover={{
              y: -12,
            }}
            viewport={{ once: true }}
          >

            <div className="project-icon">
              <FaLaptopCode />
            </div>

            <div className="project-content">

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              {(project.github || project.live) && (

                <div className="project-buttons">

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="github"
                    >
                      <FaGithub />
                      GitHub
                    </a>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="live"
                    >
                      <FaExternalLinkAlt />
                      Live Demo
                    </a>
                  )}

                </div>

              )}

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Projects;