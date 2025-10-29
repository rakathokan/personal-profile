import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-white shadow fixed top-0 left-0 w-full z-50"
    >
      <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* === Logo === */}
        <motion.a
          href="#hero"
          whileHover={{ scale: 1.1 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="text-xl font-bold text-[#333333] font-poppins hover:text-[#6C63FF] transition"
        >
          MyProfile
        </motion.a>

        {/* === Desktop Menu === */}
        <ul className="hidden md:flex space-x-6 text-[#333333] font-medium">
          {["about", "skills", "portfolio", "contact"].map((item) => (
            <motion.li key={item} whileHover={{ scale: 1.05 }}>
              <a
                href={`#${item}`}
                className="relative group transition text-gray-700 hover:text-[#6C63FF]"
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-[#6C63FF] group-hover:w-full transition-all duration-300"></span>
              </a>
            </motion.li>
          ))}
        </ul>

        {/* === Hire Me Button (Desktop) === */}
        <motion.a
          href="#contact"
          whileHover={{
            scale: 1.05,
            backgroundColor: "#4C5BFE",
            boxShadow: "0 5px 15px rgba(108,99,255,0.4)",
          }}
          whileTap={{ scale: 0.95 }}
          className="bg-[#6C63FF] text-white px-4 py-2 rounded hidden md:inline font-medium transition"
        >
          Hire Me
        </motion.a>

        {/* === Hamburger Icon (Mobile) === */}
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileTap={{ scale: 0.9, rotate: isOpen ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="md:hidden text-[#333333] text-2xl focus:outline-none"
        >
          {isOpen ? "✕" : "☰"}
        </motion.button>
      </div>

      {/* === Mobile Menu === */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="md:hidden bg-white shadow-inner"
          >
            <ul className="flex flex-col items-center py-4 space-y-4 text-[#333333] font-medium">
              {["about", "skills", "portfolio", "contact"].map((item) => (
                <motion.li
                  key={item}
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 250 }}
                >
                  <a
                    href={`#${item}`}
                    onClick={() => setIsOpen(false)}
                    className="hover:text-[#6C63FF] transition"
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </a>
                </motion.li>
              ))}

              <motion.li
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 250 }}
              >
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="bg-[#6C63FF] text-white px-4 py-2 rounded hover:bg-[#4C5BFE] transition font-medium"
                >
                  Hire Me
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
