import React from 'react';
import { motion } from 'motion/react';
import { Wrench, CheckCircle2 } from 'lucide-react';
import resumeData from '../data/resume.json';

export const Skills: React.FC = () => {
  const { skills, certifications } = resumeData;

  return (
    <section id="skills" className="relative w-full px-6 py-24 mx-auto max-w-7xl text-slate-50">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center justify-center mb-16 space-y-4 text-center"
      >
        <div className="inline-flex items-center px-3 py-1 space-x-2 text-sm font-medium rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-slate-300">
          <Wrench className="w-4 h-4 text-cyan-400" />
          <span>Toolkit & Expertise</span>
        </div>
        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400">
          Skills & Certifications
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Skills Column */}
        <div className="space-y-12">
          {skills.map((skillGroup, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h3 className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-4">
                {skillGroup.group}
              </h3>
              <div className="flex flex-wrap gap-3">
                {skillGroup.items.map((skill, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 text-sm font-medium text-slate-300 bg-white/5 rounded-full border border-white/10 hover:bg-white/10 hover:border-white/20 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications Column */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-4">
            Certifications
          </h3>
          <ul className="space-y-4">
            {certifications.map((cert, index) => (
              <li key={index} className="flex items-start text-slate-300/90 leading-relaxed p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 mr-4 flex-shrink-0 mt-0.5" />
                <span className="font-medium">{cert}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};
