import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-8 border-t border-white/5 bg-background relative z-10">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-400">
          © {new Date().getFullYear()} Bhumika P. All rights reserved.
        </p>
        
        <a 
          href="#home"
          className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-slate-300 hover:text-white hover:bg-primary transition-all"
          aria-label="Back to top"
        >
          <ArrowUp size={18} />
        </a>
      </div>
    </footer>
  );
}
