import React from "react";
import { motion } from "framer-motion";
import profileImg from "../assets/images/Profil.png"; // pastikan path benar

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        {/* Foto Profil dengan animasi */}
        <motion.div
          className="md:w-1/2 flex justify-center"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <motion.img
            src={profileImg}
            alt="Raka Pangestu"
            className="rounded-full w-64 h-64 object-cover shadow-xl border-4 border-purple-200 hover:scale-105 hover:shadow-2xl transition-all duration-500"
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ type: "spring", stiffness: 200 }}
          />
        </motion.div>

        {/* Deskripsi dengan animasi */}
        <motion.div
          className="md:w-1/2 text-center md:text-left"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-[#6C63FF] mb-4 font-poppins">
            About Me
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Hi! I'm <span className="font-semibold text-purple-600">Raka</span>,
            a passionate designer and frontend developer based in Indonesia.
            With a background in visual design and a love for coding, I focus on
            creating modern websites and apps that are not only visually
            appealing but also easy to use. I enjoy bringing ideas to life
            through design, interactivity, and clean code.
          </p>

          {/* Skill Tags */}
          <motion.div
            className="flex flex-wrap gap-3 justify-center md:justify-start mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}
          >
            {[
              "UI/UX Design",
              "Web Development",
              "Branding",
              "Motion Graphics",
            ].map((skill, index) => (
              <motion.span
                key={index}
                whileHover={{ scale: 1.1 }}
                className="bg-[#EAE6FF] text-[#6C63FF] px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:bg-[#dcd6ff] transition-colors"
              >
                ✅ {skill}
              </motion.span>
            ))}
          </motion.div>

          {/* Tombol Connect */}
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="inline-flex items-center gap-2 bg-[#6C63FF] text-white px-5 py-2 rounded-md hover:bg-[#4C5BFE] transition-colors font-medium shadow-md hover:shadow-lg"
          >
            ✈️ Let’s Connect
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
