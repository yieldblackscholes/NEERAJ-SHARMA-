import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code2, ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react';
import resumeData from '../data/resume.json';

const ProjectImageCarousel: React.FC<{ images: string[], title: string }> = ({ images, title }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imgSrcs, setImgSrcs] = useState<string[]>(images);

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleImageError = (index: number) => {
    // Fallback to Unsplash if local image is missing
    const fallbacks: Record<string, string> = {
      'Perpetuity AI': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
      'FenFy Media': 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?q=80&w=800&auto=format&fit=crop'
    };
    
    setImgSrcs(prev => {
      const newSrcs = [...prev];
      newSrcs[index] = fallbacks[title] || `https://picsum.photos/seed/${title.replace(/\s+/g, '')}${index}/800/600`;
      return newSrcs;
    });
  };

  if (!images || images.length === 0) {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 opacity-50 group-hover:opacity-100 transition-opacity flex items-center justify-center">
        <Code2 className="w-16 h-16 text-white/50 group-hover:text-white/80 transition-colors z-10" />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full group/carousel">
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={imgSrcs[currentIndex]}
          alt={`${title} screenshot ${currentIndex + 1}`}
          onError={() => handleImageError(currentIndex)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 w-full h-full object-cover object-top"
          referrerPolicy="no-referrer"
        />
      </AnimatePresence>
      
      {/* Overlay gradient for better text readability if needed, or just to blend */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60"></div>

      {images.length > 1 && (
        <>
          <button
            onClick={prevImage}
            className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/50 text-white opacity-0 group-hover/carousel:opacity-100 transition-opacity hover:bg-black/80 backdrop-blur-sm border border-white/10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/50 text-white opacity-0 group-hover/carousel:opacity-100 transition-opacity hover:bg-black/80 backdrop-blur-sm border border-white/10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, idx) => (
              <div
                key={idx}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  idx === currentIndex ? 'bg-white' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export const Projects: React.FC = () => {
  const { projects } = resumeData;

  return (
    <section id="projects" className="relative w-full px-6 py-24 mx-auto max-w-7xl text-slate-50">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center justify-center mb-16 space-y-4 text-center"
      >
        <div className="inline-flex items-center px-3 py-1 space-x-2 text-sm font-medium rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-slate-300">
          <Code2 className="w-4 h-4 text-blue-400" />
          <span>Featured Work</span>
        </div>
        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400">
          Projects
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-8 max-w-5xl mx-auto">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative flex flex-col md:flex-row gap-8 p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all duration-300 group overflow-hidden"
          >
            {/* Project Image Carousel */}
            <div className="md:w-1/3 flex-shrink-0 relative overflow-hidden rounded-2xl bg-slate-900 border border-white/10 aspect-video md:aspect-square flex items-center justify-center group-hover:border-white/20 transition-colors">
              <ProjectImageCarousel images={project.images || []} title={project.title} />
            </div>
            
            <div className="md:w-2/3 flex flex-col justify-center">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-3xl font-bold text-white leading-tight">
                  {project.title}
                </h3>
                <div className="flex items-center gap-4">
                  {project.links?.map((link, i) => (
                    <a
                      key={i}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-colors border border-white/10"
                    >
                      {link.type === 'github' ? <Github className="w-5 h-5" /> : <ExternalLink className="w-5 h-5" />}
                    </a>
                  ))}
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.stack.map((tech, i) => (
                  <span key={i} className="px-3 py-1 text-xs font-medium text-slate-300 bg-white/10 rounded-full border border-white/5">
                    {tech}
                  </span>
                ))}
              </div>
              
              <ul className="space-y-3">
                {project.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start text-slate-300/90 leading-relaxed">
                    <span className="mr-3 mt-2 w-1.5 h-1.5 rounded-full bg-slate-500 flex-shrink-0"></span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Spotlight Hover Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
