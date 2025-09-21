import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowLeft, FaArrowRight, FaTimes } from "react-icons/fa";

const drawings = [
  { img: "/drawings/drawing1.jpg", desc: "Mandala art – a detailed design I hand-drew to relax and focus my mind." },
  { img: "/drawings/drawing3.jpg", desc: "Pencil sketch capturing dynamic expression and personality, showcasing hand-crafted creativity." },
  { img: "/drawings/drawing4.jpg", desc: "Cartoon illustration – lively characters brought to life with playful detail and imagination." },
  { img: "/drawings/drawing5.jpg", desc: "Handmade lamp light – a craft I built to combine art with functionality." },
];

const Drawings = () => {
  const [current, setCurrent] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const currentSafe = current >= 0 && current < drawings.length ? current : 0;
  const currentDrawing = drawings[currentSafe];

  const handleNext = useCallback(() => {
    setCurrent((prev) => (prev + 1) % drawings.length);
  }, []);

  const handlePrev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + drawings.length) % drawings.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(handleNext, 4000);
    return () => clearInterval(interval);
  }, [handleNext]);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKey = (e) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isModalOpen, handleNext, handlePrev]);

  // Swipe handling in modal
  let touchStartX = 0;
  let touchEndX = 0;

  const handleTouchStart = (e) => {
    touchStartX = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e) => {
    touchEndX = e.changedTouches[0].screenX;
    if (touchEndX < touchStartX - 50) handleNext();
    if (touchEndX > touchStartX + 50) handlePrev();
  };

  // Swipe handling for main image
  const mainTouchStartX = useRef(0);
  const mainTouchEndX = useRef(0);

  const handleMainTouchStart = (e) => {
    mainTouchStartX.current = e.changedTouches[0].screenX;
  };
  const handleMainTouchEnd = (e) => {
    mainTouchEndX.current = e.changedTouches[0].screenX;
    if (mainTouchEndX.current < mainTouchStartX.current - 50) handleNext();
    if (mainTouchEndX.current > mainTouchStartX.current + 50) handlePrev();
  };

  return (
    <section
      id="drawings"
      className="min-h-screen py-20 px-6 bg-gradient-to-br from-gray-800 via-gray-900 to-black text-white flex flex-col items-center"
    >
      <h2 className="text-4xl font-bold mb-12 text-blue-400 text-center">Drawings & Crafts</h2>

      {/* Main Image */}
      <div
        className="relative w-full max-w-3xl flex flex-col items-center"
        onTouchStart={handleMainTouchStart}
        onTouchEnd={handleMainTouchEnd}
      >
        <div className="relative w-full flex items-center justify-center">
          {/* Prev Button */}
          <motion.button
            onClick={handlePrev}
            className="absolute left-[-35px] top-1/2 transform -translate-y-1/2 bg-gray-900 border-2 border-blue-400 text-blue-400 rounded-full p-2 shadow-md hover:shadow-blue-500 transition-all z-20 sm:left-[-45px] sm:p-3"
            whileHover={{ scale: 1.15 }}
            aria-label="Previous Drawing"
          >
            <FaArrowLeft />
          </motion.button>

          {/* Next Button */}
          <motion.button
            onClick={handleNext}
            className="absolute right-[-35px] top-1/2 transform -translate-y-1/2 bg-gray-900 border-2 border-blue-400 text-blue-400 rounded-full p-2 shadow-md hover:shadow-blue-500 transition-all z-20 sm:right-[-45px] sm:p-3"
            whileHover={{ scale: 1.15 }}
            aria-label="Next Drawing"
          >
            <FaArrowRight />
          </motion.button>

          {/* Image Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSafe}
              className="inline-flex items-center justify-center rounded-xl shadow-2xl border-4 border-blue-400 overflow-hidden bg-black cursor-pointer transition-all max-h-[500px] w-full"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.8 }}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 0 40px rgba(59,130,246,0.6)",
              }}
              onClick={openModal}
              aria-label="Open drawing in fullscreen"
            >
              <img
                src={currentDrawing.img}
                alt={currentDrawing.desc}
                className="max-w-full max-h-[500px] object-contain"
                draggable={false}
                loading="lazy"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Description Below Main Image */}
        <motion.p
          key={currentSafe + "-desc"}
          className="mt-4 text-gray-300 text-center font-semibold sm:text-lg"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.8 }}
        >
          {currentDrawing.desc}
        </motion.p>
      </div>

      {/* Progress Dots */}
      <div className="flex space-x-3 mt-6">
        {drawings.map((_, index) => (
          <span
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSafe ? "bg-blue-400 scale-125" : "bg-gray-600"
            }`}
          ></span>
        ))}
      </div>

      {/* Modal / Lightbox */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            role="dialog"
            aria-modal="true"
            aria-label="Drawing fullscreen modal"
          >
            <motion.div
              className="relative max-w-4xl max-h-full w-full sm:w-auto"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ duration: 0.3 }}
            >
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 text-white bg-gray-800 rounded-full p-3 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
                aria-label="Close modal"
              >
                <FaTimes size={20} />
              </button>

              {/* Prev / Next Buttons */}
              <button
                onClick={handlePrev}
                className="absolute left-0 top-1/2 transform -translate-y-1/2 text-blue-400 bg-gray-900 bg-opacity-70 p-3 rounded-r-full hover:shadow-blue-500 shadow-md transition z-50"
                aria-label="Previous Drawing"
              >
                <FaArrowLeft />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-0 top-1/2 transform -translate-y-1/2 text-blue-400 bg-gray-900 bg-opacity-70 p-3 rounded-l-full hover:shadow-blue-500 shadow-md transition z-50"
                aria-label="Next Drawing"
              >
                <FaArrowRight />
              </button>

              {/* Zoomable Image */}
              <motion.img
                src={currentDrawing.img}
                alt={currentDrawing.desc}
                className="max-w-full max-h-[80vh] object-contain select-none"
                draggable={false}
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
                loading="lazy"
              />

              {/* Modal Caption */}
              <p className="mt-4 text-gray-200 text-center font-medium text-lg sm:text-xl">
                {currentDrawing.desc}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Drawings;
