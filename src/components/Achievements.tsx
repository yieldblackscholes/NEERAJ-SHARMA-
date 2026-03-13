import React from 'react';
import { motion } from 'motion/react';
import { Award, Trophy, TrendingUp } from 'lucide-react';
import resumeData from '../data/resume.json';

export const Achievements: React.FC = () => {
  const { achievements } = resumeData;

  const icons = [Trophy, TrendingUp, Award];

  return (
    <section id="achievements" className="relative w-full px-6 py-24 mx-auto max-w-7xl text-slate-50">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center justify-center mb-16 space-y-4 text-center"
      >
        <div className="inline-flex items-center px-3 py-1 space-x-2 text-sm font-medium rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-slate-300">
          <Award className="w-4 h-4 text-amber-400" />
          <span>Impact Highlights</span>
        </div>
        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400">
          Key Achievements
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {achievements.map((achievement, index) => {
          const Icon = icons[index % icons.length];
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 hover:-translate-y-2 transition-all duration-300 group overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Icon className="w-32 h-32 text-white" />
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-center w-12 h-12 mb-6 rounded-2xl bg-gradient-to-br from-white/20 to-white/5 border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4 leading-tight">
                  {achievement.title}
                </h3>
                
                <p className="text-slate-400 leading-relaxed">
                  {achievement.context}
                </p>
              </div>
              
              {/* Spotlight Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
