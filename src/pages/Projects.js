import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaLaptopCode, FaUsers } from "react-icons/fa";

const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen py-20 px-6 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white flex flex-col items-center"
    >
      {/* Title */}
      <motion.h2
        className="text-4xl font-bold mb-12 text-blue-400 text-center"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        My Projects
      </motion.h2>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl w-full">
        
        {/* War Memorial Project */}
        <motion.div
          className="bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col hover:shadow-blue-500 hover:scale-105 hover:-translate-y-2 transition-all border border-gray-700"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <FaLaptopCode className="text-blue-400 text-4xl mb-4" />
          <h3 className="text-2xl font-semibold mb-3">War Memorial Website</h3>
          <p className="text-gray-300 mb-4">
            A project dedicated to honoring the sacrifices of brave soldiers, 
            showcasing their stories and memories with respect and pride.
          </p>
          <a
            href="https://war-memorial1.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-blue-400 hover:text-blue-300 font-semibold"
          >
            Visit Project <FaExternalLinkAlt className="ml-2" />
          </a>
        </motion.div>

        {/* NSS Website */}
        <motion.div
          className="bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col hover:shadow-blue-500 hover:scale-105 hover:-translate-y-2 transition-all border border-gray-700"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <FaUsers className="text-blue-400 text-4xl mb-4" />
          <h3 className="text-2xl font-semibold mb-3">NSS Website</h3>
          <p className="text-gray-300 mb-4">
            Built for the National Service Scheme, this website highlights 
            activities, events, and contributions made by the NSS unit.
          </p>
          <a
            href="http://nss-mu.cercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-blue-400 hover:text-blue-300 font-semibold"
          >
            Visit Project <FaExternalLinkAlt className="ml-2" />
          </a>
        </motion.div>

        {/* Placeholder for Future Projects */}
        <motion.div
          className="bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col items-center justify-center text-center hover:shadow-blue-500 hover:scale-105 hover:-translate-y-2 transition-all border border-gray-700 md:col-span-2"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <FaLaptopCode className="text-blue-400 text-5xl mb-4" />
          <h3 className="text-2xl font-semibold mb-3">More Projects Coming Soon</h3>
          <p className="text-gray-300 max-w-xl">
            I am currently working on new ideas and upcoming projects. 
            Stay tuned to see more exciting work in the near future!
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
