import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Download, ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import resumeData from '../data/resume.json';

export const Hero: React.FC = () => {
  const { name, title, summary, links, email, avatarUrl } = resumeData.basics;

  const handleScrollToExperience = () => {
    document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownloadResume = () => {
    // In a real scenario, this would trigger a PDF download.
    // For now, we'll just alert or open a new tab.
    alert('Resume download functionality would go here.');
  };

  return (
    <section id="home" className="relative flex flex-col items-center justify-center min-h-screen px-6 py-24 overflow-hidden text-center text-slate-50">
      <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,_rgba(255,255,255,0.05)_0%,_transparent_60%)]"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="z-10 flex flex-col items-center max-w-4xl space-y-8"
      >
        <div className="inline-flex items-center px-3 py-1 space-x-2 text-sm font-medium rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-slate-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Available for opportunities</span>
        </div>

        {avatarUrl && (
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.1)] mb-4"
          >
            <img src={avatarUrl} alt={name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </motion.div>
        )}

        <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-slate-500 pb-2">
          {name}
        </h1>

        <h2 className="text-xl font-medium tracking-wide sm:text-2xl text-slate-400 max-w-2xl">
          {title}
        </h2>

        <p className="max-w-3xl text-base leading-relaxed sm:text-lg text-slate-400/80">
          {summary.split('. ')[0]}. {summary.split('. ')[1]}. {summary.split('. ')[2]}.
        </p>

        <div className="flex flex-col items-center justify-center w-full gap-4 pt-8 sm:flex-row">
          <button
            onClick={handleScrollToExperience}
            className="flex items-center justify-center w-full px-8 py-4 text-sm font-semibold text-slate-950 transition-all rounded-full sm:w-auto bg-white hover:bg-slate-200 hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
          >
            View Experience
            <ArrowDown className="w-4 h-4 ml-2" />
          </button>
          
          <button
            onClick={handleDownloadResume}
            className="flex items-center justify-center w-full px-8 py-4 text-sm font-semibold transition-all rounded-full sm:w-auto text-white bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 hover:scale-105 active:scale-95"
          >
            <Download className="w-4 h-4 mr-2" />
            Download Resume
          </button>
        </div>

        <div className="flex items-center justify-center gap-6 pt-12">
          {links.map((link, index) => (
            <a
              key={index}
              href={`https://${link.url}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 transition-colors rounded-full text-slate-400 bg-white/5 hover:text-white hover:bg-white/10 border border-white/5"
            >
              {link.network === 'LinkedIn' ? <Linkedin className="w-5 h-5" /> : <Github className="w-5 h-5" />}
            </a>
          ))}
          <a
            href={`mailto:${email}`}
            className="p-3 transition-colors rounded-full text-slate-400 bg-white/5 hover:text-white hover:bg-white/10 border border-white/5"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </motion.div>
    </section>
  );
};
