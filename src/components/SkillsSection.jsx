import React from "react";
import { motion } from "framer-motion";

const skills = [
  {
    title: "UI/UX Design",
    tools: "Figma, Adobe XD, Sketch",
    icon: "🎨",
    bg: "bg-[#F3E8FF]",
  },
  {
    title: "Frontend Dev",
    tools: "React, Vue, Tailwind",
    icon: "👨🏻‍💻",
    bg: "bg-[#E0F2FE]",
  },
  {
    title: "Branding",
    tools: "Logo, Identity, Print",
    icon: "🏷️",
    bg: "bg-[#FEF9C3]",
  },
  {
    title: "Motion Graphic",
    tools: "After Effects, Lottie",
    icon: "🎬",
    bg: "bg-[#DBEAFE]",
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Title */}
        <motion.h2
          className="text-3xl font-bold text-[#1F2937] mb-8 flex items-center gap-2 justify-center"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          My Skills
        </motion.h2>

        {/* Skill Cards */}
        <div className="flex flex-col md:flex-row flex-wrap justify-center gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className={`p-6 rounded-2xl shadow-md text-center w-full md:w-1/5 min-w-[230px] ${skill.bg} cursor-pointer`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.15,
                duration: 0.6,
                ease: "easeOut",
              }}
              whileHover={{
                scale: 1.08,
                rotate: [0, -2, 2, 0],
                boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
              }}
              whileTap={{ scale: 0.95 }}
              viewport={{ once: true }}
            >
              <motion.span
                className="text-5xl mb-3 inline-block"
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{
                  repeat: Infinity,
                  repeatDelay: 4,
                  duration: 2,
                  ease: "easeInOut",
                }}
              >
                {skill.icon}
              </motion.span>
              <h3 className="text-xl font-semibold text-[#1F2937] mt-4">
                {skill.title}
              </h3>
              <p className="text-[#6B7280] mt-2">{skill.tools}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
