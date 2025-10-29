import React from "react";
import { motion } from "framer-motion";

import dashboardImg from "../assets/images/WebApp.png";
import mobileImg from "../assets/images/MobileApp.jpg";
import motionImg from "../assets/images/MotionGraphic.jpg";

const projects = [
  {
    category: "UI Design",
    title: "Dashboard Web App",
    tags: "UI/UX, Frontend",
    imgSrc: dashboardImg,
  },
  {
    category: "Mobile App",
    title: "Mobile App Landing",
    tags: "Design, Branding",
    imgSrc: mobileImg,
  },
  {
    category: "Motion",
    title: "Motion Graphic",
    tags: "Animation, Branding",
    imgSrc: motionImg,
  },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="py-20 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* === Title === */}
        <motion.h2
          className="text-3xl font-bold text-[#1F2937] mb-10 flex items-center justify-center gap-2 text-center"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          Portfolio
        </motion.h2>

        {/* === Project Cards === */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300 cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.2,
                duration: 0.6,
                ease: "easeOut",
              }}
              whileHover={{ scale: 1.05 }}
              viewport={{ once: true }}
            >
              {/* Gambar Project */}
              <motion.div
                className="relative w-full h-56 overflow-hidden"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5 }}
              >
                <motion.img
                  src={project.imgSrc}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                {/* Overlay hover */}
                <motion.div
                  className="absolute inset-0 bg-[#6C63FF]/60 opacity-0 flex items-center justify-center text-white text-lg font-semibold"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  View Project 🔍
                </motion.div>
              </motion.div>

              {/* Konten Project */}
              <div className="p-6 text-center md:text-left">
                <span className="inline-block bg-gray-100 text-sm text-[#1F2937] font-medium px-3 py-1 rounded-full mb-2">
                  {project.category}
                </span>
                <h3 className="text-xl font-semibold text-[#1F2937]">
                  {project.title}
                </h3>
                <p className="text-[#6B7280] mt-1">{project.tags}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* === Dribbble Button === */}
        <motion.div
          className="flex justify-center mt-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <motion.a
            href="https://dribbble.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{
              scale: 1.1,
              backgroundColor: "#4C5BFE",
              boxShadow: "0 10px 25px rgba(108,99,255,0.4)",
            }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#6C63FF] text-white px-6 py-2 rounded font-medium shadow-md hover:shadow-lg transition flex items-center gap-2"
          >
            👁️‍🗨️ More on Dribbble
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;
