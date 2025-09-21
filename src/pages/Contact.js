import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { toast, Toaster } from "react-hot-toast";

const Contact = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_kk6w1de",   // Your EmailJS Service ID
        "template_9upq7oa",  // Your EmailJS Template ID
        form.current,
        "5ga69pcO0Tg6HgYk8"  // Your EmailJS Public Key
      )
      .then(
        () => {
          toast.success(" Message sent successfully!");
          form.current.reset();
          setLoading(false);
        },
        (error) => {
          toast.error("❌ Failed to send message. Please try again.");
          setLoading(false);
          console.error(error);
        }
      );
  };

  return (
    <motion.section
      id="contact"
      className="min-h-screen py-20 px-6 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <Toaster /> {/* Toast container */}
      <div className="max-w-4xl mx-auto text-center">
        {/* Glowing card */}
        <div className="bg-gray-900 p-8 rounded-xl hover:shadow-2xl hover:shadow-blue-400 transition-all duration-300">
          <h2 className="text-4xl font-bold mb-6 text-blue-400">Contact Me</h2>
          <p className="text-gray-300 mb-4">
            Have an idea, feedback, or just want to say hi?
          </p>
          <p className="text-gray-400 mb-6">
            Drop me a message — whether it's about a collaboration, a creative spark, or just some curious thoughts!
          </p>

          <form
            ref={form}
            onSubmit={sendEmail}
            className="flex flex-col space-y-4 max-w-md mx-auto"
          >
            {/* Input Fields */}
            <input
              type="text"
              name="user_name"
              placeholder="Name"
              required
              className="p-3 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-400 hover:shadow-lg hover:shadow-blue-400 hover:scale-105 transition-transform duration-200"
            />
            <input
              type="email"
              name="user_email"
              placeholder="Email"
              required
              className="p-3 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-400 hover:shadow-lg hover:shadow-blue-400 hover:scale-105 transition-transform duration-200"
            />
            <textarea
              name="message"
              placeholder="Your Message..."
              rows={4}
              required
              className="p-3 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-400 hover:shadow-lg hover:shadow-blue-400 hover:scale-105 transition-transform duration-200"
            />

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`flex justify-center items-center gap-2 bg-blue-400 hover:bg-blue-500 text-black font-bold py-3 rounded transition hover:shadow-md hover:shadow-blue-400 ${
                loading
                  ? "opacity-70 cursor-not-allowed shadow-lg shadow-blue-400 animate-pulse"
                  : ""
              }`}
            >
              {loading ? (
                <>
                  <span className="w-5 h-5 border-2 border-t-2 border-black border-t-transparent rounded-full animate-spin"></span>
                  Sending...
                </>
              ) : (
                "Send Message"
              )}
            </button>
          </form>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
