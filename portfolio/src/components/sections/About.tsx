"use client";

import { motion } from "framer-motion";
import { BookOpen, Map, Music, Gamepad2, Brain, PenTool, Coffee } from "lucide-react";

const hobbies = [
  { name: "Reading", icon: <BookOpen size={20} /> },
  { name: "Travelling", icon: <Map size={20} /> },
  { name: "Drawing", icon: <PenTool size={20} /> },
  { name: "Music", icon: <Music size={20} /> },
  { name: "Gaming", icon: <Gamepad2 size={20} /> },
  { name: "Problem Solving", icon: <Brain size={20} /> },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">About <span className="text-primary">Me</span></h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Career Objective */}
            <div className="bg-secondary/30 border border-white/5 p-8 rounded-3xl backdrop-blur-sm">
              <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center text-primary mb-6">
                <Coffee size={24} />
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-white">Career Objective</h3>
              <p className="text-slate-400 leading-relaxed">
                To pursue a career in banking or IT where I can apply my knowledge, enhance my skills, 
                and contribute meaningfully to the organization, while building a successful and 
                independent career as a woman.
              </p>
            </div>

            {/* Background & Hobbies */}
            <div className="flex flex-col gap-8">
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-white">My Interests</h3>
                <p className="text-slate-400 leading-relaxed mb-6">
                  Beyond coding and academics, I am always exploring new technologies and keeping myself engaged 
                  with various hobbies that enhance my creativity and logical thinking.
                </p>
                <div className="flex flex-wrap gap-3">
                  {hobbies.map((hobby, idx) => (
                    <motion.div
                      key={hobby.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-center gap-2 px-4 py-2 bg-background border border-white/10 rounded-full text-sm text-slate-300 hover:border-primary/50 hover:text-primary transition-colors cursor-default"
                    >
                      {hobby.icon}
                      {hobby.name}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
