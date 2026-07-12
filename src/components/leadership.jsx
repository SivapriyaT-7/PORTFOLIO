import { motion } from "framer-motion";
import {
  FaUsers,
  FaChalkboardTeacher,
  FaCalendarCheck,
} from "react-icons/fa";
import "../styles/Leadership.css";

function Leadership() {

  const leadership = [

    {
      icon: <FaUsers />,
      title: "Executive Member",
      organization: "Instrument Society of India (ISOI)",
      description:
        "Actively contributed to organizing technical events, workshops, seminars and student engagement activities within the department.",
    },

    {
      icon: <FaChalkboardTeacher />,
      title: "SPOC",
      organization: "Industrial Engineering Forum (IEF)",
      description:
        "Served as the Single Point of Contact (SPOC), coordinating student participation and ensuring smooth execution of technical events.",
    },

    {
      icon: <FaCalendarCheck />,
      title: "Event Organizer",
      organization: "Department Technical Events",
      description:
        "Successfully organized technical sessions, department events and student activities by collaborating with faculty and fellow members.",
    },

  ];

  return (

    <section className="leadership" id="leadership">

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .7 }}
        viewport={{ once: true }}
      >
        Leadership & Responsibilities
      </motion.h2>

      <p className="leadership-subtitle">
        Leadership roles that strengthened my communication,
        teamwork, event management and organizational skills.
      </p>

      <div className="leadership-grid">

        {leadership.map((item, index) => (

          <motion.div
            key={index}
            className="leadership-card"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: .6,
              delay: index * .15,
            }}
            whileHover={{
              y: -12,
            }}
            viewport={{ once: true }}
          >

            <div className="leadership-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <h4>{item.organization}</h4>

            <p>{item.description}</p>

          </motion.div>

        ))}

      </div>

    </section>

  );
}

export default Leadership;