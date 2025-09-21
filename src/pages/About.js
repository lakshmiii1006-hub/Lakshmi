import { motion } from "framer-motion";
import { FaMedal, FaMicrophone } from "react-icons/fa";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen py-20 px-6 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white flex flex-col items-center"
    >
      {/* Section Title */}
      <motion.h2
        className="text-3xl md:text-4xl font-bold mb-8 text-blue-400 text-center"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        About Me
      </motion.h2>

      {/* Life Journey Summary */}
      <motion.p
        className="max-w-3xl text-center text-gray-300 text-base md:text-lg mb-12 leading-relaxed"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        I’m Lakshmi — a tech driven and curious individual currently in my final year of diploma studies at Karnataka Polytechnic. 
        My journey started at <span className="text-blue-400 font-semibold">Padua Educational Institution</span>, where I learned the importance of discipline, responsibility, and setting goals. 
        After completing my 10th grade, I made the decision to pursue a diploma — a choice that pushed me beyond textbooks and into real-world applications, leadership roles, and public-facing opportunities.
        <br /><br />
        I speak four languages fluently — <span className="text-blue-400 font-semibold">Hindi, English, Kannada, and Tulu</span> — and use this ability to connect with diverse groups of people. 
        Each phase of my life has shaped my confidence — from representing my school in sports to standing <span className="text-blue-400 font-semibold">as captain </span>. 
        More than achievements, I value growth — the ability to adapt, learn, and become better through every challenge and every opportunity.
      </motion.p>

      {/* Highlight Cards - Leadership + Communication */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl w-full mb-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.2 } },
        }}
      >
        {/* Leadership & Sports */}
        <motion.div
          className="flex flex-col items-center text-center p-6 rounded-xl bg-gray-800 bg-opacity-50 shadow-lg hover:bg-opacity-80 hover:shadow-blue-500 hover:scale-105 hover:-translate-y-2 transition cursor-pointer"
          whileHover={{ scale: 1.05, y: -5 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <FaMedal className="text-blue-400 text-3xl mb-3" />
          <h3 className="text-xl font-semibold mb-2">Leadership & Teamwork</h3>
          <p className="text-gray-300 text-sm md:text-base">
            Leading my school’s sports team at the district level taught me discipline, decision-making, and how to bring out the best in others. 
            Those early leadership experiences still guide how I approach challenges today.
          </p>
        </motion.div>

        {/* Communication */}
        <motion.div
          className="flex flex-col items-center text-center p-6 rounded-xl bg-gray-800 bg-opacity-50 shadow-lg hover:bg-opacity-80 hover:shadow-blue-500 hover:scale-105 hover:-translate-y-2 transition cursor-pointer"
          whileHover={{ scale: 1.05, y: -5 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <FaMicrophone className="text-blue-400 text-3xl mb-3" />
          <h3 className="text-xl font-semibold mb-2">Communication & Confidence</h3>
          <p className="text-gray-300 text-sm md:text-base">
            Whether hosting events or presenting ideas, I enjoy expressing thoughts clearly and connecting with people. 
            With preparation and purpose, communication becomes one of my strongest assets.
          </p>
        </motion.div>
      </motion.div>

      {/* Closing Statement */}
      <motion.div
        className="max-w-3xl text-center text-gray-300 text-base md:text-lg leading-relaxed"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        I believe success isn't defined by titles or scores — it's shaped by how we grow from the challenges we face and the people we become along the way. 
        My goal is to keep learning, stay grounded, and contribute meaningfully wherever I go.
      </motion.div>
    </section>
  );
};

export default About;
