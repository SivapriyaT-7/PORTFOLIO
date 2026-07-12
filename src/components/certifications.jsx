import { motion } from "framer-motion";
import {
  FaCertificate,
  FaPython,
  FaMicrochip,
  FaNetworkWired,
} from "react-icons/fa";
import "../styles/Certifications.css";

function Certifications() {

  const certificates = [
    {
      icon: <FaCertificate />,
      title: "NPTEL",
      subtitle: "Sensor Technologies: Physics, Fabrication and Circuits",
    },

    {
      icon: <FaPython />,
      title: "Infosys Springboard",
      subtitle: "Introduction to Python",
    },

    {
      icon: <FaNetworkWired />,
      title: "IIoT",
      subtitle: "Node-RED",
    },

    {
      icon: <FaMicrochip />,
      title: "Micro Electronics",
      subtitle: "Silicon Processes Application for Medical Products",
    },
  ];

  return (

    <section className="certifications" id="certifications">

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .7 }}
        viewport={{ once: true }}
      >
        Certifications
      </motion.h2>

      <p className="certificate-subtitle">
        Professional certifications that strengthened my knowledge in
        programming, IoT, embedded systems and Electronics engineering.
      </p>

      <div className="certificate-grid">

        {certificates.map((item, index) => (

          <motion.div
            key={index}
            className="certificate-card"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: .5,
              delay: index * .15,
            }}
            whileHover={{
              y: -12,
            }}
            viewport={{ once: true }}
          >

            <div className="certificate-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>{item.subtitle}</p>

          </motion.div>

        ))}

      </div>

    </section>

  );
}

export default Certifications;