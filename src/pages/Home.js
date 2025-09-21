import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import profilePic from "../assets/profile.jpeg"; // ✅ Correct image path

const Home = () => {
  const cards = [
    {
      title: "About Me",
      desc: "Learn about my educational journey, sports, and creative interests.",
      path: "/about",
    },
    {
      title: "Skills",
      desc: "Technical basics, teaching, presentations, and creative hobbies.",
      path: "/skills",
    },
    {
      title: "Projects",
      desc: "Explore NSS and War Memorial websites and upcoming projects.",
      path: "/projects",
    },
    {
      title: "Hobbies",
      desc: "From singing and drawing to crafting and dancing — my creative outlets.",
      path: "/hobbies",
    },
  ];

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
      <div className="flex flex-col items-center justify-center pt-24 px-4 sm:px-6 text-center z-10 relative">
        {/* Profile Image */}
        <img
          src={profilePic}
          alt="Lakshmi's Profile"
          className="w-32 h-32 sm:w-40 sm:h-40 object-cover rounded-full shadow-lg mb-6"
        />

        {/* Heading */}
        <motion.h1
          className="text-3xl sm:text-5xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-blue-600"
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, type: "spring" }}
        >
          Hi, I'm Lakshmi
        </motion.h1>

        {/* Summary */}
        <motion.p
          className="max-w-2xl text-gray-300 text-sm sm:text-base leading-relaxed px-2"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          I’m someone who believes in bringing energy and positivity to everything I do.
          Whether on the field or in a classroom, I always strive to lead with passion and stay true to myself.
          Creativity fuels me, whether I’m collaborating with others or diving into my hobbies.
        </motion.p>

        {/* Navigable Cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl w-full mt-10 px-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.2 } },
          }}
        >
          {cards.map((item, index) => (
            <Link key={index} to={item.path} className="w-full">
              <motion.div
                className="p-5 sm:p-6 rounded-lg bg-gray-800 bg-opacity-50 hover:bg-opacity-80 cursor-pointer shadow-lg hover:shadow-blue-500 h-full"
                whileHover={{ scale: 1.05, y: -5 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h3 className="text-xl sm:text-2xl font-semibold text-blue-400 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-sm sm:text-base">{item.desc}</p>
              </motion.div>
            </Link>
          ))}
        </motion.div>

        {/* Scroll Down Indicator */}
        <motion.div
          className="absolute bottom-6 flex flex-col items-center z-10"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="w-2.5 h-2.5 rounded-full bg-blue-400 mb-2" />
          <p className="text-gray-400 text-xs sm:text-sm">Scroll Down</p>
        </motion.div>
      </div>

      {/* Animated Background Shapes */}
      <motion.div
        className="absolute top-10 left-10 w-48 sm:w-72 h-48 sm:h-72 bg-blue-700 rounded-full opacity-20 filter blur-3xl"
        animate={{ x: [0, 200, 0], y: [0, -50, 0] }}
        transition={{ duration: 15, repeat: Infinity, repeatType: "loop", ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-0 w-64 sm:w-96 h-64 sm:h-96 bg-blue-500 rounded-full opacity-20 filter blur-2xl"
        animate={{ x: [0, -200, 0], y: [0, 80, 0] }}
        transition={{ duration: 18, repeat: Infinity, repeatType: "loop", ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 w-48 sm:w-64 h-48 sm:h-64 bg-blue-400 rounded-full opacity-15 filter blur-2xl"
        animate={{ x: [-50, 50, -50], y: [0, -30, 0] }}
        transition={{ duration: 12, repeat: Infinity, repeatType: "loop", ease: "easeInOut" }}
      />
    </section>
  );
};

export default Home;
