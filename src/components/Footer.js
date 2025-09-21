import { useState } from "react";
import {
  FaLinkedin,
  FaGithub,
 
  FaEnvelope,
  
 
} from "react-icons/fa";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim() === "") return;
    // Here you can handle actual newsletter signup logic (API call etc)
    setSubmitted(true);
    setEmail("");
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <footer className="bg-gray-900 text-gray-400 py-12 mt-12">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* About */}
        <div>
          <h3 className="text-white text-xl font-semibold mb-4">Lakshmi</h3>
          <p className="text-gray-400 max-w-sm">
            Passionate artist and developer bringing creativity and technology together.
            Explore my work and feel free to get in touch!
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li>
              <a href="/" className="hover:text-blue-400 transition">
                Home
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-blue-400 transition">
                About
              </a>
            </li>
            <li>
               <a href="/Skills" className="hover:text-blue-400 transition">
                Skills
              </a>
            </li>
            <li>
              <a href="/drawings" className="hover:text-blue-400 transition">
                Drawings & Crafts
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-blue-400 transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <p className="flex items-center space-x-3 mb-2">
            <FaEnvelope className="text-blue-400" />
            <a
              href="mailto:lakshmiii1006@gmail.com"
              className="hover:text-blue-400 transition"
            >
              lakshmiii1006@gmail.com
            </a>
          </p>
          

          <div className="flex space-x-6 text-2xl">
            <a
              href="https://www.linkedin.com/in/lakshmi-m-a22b60375?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-blue-500 transition"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/Lakshmi10062007"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-gray-300 transition"
            >
              <FaGithub />
            </a>
            
              
      
          </div>
        </div>

        {/* Newsletter Signup */}
        <div>
          <h4 className="text-white font-semibold mb-4">Newsletter</h4>
          <p className="mb-4 text-gray-400 max-w-xs">
            Subscribe to get the latest updates and creative insights.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col space-y-3">
            <input
              type="email"
              placeholder="Your email"
              aria-label="Email for newsletter signup"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="px-4 py-2 rounded-md bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-400"
            />
            <button
              type="submit"
              className="bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
            >
              Subscribe
            </button>
            {submitted && (
              <p className="text-green-400 text-sm mt-1">
                Thanks for subscribing!
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Bottom copyright */}
      <div className="mt-12 border-t border-gray-800 pt-6 text-center text-white-600 text-sm">
        © 2025 Lakshmi. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
