"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

const education = [
  {
    title: "BCA (Bachelor of Computer Applications)",
    institution: "Government First Grade College",
    duration: "Final Year",
    description: "Currently pursuing my degree, focusing on computer programming, logical thinking, and software development.",
  },
  {
    title: "12th Grade (PUC)",
    institution: "Preksha PU College",
    duration: "Completed",
    description: "Completed higher secondary education with a strong foundation in core subjects.",
  },
  {
    title: "10th Grade",
    institution: "Neelakanta Memorial Girls High School",
    duration: "Completed",
    description: "Completed secondary education.",
  },
];

const experience = [
  {
    title: "Fresher / Entry Level",
    company: "Seeking Opportunities",
    duration: "Present",
    description: "Actively looking for job opportunities in banking and corporate sectors. Eager to apply my technical and problem-solving skills in a professional environment.",
  },
];

const TimelineItem = ({ data, icon: Icon, index }: { data: any; icon: any; index: number }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1, duration: 0.5 }}
    className="relative pl-8 md:pl-0"
  >
    <div className="md:flex items-center justify-between md:mb-4 group">
      <div className="hidden md:flex flex-1 justify-end pr-12 text-right">
        {index % 2 === 0 ? (
          <div>
            <h4 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{data.title}</h4>
            <p className="text-primary font-medium">{data.institution || data.company}</p>
            <p className="text-sm text-slate-400 mt-2">{data.description}</p>
          </div>
        ) : (
          <div className="text-slate-400 font-medium">
            {data.duration}
          </div>
        )}
      </div>

      <div className="absolute left-0 md:static w-12 h-12 bg-secondary border-4 border-background rounded-full flex items-center justify-center text-slate-300 z-10 group-hover:bg-primary group-hover:text-background group-hover:scale-110 transition-all shadow-xl">
        <Icon size={18} />
      </div>

      <div className="md:flex flex-1 pl-12 text-left">
        {index % 2 === 0 ? (
          <div className="hidden md:block text-slate-400 font-medium">
            {data.duration}
          </div>
        ) : (
          <div className="hidden md:block">
            <h4 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{data.title}</h4>
            <p className="text-primary font-medium">{data.institution || data.company}</p>
            <p className="text-sm text-slate-400 mt-2">{data.description}</p>
          </div>
        )}

        {/* Mobile View Content */}
        <div className="md:hidden pb-10">
          <span className="inline-block px-3 py-1 bg-primary/20 text-primary text-xs font-bold rounded-full mb-3">
            {data.duration}
          </span>
          <h4 className="text-xl font-bold text-white">{data.title}</h4>
          <p className="text-primary font-medium mb-3">{data.institution || data.company}</p>
          <p className="text-sm text-slate-400 leading-relaxed">{data.description}</p>
        </div>
      </div>
    </div>
  </motion.div>
);

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[128px] opacity-50 -translate-y-1/2 -translate-x-1/2" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Journey & <span className="text-primary">Experience</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Experience Timeline */}
          <div className="mb-20">
            <div className="flex items-center gap-4 mb-12 justify-center md:justify-start">
              <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center text-accent">
                <Briefcase size={24} />
              </div>
              <h3 className="text-3xl font-bold">Experience</h3>
            </div>
            
            <div className="relative border-l-2 border-white/10 md:border-none">
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2"></div>
              {experience.map((item, idx) => (
                <TimelineItem key={idx} data={item} icon={Briefcase} index={idx} />
              ))}
            </div>
          </div>

          {/* Education Timeline */}
          <div>
            <div className="flex items-center gap-4 mb-12 justify-center md:justify-start">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary">
                <GraduationCap size={24} />
              </div>
              <h3 className="text-3xl font-bold">Education</h3>
            </div>
            
            <div className="relative border-l-2 border-white/10 md:border-none">
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2"></div>
              {education.map((item, idx) => (
                <TimelineItem key={idx} data={item} icon={GraduationCap} index={idx} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
