import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, ChevronDown, ChevronUp } from 'lucide-react';
import resumeData from '../data/resume.json';

export const Experience: React.FC = () => {
  const { experience } = resumeData;
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section id="experience" className="relative w-full px-6 py-24 mx-auto max-w-7xl text-slate-50">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center justify-center mb-16 space-y-4 text-center"
      >
        <div className="inline-flex items-center px-3 py-1 space-x-2 text-sm font-medium rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-slate-300">
          <Briefcase className="w-4 h-4 text-emerald-400" />
          <span>Professional Journey</span>
        </div>
        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400">
          Experience
        </h2>
      </motion.div>

      <div className="relative max-w-4xl mx-auto">
        {/* Vertical Timeline Line */}
        <div className="absolute left-8 top-0 bottom-0 w-px bg-white/10 hidden md:block"></div>

        <div className="space-y-8">
          {experience.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative flex flex-col md:flex-row gap-6 md:gap-12 group"
            >
              {/* Timeline Dot */}
              <div className="absolute left-8 top-8 w-3 h-3 -translate-x-1.5 rounded-full bg-slate-950 border-2 border-slate-400 group-hover:border-white group-hover:bg-white transition-colors hidden md:block z-10 shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>

              {/* Date Column */}
              <div className="md:w-1/4 flex-shrink-0 pt-6 md:text-right md:pr-12">
                <span className="text-sm font-medium text-slate-400/80 tracking-wider uppercase">
                  {exp.dates}
                </span>
              </div>

              {/* Content Card */}
              <div className="md:w-3/4">
                <div 
                  className="relative p-6 transition-all duration-300 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 hover:border-white/20 cursor-pointer overflow-hidden group/card"
                  onClick={() => toggleExpand(index)}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity"></div>
                  
                  <div className="relative z-10 flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>
                      <h4 className="text-lg font-medium text-slate-300">{exp.company}</h4>
                    </div>
                    <button className="p-2 rounded-full bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-colors">
                      {expandedIndex === index ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </button>
                  </div>

                  <AnimatePresence>
                    {expandedIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="pt-6 mt-6 border-t border-white/10">
                          <ul className="space-y-4">
                            {exp.bullets.map((bullet, i) => (
                              <li key={i} className="flex items-start text-slate-300/90 leading-relaxed">
                                <span className="mr-3 mt-2 w-1.5 h-1.5 rounded-full bg-slate-500 flex-shrink-0"></span>
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
