"use client";

import { motion } from "framer-motion";

const softSkills = [
  { name: "Quick & Adaptive Learner", level: 95 },
  { name: "Problem Solving & Logical Thinking", level: 90 },
  { name: "Strong Computer Knowledge", level: 85 },
  { name: "Independent Work Ability", level: 90 },
  { name: "Communication Skills", level: 80 },
];

const languages = [
  { name: "English", level: 85 },
  { name: "Kannada", level: 100 },
  { name: "Hindi (Understandable)", level: 60 },
];

const SkillBar = ({ name, level, index }: { name: string; level: number; index: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1, duration: 0.5 }}
    className="mb-6"
  >
    <div className="flex justify-between mb-2">
      <span className="text-sm font-medium text-slate-200">{name}</span>
      <span className="text-sm font-medium text-primary">{level}%</span>
    </div>
    <div className="w-full bg-secondary/50 rounded-full h-2.5 overflow-hidden border border-white/5">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 + index * 0.1, ease: "easeOut" }}
        className="bg-gradient-to-r from-primary to-accent h-2.5 rounded-full"
      ></motion.div>
    </div>
  </motion.div>
);

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-slate-900/50 border-y border-white/5">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">My <span className="text-primary">Skills</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6"></div>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A blend of strong technical foundations, problem-solving abilities, and soft skills that allow me to thrive in any environment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-5xl mx-auto">
          {/* Soft & Technical Skills */}
          <div className="bg-background/40 backdrop-blur-sm p-8 rounded-3xl border border-white/10 shadow-2xl">
            <h3 className="text-2xl font-semibold mb-8 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-primary/20 text-primary flex items-center justify-center text-sm">💡</span>
              Core Strengths
            </h3>
            <div>
              {softSkills.map((skill, idx) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} index={idx} />
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="bg-background/40 backdrop-blur-sm p-8 rounded-3xl border border-white/10 shadow-2xl">
            <h3 className="text-2xl font-semibold mb-8 flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-accent/20 text-accent flex items-center justify-center text-sm">🌍</span>
              Languages
            </h3>
            <div>
              {languages.map((lang, idx) => (
                <SkillBar key={lang.name} name={lang.name} level={lang.level} index={idx} />
              ))}
            </div>
            
            <div className="mt-12 p-6 rounded-2xl bg-secondary/30 border border-white/5 border-l-4 border-l-primary">
              <p className="text-sm text-slate-300 italic">
                "I believe that strong communication and continuous learning are just as important as technical excellence."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
