"use client";

import { motion } from "framer-motion";
import { ExternalLink, Link, Folder } from "lucide-react";

// Placeholder data - replace with actual projects later
const projects = [
  {
    title: "E-Commerce Web Application",
    description: "A full-stack e-commerce application built with React, Node.js, and MongoDB. Features include user authentication, product catalog, and a shopping cart system.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: "#",
    live: "#",
  },
  {
    title: "Student Management System",
    description: "A desktop application for managing student records, attendance, and grades. Developed as a final year academic project with a focus on database management.",
    tech: ["Java", "MySQL", "JavaFX"],
    github: "#",
    live: "",
  },
  {
    title: "Personal Portfolio",
    description: "A modern, responsive portfolio website built with Next.js and Tailwind CSS. Features smooth animations and a dynamic dark theme.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    github: "#",
    live: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative bg-slate-900/50 border-y border-white/5">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured <span className="text-primary">Projects</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6"></div>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A selection of projects I've worked on during my academic journey and personal time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-background/40 backdrop-blur-sm p-8 rounded-3xl border border-white/10 shadow-2xl hover:-translate-y-2 transition-transform duration-300 group relative overflow-hidden"
            >
              {/* Top Section */}
              <div className="flex justify-between items-center mb-6">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Folder size={24} />
                </div>
                <div className="flex gap-3">
                  {project.github && (
                    <a href={project.github} className="text-slate-400 hover:text-primary transition-colors">
                      <Link size={20} />
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} className="text-slate-400 hover:text-primary transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
              <p className="text-sm text-slate-400 mb-6 line-clamp-3 leading-relaxed">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((tech, idx) => (
                  <span key={idx} className="text-xs font-medium text-slate-300 px-3 py-1 bg-secondary/50 rounded-full border border-white/5">
                    {tech}
                  </span>
                ))}
              </div>
              
              {/* Hover Glow Effect */}
              <div className="absolute top-0 right-0 -mr-20 -mt-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
