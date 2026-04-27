"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Eye, Download, X } from "lucide-react";
import Image from "next/image";

// Placeholder data - replace with actual certificates later
const certificates = [
  {
    id: 1,
    title: "Web Development Bootcamp",
    issuer: "Coursera",
    date: "August 2023",
    image: "/profile.jpeg", // Using profile.jpeg as placeholder for now
  },
  {
    id: 2,
    title: "Java Programming Fundamentals",
    issuer: "Udemy",
    date: "December 2023",
    image: "/profile.jpeg", 
  },
  {
    id: 3,
    title: "Introduction to Database Systems",
    issuer: "NPTEL",
    date: "March 2024",
    image: "/profile.jpeg",
  },
];

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<any | null>(null);

  // Close modal when pressing escape key
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") setSelectedCert(null);
  };

  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">My <span className="text-primary">Certifications</span></h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6"></div>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Showcasing my continuous learning and professional development through various certifications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative bg-secondary/20 border border-white/10 rounded-3xl overflow-hidden cursor-pointer"
              onClick={() => setSelectedCert(cert)}
            >
              {/* Image Container */}
              <div className="relative h-60 w-full overflow-hidden bg-slate-800">
                <Image 
                  src={cert.image} 
                  alt={cert.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500 opacity-60 group-hover:opacity-100"
                />
                
                {/* Overlay actions */}
                <div className="absolute inset-0 bg-background/50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center text-white mb-2 shadow-lg scale-50 group-hover:scale-100 transition-transform duration-300 delay-100">
                    <Eye size={28} />
                  </div>
                  <span className="text-white font-medium">Click to view</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start gap-3 mb-2">
                  <Award className="text-accent shrink-0 mt-1" size={20} />
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">{cert.title}</h3>
                    <p className="text-primary text-sm font-medium">{cert.issuer}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-400">{cert.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal for Viewing Certificate */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 bg-background/90 backdrop-blur-xl"
            onClick={() => setSelectedCert(null)}
            onKeyDown={handleKeyDown}
            tabIndex={-1}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-full max-h-full bg-secondary border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()} // Prevent clicking inside modal from closing it
            >
              {/* Modal Header */}
              <div className="flex justify-between items-center p-6 border-b border-white/5">
                <div>
                  <h3 className="text-2xl font-bold text-white">{selectedCert.title}</h3>
                  <p className="text-primary">{selectedCert.issuer} • {selectedCert.date}</p>
                </div>
                <button 
                  onClick={() => setSelectedCert(null)}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Modal Body - Image */}
              <div className="relative flex-1 min-h-[40vh] md:min-h-[60vh] bg-black/50 p-6 flex items-center justify-center overflow-auto">
                <div className="relative w-full max-w-4xl h-[400px] md:h-[600px]">
                  <Image 
                    src={selectedCert.image} 
                    alt={selectedCert.title}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-white/5 flex justify-end">
                <a 
                  href={selectedCert.image}
                  download
                  className="px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium flex items-center gap-2 hover:bg-primary/90 transition-all"
                >
                  <Download size={18} />
                  Download Certificate
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
