import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, BookOpen } from 'lucide-react';
import resumeData from '../data/resume.json';

export const Education: React.FC = () => {
  const { education } = resumeData;

  return (
    <section id="education" className="relative w-full px-6 py-24 mx-auto max-w-7xl text-slate-50">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center justify-center mb-16 space-y-4 text-center"
      >
        <div className="inline-flex items-center px-3 py-1 space-x-2 text-sm font-medium rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-slate-300">
          <GraduationCap className="w-4 h-4 text-purple-400" />
          <span>Academic Background</span>
        </div>
        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400">
          Education
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {education.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all duration-300 group overflow-hidden"
          >
            <div className="flex items-center justify-center w-12 h-12 mb-6 rounded-2xl bg-gradient-to-br from-white/20 to-white/5 border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.1)] overflow-hidden">
              {edu.logoUrl ? (
                <img src={edu.logoUrl} alt={edu.institution} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <BookOpen className="w-6 h-6 text-white" />
              )}
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-2 leading-tight">
              {edu.degree}
            </h3>
            
            <h4 className="text-lg font-medium text-slate-300 mb-4">
              {edu.institution}
            </h4>
            
            <div className="inline-block px-3 py-1 text-sm font-medium text-slate-400 bg-white/5 rounded-full border border-white/10">
              {edu.dates}
            </div>
            
            {/* Spotlight Hover Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
