import React from "react";
import { motion } from "framer-motion";
import profileImg from "../assets/images/Profil.png"; // ganti dengan path gambar kamu

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="pt-28 pb-20 bg-gradient-to-r from-[#EAE6FF] to-[#D6E4FF] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10">
        {/* === Text Section === */}
        <motion.div
          className="text-center md:text-left md:w-1/2"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h2
            className="text-4xl font-bold text-[#1F2937] mb-3 font-poppins"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Hello, I'm Rakadia Pangestu
          </motion.h2>

          <motion.p
            className="text-2xl text-[#6C63FF] font-semibold mb-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Creative Designer & Frontend Developer
          </motion.p>

          <motion.p
            className="text-gray-700 mb-6 leading-relaxed"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            I design and develop experiences that make people's lives simpler
            through Web and Mobile apps. I work with Figma, HTML5, CSS3,
            JavaScript, and Flutter.
          </motion.p>

          <motion.div
            className="flex justify-center md:justify-start gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            {/* Tombol 1 */}
            <motion.a
              href="#portfolio"
              whileHover={{
                scale: 1.08,
                backgroundColor: "#4C5BFE",
                boxShadow: "0 8px 20px rgba(108, 99, 255, 0.4)",
              }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#6C63FF] text-white px-5 py-2 rounded transition font-medium shadow-md"
            >
              See My Work
            </motion.a>

            {/* Tombol 2 */}
            <motion.a
              href="#contact"
              whileHover={{
                scale: 1.08,
                backgroundColor: "#F3F4F6",
                color: "#4C5BFE",
                borderColor: "#4C5BFE",
                boxShadow: "0 8px 20px rgba(76, 91, 254, 0.2)",
              }}
              whileTap={{ scale: 0.95 }}
              className="border border-[#6C63FF] text-[#6C63FF] px-5 py-2 rounded transition font-medium"
            >
              Contact Me
            </motion.a>
          </motion.div>
        </motion.div>

        {/* === Image Section === */}
        <motion.div
          className="mt-10 md:mt-0 md:w-1/2 flex justify-center"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <motion.img
            src={profileImg}
            alt="Rakadia Pangestu"
            className="rounded-full w-64 h-64 object-cover shadow-lg border-4 border-white"
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 8px 20px rgba(108, 99, 255, 0.4)",
            }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
