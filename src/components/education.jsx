import { motion } from "framer-motion";
import { FaGraduationCap, FaSchool } from "react-icons/fa";
import "../styles/Education.css";

const educationData = [
  {
    icon: <FaGraduationCap />,
    title: "B.E. Electronics & Instrumentation Engineering",
    institute: "Kongu Engineering College",
    year: "2024 - 2028",
    result: "Current CGPA: 8.76",
  },
  {
    icon: <FaSchool />,
    title: "Higher Secondary School",
    institute: "URC Palaniammal Higher Secondary School",
    year: "2022 - 2024",
    result: "Percentage: 79.93%",
  },
  {
    icon: <FaSchool />,
    title: "Secondary School",
    institute: "URC Palaniammal Higher Secondary School",
    year: "2021 - 2022",
    result: "Percentage: 82%",
  },
];

function Education() {
  return (
    <section className="education" id="education">

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .7 }}
        viewport={{ once: true }}
      >
        Education
      </motion.h2>

      <p className="education-subtitle">
        My academic journey has strengthened my foundation in Electronics,
        Instrumentation, programming and emerging technologies.
      </p>

      <div className="timeline">

        {educationData.map((item, index) => (

          <motion.div
            key={index}
            className="timeline-item"
            initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              duration: .6,
              delay: index * .15,
            }}
            viewport={{ once: true }}
          >

            <div className="timeline-icon">
              {item.icon}
            </div>

            <div className="timeline-content">

              <span className="year">
                {item.year}
              </span>

              <h3>{item.title}</h3>

              <h4>{item.institute}</h4>

              <p>{item.result}</p>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Education;