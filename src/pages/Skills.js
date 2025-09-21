import { motion } from "framer-motion";
import {
  FaPython,
  FaJava,
  FaDatabase,
  FaCode,
 
  FaMusic,
  FaPaintBrush,
  FaTheaterMasks,
  FaStar,
  FaVideo,
  
 
} from "react-icons/fa";

const Skills = () => {
  return (
    <section className="min-h-screen py-16 px-4 sm:px-6 md:px-12 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white flex flex-col items-center">
      {/* Section Title */}
      <motion.h2
        className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-10 text-blue-400 text-center"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        Skills & Talents
      </motion.h2>

      {/* Intro Summary */}
      <motion.p
        className="max-w-xl sm:max-w-3xl text-center text-gray-300 text-sm sm:text-lg md:text-xl mb-12 sm:mb-14 leading-relaxed"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        I’m still learning, but I enjoy understanding how things work — especially in tech, people, and creativity.
        Whether it's coding something small or hosting a stage event, I try to give my best and learn from every step.
        What I may lack in experience, I make up with curiosity, commitment, and the drive to grow.
      </motion.p>

      {/* Technical Skills */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl w-full mb-14"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.2 } },
        }}
      >
        {[
          {
            icon: <FaPython className="text-blue-400 text-2xl mb-2 sm:text-3xl" />,
            title: "Python (Basics)",
            desc: "I’ve explored basic syntax and logic building in Python.",
          },
          {
            icon: <FaJava className="text-blue-400 text-2xl mb-2 sm:text-3xl" />,
            title: "Java",
            desc: "Understanding object-oriented programming through Java fundamentals.",
          },
          {
            icon: <FaDatabase className="text-blue-400 text-2xl mb-2 sm:text-3xl" />,
            title: "DBMS",
            desc: "Familiar with concepts like tables, queries, and data relationships.",
          },
          {
            icon: <FaCode className="text-blue-400 text-2xl mb-2 sm:text-3xl" />,
            title: "HTML, CSS & React (Basics)",
            desc: "Learning to build responsive layouts and simple interfaces.",
          },
        ].map((item, index) => (
          <motion.div
            key={index}
            className="p-5 sm:p-6 rounded-lg bg-gray-800 bg-opacity-50 shadow-lg hover:bg-opacity-80 hover:shadow-blue-500 hover:scale-105 hover:-translate-y-2 transition-all cursor-pointer"
            whileHover={{ scale: 1.05, y: -5 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {item.icon}
            <h3 className="text-lg sm:text-xl font-semibold text-blue-400 mb-1">
              {item.title}
            </h3>
            <p className="text-gray-300 text-xs sm:text-sm">{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>


      {/* Hobbies & Talents - Dice pattern 5 */}
      <motion.div
        className="max-w-4xl p-6 sm:p-8 rounded-lg shadow-lg border-2 border-blue-500 bg-gray-800 hover:bg-gray-700 hover:shadow-blue-500 hover:scale-105 hover:-translate-y-2 transition-all mb-20 mx-4 sm:mx-0"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h3 className="text-2xl sm:text-3xl font-semibold mb-6 text-blue-400 text-center">
          Hobbies & Talents
        </h3>
        <div className="grid grid-cols-3 grid-rows-3 gap-6 max-w-xs sm:max-w-md mx-auto text-center text-gray-300 text-sm sm:text-base">
          {/* Top-left */}
          <div className="flex flex-col items-center">
            <FaMusic className="text-blue-400 text-3xl sm:text-4xl mb-2" />
            <span className="font-medium">Singing</span>
          </div>

          {/* Top-center (empty) */}
          <div></div>

          {/* Top-right */}
          <div className="flex flex-col items-center">
            <FaPaintBrush className="text-blue-400 text-3xl sm:text-4xl mb-2" />
            <span className="font-medium">Drawing</span>
          </div>

          {/* Middle-left (empty) */}
          <div></div>

          {/* Center */}
          <div className="flex flex-col items-center">
            <FaTheaterMasks className="text-blue-400 text-3xl sm:text-4xl mb-2" />
            <span className="font-medium">Crafting</span>
          </div>

          {/* Middle-right (empty) */}
          <div></div>

          {/* Bottom-left */}
          <div className="flex flex-col items-center">
            <FaStar className="text-blue-400 text-3xl sm:text-4xl mb-2" />
            <span className="font-medium">Dancing</span>
          </div>

          {/* Bottom-center (empty) */}
          <div></div>

          {/* Bottom-right */}
          <div className="flex flex-col items-center">
            <FaVideo className="text-blue-400 text-3xl sm:text-4xl mb-2" />
            <span className="font-medium">Video Editing</span>
          </div>
        </div>
        <p className="mt-6 text-gray-400 italic text-center text-sm sm:text-base">
          These creative passions fuel my energy, inspire me, and help me balance life.
        </p>
      </motion.div>
    </section>
  );
};

export default Skills;
