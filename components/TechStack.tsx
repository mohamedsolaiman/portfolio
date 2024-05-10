"use client";

import { motion } from "framer-motion";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiPython,
  SiMongodb,
  SiPostgresql,
  SiDocker,
  SiAmazonwebservices,
  SiGit,
  SiTailwindcss,
  SiFigma,
} from "react-icons/si";

const technologies = [
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "AWS", icon: SiAmazonwebservices, color: "#FF9900" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Figma", icon: SiFigma, color: "#F24E1E" },
];

const TechStack = () => {
  return (
    <section id="techstack" className="py-20">
      <h1 className="heading">
        My <span className="text-purple">tech stack</span>
      </h1>

      <div className="mt-16 w-full overflow-hidden relative">
        {/* Gradient masks on left and right */}
        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-black-100 to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-black-100 to-transparent pointer-events-none" />

        {/* First row - scrolling left */}
        <div className="flex mb-6">
          <motion.div
            className="flex gap-8"
            animate={{
              x: [0, -1200],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 25,
                ease: "linear",
              },
            }}
          >
            {[...technologies, ...technologies].map((tech, index) => (
              <div
                key={`row1-${index}`}
                className="flex items-center gap-3 px-6 py-4 rounded-2xl border border-white/[0.1] min-w-fit"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
                }}
              >
                <tech.icon
                  className="w-8 h-8 flex-shrink-0"
                  style={{ color: tech.color }}
                />
                <span className="text-white-100 text-sm font-medium whitespace-nowrap">
                  {tech.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Second row - scrolling right (reversed) */}
        <div className="flex">
          <motion.div
            className="flex gap-8"
            animate={{
              x: [-1200, 0],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 25,
                ease: "linear",
              },
            }}
          >
            {[...technologies.slice().reverse(), ...technologies.slice().reverse()].map(
              (tech, index) => (
                <div
                  key={`row2-${index}`}
                  className="flex items-center gap-3 px-6 py-4 rounded-2xl border border-white/[0.1] min-w-fit"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
                  }}
                >
                  <tech.icon
                    className="w-8 h-8 flex-shrink-0"
                    style={{ color: tech.color }}
                  />
                  <span className="text-white-100 text-sm font-medium whitespace-nowrap">
                    {tech.name}
                  </span>
                </div>
              )
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
