"use client";

import { motion } from "framer-motion";
import { Download, FileText, Maximize2 } from "lucide-react";
import { useState } from "react";

export default function ResumePreview() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const resumeUrl = "/BHUMIKA P - Resume.pdf";

  return (
    <section id="resume" className="py-24 relative overflow-hidden bg-slate-900/30">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">My <span className="text-primary">Resume</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6"></div>
          <p className="text-slate-400 max-w-2xl mx-auto">
            View or download my resume to see a detailed overview of my education, skills, and objective.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <div className="bg-secondary/40 border border-white/10 rounded-3xl p-4 md:p-8 backdrop-blur-sm shadow-2xl">
            {/* Controls */}
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center text-primary">
                  <FileText size={20} />
                </div>
                <h3 className="text-xl font-bold text-white">BHUMIKA P - Resume</h3>
              </div>
              
              <div className="flex gap-3 w-full sm:w-auto">
                <button 
                  onClick={() => setIsFullscreen(true)}
                  className="flex-1 sm:flex-none px-4 py-2.5 bg-background border border-white/10 text-white rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-white/5 transition-colors"
                >
                  <Maximize2 size={18} />
                  <span className="hidden sm:inline">Fullscreen</span>
                </button>
                <a 
                  href={resumeUrl}
                  download
                  className="flex-1 sm:flex-none px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
                >
                  <Download size={18} />
                  Download <span className="hidden sm:inline">PDF</span>
                </a>
              </div>
            </div>

            {/* PDF Viewer */}
            <div className="relative w-full h-[500px] md:h-[700px] rounded-xl overflow-hidden border border-white/5 bg-slate-800">
              <iframe 
                src={`${resumeUrl}#toolbar=0&view=FitH`}
                className="w-full h-full"
                title="Resume Preview"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Fullscreen Modal */}
      {isFullscreen && (
        <div className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-xl flex flex-col">
          <div className="flex justify-between items-center p-4 border-b border-white/10 bg-background">
            <h3 className="text-lg font-bold text-white ml-4">BHUMIKA P - Resume</h3>
            <button 
              onClick={() => setIsFullscreen(false)}
              className="px-4 py-2 bg-secondary text-white rounded-lg hover:bg-secondary/80 transition-colors"
            >
              Close
            </button>
          </div>
          <div className="flex-1 w-full p-4 md:p-8">
            <iframe 
              src={resumeUrl}
              className="w-full h-full rounded-xl border border-white/10 shadow-2xl bg-white"
              title="Resume Fullscreen"
            />
          </div>
        </div>
      )}
    </section>
  );
}
