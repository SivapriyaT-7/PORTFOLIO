import { motion } from "framer-motion";
import { FaAward, FaMedal } from "react-icons/fa";
import "../styles/Achievements.css";

function Achievements() {

  const achievements = [
    {
      icon: <FaAward />,
      title: "Aryabhatta National Mathematics Competition",
      description:
        "Achieved a perfect 100% score in the Aryabhatta National Mathematics Competition, demonstrating strong analytical and problem-solving skills.",
    },

    {
      icon: <FaMedal />,
      title: "Zonal Level Volleyball Player",
      description:
        "Represented my school in zonal-level volleyball tournaments and qualified for district-level competitions through teamwork and dedication.",
    },
  ];

  return (
    <section className="achievements" id="achievements">

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Achievements
      </motion.h2>

      <p className="achievement-subtitle">
        Milestones that reflect my academic excellence, leadership,
        teamwork and commitment towards continuous learning.
      </p>

      <div className="achievement-grid">

        {achievements.map((item, index) => (

          <motion.div
            key={index}
            className="achievement-card"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: index * 0.2,
            }}
            whileHover={{
              y: -12,
            }}
            viewport={{ once: true }}
          >

            <div className="achievement-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>{item.description}</p>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Achievements;