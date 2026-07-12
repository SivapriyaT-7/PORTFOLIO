// import { motion } from "framer-motion";
// import {
//   FaGraduationCap,
//   FaProjectDiagram,
//   FaCertificate,
//   FaAward,
// } from "react-icons/fa";
// import "../styles/Stats.css";

// function Stats() {
//   const stats = [
//     {
//       icon: <FaGraduationCap />,
//       number: "8.76",
//       text: "CGPA",
//     },
//     {
//       icon: <FaProjectDiagram />,
//       number: "3",
//       text: "Projects",
//     },
//     {
//       icon: <FaCertificate />,
//       number: "4",
//       text: "Certificates",
//     },
//     {
//       icon: <FaAward />,
//       number: "2",
//       text: "Achievements",
//     },
//   ];

//   return (
//     <section className="stats">

//       <div className="stats-container">

//         {stats.map((item, index) => (

//           <motion.div
//             key={index}
//             className="stat-card"
//             whileHover={{ y: -10 }}
//             transition={{ duration: 0.3 }}
//           >
//             <div className="stat-icon">
//               {item.icon}
//             </div>

//             <h2>{item.number}</h2>

//             <p>{item.text}</p>

//           </motion.div>

//         ))}

//       </div>

//     </section>
//   );
// }

// export default Stats;