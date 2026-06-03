"use client";

import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const skills = [
  { name: "HTML5", color: "#E34F26" },
  { name: "CSS3", color: "#1572B6" },
  { name: "JavaScript", color: "#F7DF1E" },
  { name: "Tailwind", color: "#06B6D4" },
  { name: "React", color: "#61DAFB" },
  { name: "Next.js", color: "#FFFFFF" },
];

export default function Skills() {
  return (
    <section id="habilidades" className="py-24 px-4 bg-card/30">
      <div className="container mx-auto max-w-4xl">
        <ScrollReveal>
          <h2 className="section-title text-2xl md:text-4xl font-bold text-gradient bg-clip-text text-transparent text-center mb-14">
            Habilidades
          </h2>
        </ScrollReveal>
        <div className="flex flex-wrap justify-center gap-6">
          {skills.map((skill, i) => (
            <ScrollReveal key={skill.name} delay={i * 0.08}>
              <motion.div
                whileHover={{ scale: 1.1, y: -4 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="w-24 h-24 bg-card rounded-xl glow-border hover-glow flex flex-col items-center justify-center gap-2 cursor-default"
                title={skill.name}
              >
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: skill.color }}
                />
                <span className="font-display text-xs font-bold text-foreground">
                  {skill.name}
                </span>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
