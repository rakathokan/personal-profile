import React from "react";
import { motion } from "framer-motion";

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="pt-28 pb-20 bg-gradient-to-r from-[#EAE6FF] to-[#D6E4FF] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* === Kiri: Info Kontak === */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-[#1F2937] mb-4">Contact Me</h2>
          <p className="text-gray-700 mb-6">
            Interested in working together? Let's connect and create something
            amazing!
          </p>

          <motion.div
            className="space-y-4 text-[#6C63FF] font-medium"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 hover:translate-x-2 transition-transform duration-300">
              <span>📧</span>
              <a
                href="mailto:rakadiapangestu05009@gmail.com"
                className="hover:text-[#4C5BFE] transition-colors"
              >
                rakadiapangestu0509@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-3 hover:translate-x-2 transition-transform duration-300">
              <span>📞</span>
              <a
                href="tel:+6287884800698"
                className="hover:text-[#4C5BFE] transition-colors"
              >
                +6287884800698
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* === Kanan: Form Kontak === */}
        <motion.form
          className="bg-white p-6 rounded-lg shadow-md space-y-4"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#6C63FF] transition"
            />
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="you@email.com"
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#6C63FF] transition"
            />
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Message
            </label>
            <textarea
              rows="4"
              placeholder="Type your message..."
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#6C63FF] transition"
            ></textarea>
          </motion.div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 250 }}
            className="bg-[#6C63FF] text-white px-6 py-2 rounded hover:bg-[#4C5BFE] transition font-medium shadow-md hover:shadow-lg flex items-center gap-2 justify-center"
          >
            ✉️ Send Message
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;
