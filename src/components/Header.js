import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import profilePic from "../assets/profile.jpeg"; // Adjust path as needed

const links = ["home", "about", "projects", "skills", "drawings", "contact"];

const Header = () => {
  const [open, setOpen] = useState(false);

  const handleScroll = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-gray-900 text-white shadow-md z-50">
  <div className="w-full flex justify-between items-center pr-4 py-2">
    {/* Logo + Profile */}
    <motion.div
      className="flex items-center cursor-pointer select-none"
      onClick={() => handleScroll("home")}
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.05 }}
    >
      <img
        src={profilePic}
        alt="Lakshmi Profile"
        className="w-12 h-12 rounded-full object-cover mr-3 shadow-lg shadow-blue-500"
        draggable={false}
      />
      <h1 className="font-bold text-2xl">Lakshmi</h1>
    </motion.div>
<AnimatePresence>
  {open && (
    <motion.div
      className="md:hidden bg-gray-800 flex flex-col space-y-4 p-6 shadow-inner"
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {links.map((link) => (
        <motion.button
          key={link}
          onClick={() => handleScroll(link)}
          className="capitalize text-lg font-semibold text-left hover:text-blue-400 transition-colors"
          whileHover={{ scale: 1.05, color: "#3b82f6" }}
          whileTap={{ scale: 0.95 }}
        >
          {link}
        </motion.button>
      ))}
    </motion.div>
  )}
</AnimatePresence>

    {/* Desktop Navigation */}
    <nav className="hidden md:flex space-x-8">
      {links.map((link) => (
        <motion.button
          key={link}
          onClick={() => handleScroll(link)}
          className="capitalize text-lg font-medium hover:text-blue-400 transition-colors"
          whileHover={{ scale: 1.1, color: "#3b82f6" }}
          whileTap={{ scale: 0.95 }}
        >
          {link}
        </motion.button>
      ))}
    </nav>

    {/* Mobile Menu Button */}
    <button
      className="md:hidden text-3xl select-none focus:outline-none"
      onClick={() => setOpen(!open)}
      aria-label="Toggle menu"
    >
      ☰
    </button>
  </div>
</header>
  );
};

export default Header;
