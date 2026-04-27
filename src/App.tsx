/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Instagram, 
  Mail, 
  ExternalLink, 
  ArrowRight,
  Briefcase,
  GraduationCap,
  Hammer,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { AnimatedBackground } from './components/AnimatedBackground';

import resumeData from './data/resume.json';

// --- DATA MAPPING ---

const PROJECTS = resumeData.projects.map(p => ({
  title: p.title,
  description: p.bullets[0], // Using the first bullet as summary
  image: p.images?.[0] || 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
  tags: p.stack,
  dates: p.dates,
  github: p.github
}));

const TIMELINE_DATA = [
  ...resumeData.education.map(edu => ({
    year: edu.dates,
    category: 'education' as const,
    title: edu.degree,
    org: edu.institution,
    description: edu.modules ? `Studying: ${edu.modules.join(", ")}` : undefined,
    tags: edu.modules?.slice(0, 3) || []
  })),
  ...resumeData.experience.map(exp => ({
    year: exp.dates,
    category: 'work' as const,
    title: exp.role,
    org: exp.company,
    description: exp.bullets.join(" "),
    tags: []
  })),
  ...resumeData.projects.filter(p => !p.images || p.images.length === 0).map(p => ({
    year: p.dates,
    category: 'building' as const,
    title: p.title,
    org: p.org || "Personal Project",
    description: p.bullets.join(" "),
    tags: p.stack
  }))
].sort((a, b) => b.year.localeCompare(a.year));

const LOGOS = [
  "Queen Mary", "Toyota", "AmplifyME", "CivicMinds", "LPU", "FenFy", "Python", "R", "XGBoost", "Econometrics"
];

// --- COMPONENTS ---

const Typewriter: React.FC = () => {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const phrases = ["Neeraj Sharma", "building AI tools", "analyzing markets", "writing on Substack"];
  const typingSpeed = 100;

  useEffect(() => {
    const handleType = () => {
      const current = loopNum % phrases.length;
      const fullText = phrases[current];

      setText(isDeleting 
        ? fullText.substring(0, text.length - 1) 
        : fullText.substring(0, text.length + 1)
      );

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, isDeleting ? 50 : typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum]);

  return (
    <span className="text-accent min-h-[1.2em] inline-block">
      {text}
      <span className="ml-1 inline-block w-0.5 h-[0.9em] bg-accent animate-pulse" />
    </span>
  );
};

const Navigation: React.FC = () => {
  return (
    <nav className="fixed top-6 right-6 z-50 hidden sm:block">
      <div className="flex items-center gap-1 p-1.5 bg-white/70 backdrop-blur-xl border border-border rounded-full shadow-lg">
        {['About', 'Projects', 'Skills', 'Contact'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="px-5 py-2 text-sm font-medium text-muted hover:text-foreground hover:bg-black/5 rounded-full transition-all"
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  );
};

const Timeline: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'work' | 'education' | 'building'>('work');
  const filteredData = TIMELINE_DATA.filter(item => item.category === activeTab);

  const icons = {
    work: <Briefcase className="w-4 h-4" />,
    education: <GraduationCap className="w-4 h-4" />,
    building: <Hammer className="w-4 h-4" />
  };

  return (
    <div className="w-full">
      <div className="flex justify-center gap-2 mb-16">
        {(['work', 'education', 'building'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm ${
              activeTab === tab 
              ? 'bg-foreground text-white scale-105' 
              : 'bg-white border border-border text-muted hover:border-accent hover:text-accent'
            }`}
          >
            {icons[tab]}
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-0">
        {/* Timeline Center Line */}
        <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-border sm:-translate-x-1/2" />

        <div className="space-y-4 sm:-space-y-8">
          {filteredData.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative flex flex-col sm:flex-row items-start sm:items-center ${
                idx % 2 === 0 ? 'sm:justify-start' : 'sm:justify-end'
              } w-full`}
            >
              <div className={`w-full sm:w-1/2 px-8 ${idx % 2 === 0 ? 'sm:text-right' : 'sm:text-left sm:order-2'}`}>
                <div className="p-6 bg-white border border-border rounded-3xl shadow-sm hover:shadow-md hover:border-accent transition-all group">
                  <span className="text-xs font-bold text-accent uppercase tracking-widest mb-2 block">{item.year}</span>
                  <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-accent transition-colors">{item.title}</h3>
                  <p className="text-sm font-medium text-muted mb-3">{item.org}</p>
                  {item.description && <p className="text-sm text-muted leading-relaxed mb-4">{item.description}</p>}
                  <div className={`flex flex-wrap gap-1.5 ${idx % 2 === 0 ? 'sm:justify-end' : ''}`}>
                    {item.tags?.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-accent/5 text-accent text-[10px] uppercase font-black rounded-full border border-accent/10">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Marker Dot */}
              <div className="absolute left-4 sm:left-1/2 top-10 sm:top-auto w-3 h-3 bg-accent rounded-full border-4 border-white sm:-translate-x-1/2 z-10 shadow-sm" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Marquee: React.FC = () => {
  return (
    <div className="group relative w-full overflow-hidden py-10">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />
      
      <div className="flex animate-marquee whitespace-nowrap gap-16 items-center">
        {[...LOGOS, ...LOGOS].map((logo, i) => (
          <span 
            key={i} 
            className="text-4xl font-extrabold text-muted/20 hover:text-accent transition-colors cursor-default tracking-tighter"
          >
            {logo}
          </span>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative font-sans text-foreground selection:bg-black selection:text-white overflow-x-hidden">
      <AnimatedBackground />
      
      {/* Scroll Progress */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-accent origin-left z-[100]"
        style={{ scaleX }}
      />

      <Navigation />

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/5 border border-accent/20 text-accent text-sm font-semibold mb-8">
            <span className="w-2 h-2 rounded-full bg-accent pulse-dot" />
            Available for new ventures
          </div>
          
          <h1 className="text-6xl sm:text-8xl font-black tracking-tighter mb-6 leading-[0.9]">
            Hi, I'm <br />
            <Typewriter />
          </h1>
          
          <p className="text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
            Bridging the gap between <span className="text-foreground">investment strategy</span> and <span className="text-foreground">AI innovation</span>. Building systems that turn verified data into intelligence.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a href="#projects" className="px-10 py-4 bg-accent text-white font-bold rounded-full hover:scale-105 active:scale-95 transition-all shadow-lg shadow-accent/20">
              View Work
            </a>
            <a href="#contact" className="px-10 py-4 border-2 border-border text-foreground font-bold rounded-full hover:border-foreground transition-all">
              Get in Touch
            </a>
          </div>

          <div className="flex justify-center gap-4 mt-12">
            {resumeData.basics.links.map((link) => {
              const Icon = link.network === "LinkedIn" ? Linkedin : link.network === "GitHub" ? Github : ExternalLink;
              return (
                <a 
                  key={link.network}
                  href={link.url} 
                  target="_blank"
                  className="p-3.5 rounded-full border border-border bg-white text-muted hover:text-foreground hover:border-foreground transition-all shadow-sm"
                >
                  <Icon className="w-5 h-5" />
                </a>
              );
            })}
            <a 
              href={`mailto:${resumeData.basics.emails[0]}`}
              className="p-3.5 rounded-full border border-border bg-white text-muted hover:text-foreground hover:border-foreground transition-all shadow-sm"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <h2 className="text-5xl font-black tracking-tighter mb-4">The Journey</h2>
            <div className="w-20 h-2 bg-accent rounded-full" />
          </motion.div>
          
          <Timeline />

          {/* Certifications Sub-section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-32"
          >
            <div className="flex items-center gap-4 mb-12">
              <CheckCircle2 className="w-8 h-8 text-accent" />
              <h3 className="text-3xl font-black tracking-tight">Professional Certifications</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {resumeData.certifications.map((cert, idx) => (
                <div 
                  key={idx}
                  className="flex items-start gap-4 p-6 bg-white border border-border rounded-3xl shadow-sm hover:border-accent group transition-all"
                >
                  <div className="w-2 h-2 mt-2.5 rounded-full bg-accent group-hover:scale-150 transition-transform" />
                  <p className="text-lg font-bold text-muted group-hover:text-foreground transition-colors">{cert}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 bg-white/20 backdrop-blur-sm px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-right mb-20"
          >
            <h2 className="text-5xl font-black tracking-tighter mb-4 ml-auto">Selected Projects</h2>
            <div className="w-20 h-2 bg-accent rounded-full ml-auto" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECTS.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="group relative bg-white border border-border rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              >
                <div className="aspect-video overflow-hidden overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-black/5 text-[10px] font-black uppercase tracking-wider rounded-full text-muted">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-black mb-3">{project.title}</h3>
                  <p className="text-muted leading-relaxed mb-6">{project.description}</p>
                  <div className="flex gap-4">
                    {project.github && (
                       <a href={project.github} target="_blank" className="flex items-center gap-2 text-sm font-bold text-foreground hover:text-accent group/link">
                        <Github className="w-4 h-4 transition-transform group-hover/link:-rotate-12" /> Code 
                       </a>
                    )}
                    <button className="flex items-center gap-2 text-sm font-bold text-foreground hover:text-accent group/link">
                      <ExternalLink className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" /> Demo
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-6 bg-foreground text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-accent/5 pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20 text-center"
          >
            <h2 className="text-5xl font-black tracking-tighter mb-4 italic">Core Capabilities</h2>
            <div className="w-20 h-2 bg-accent rounded-full mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resumeData.skills.map((skillGroup, idx) => (
              <motion.div
                key={skillGroup.group}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
              >
                <h3 className="text-xl font-black mb-6 text-accent uppercase tracking-widest">{skillGroup.group}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map(skill => (
                    <span 
                      key={skill}
                      className="px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-sm font-bold hover:bg-accent hover:text-white hover:-translate-y-1 transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social / Branding Section */}
      <section id="social" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-10 bg-white border border-border rounded-[3rem] shadow-xl text-center relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-2 bg-accent" />
              <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden ring-glow border-4 border-white bg-accent/5 flex items-center justify-center relative">
                <img 
                  src={resumeData.basics.avatarUrl} 
                  alt={resumeData.basics.name} 
                  className="w-full h-full object-cover relative z-10" 
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent) {
                      const fallback = parent.querySelector('.avatar-fallback');
                      if (fallback) fallback.classList.remove('hidden');
                    }
                  }}
                />
                <div className="avatar-fallback hidden absolute inset-0 flex items-center justify-center text-4xl font-black text-accent uppercase">
                  {resumeData.basics.name.split(' ').map(n => n[0]).join('')}
                </div>
              </div>
              <h3 className="text-2xl font-black mb-1">{resumeData.basics.name}</h3>
              <p className="text-accent font-bold text-sm mb-6 mt-1">@yieldblackscholes</p>
              <div className="flex justify-center gap-8 border-t border-border pt-6">
                <div>
                  <p className="text-2xl font-black">2.4k</p>
                  <p className="text-xs text-muted font-bold uppercase tracking-widest">Followers</p>
                </div>
                <div>
                  <p className="text-2xl font-black">500+</p>
                  <p className="text-xs text-muted font-bold uppercase tracking-widest">Connections</p>
                </div>
              </div>
            </motion.div>

            {/* Brand Intro + Marquee */}
            <div className="lg:col-span-2 space-y-12">
              <motion.div
                 initial={{ opacity: 0, x: 40 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
              >
                <h2 className="text-4xl sm:text-5xl font-black tracking-tighter mb-6 leading-tight">
                  Trusted by ambitious <br />
                  <span className="text-accent">teams and projects.</span>
                </h2>
                <p className="text-lg text-muted font-medium max-w-xl leading-relaxed">
                  I collaborate with forward-thinking organisations to build financial models, AI prototypes, and simplified content engines.
                </p>
              </motion.div>
              
              <Marquee />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-32 px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto p-16 bg-foreground rounded-[4rem] text-center text-white relative overflow-hidden group shadow-2xl"
        >
          <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-3xl rounded-full" />
          <div className="relative z-10">
            <h2 className="text-4xl sm:text-5xl font-black tracking-tighter mb-6">Invest in Intelligence</h2>
            <p className="text-white/60 text-lg mb-10 max-w-xl mx-auto"> Join 1,200+ readers getting insights on quant finance, AI, and economics every Sunday. </p>
            <a 
              href="https://neerajsharma.substack.com" 
              target="_blank"
              className="inline-flex items-center gap-3 px-10 py-5 bg-accent text-white font-black rounded-full hover:scale-105 transition-all shadow-xl shadow-accent/40 group/btn"
            >
              Subscribe on Substack
              <ChevronRight className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
            </a>
          </div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 pb-48">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-6xl font-black tracking-tighter mb-8 leading-[0.9]">Let's build <br /><span className="text-accent underline decoration-8 underline-offset-8">together.</span></h2>
              <p className="text-xl text-muted font-medium mb-12">I'm always looking for interesting collaborations in finance and tech. Whether it's a new venture or a casual chat.</p>
              
              <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white border border-border w-fit shadow-sm">
                <span className="w-3 h-3 rounded-full bg-accent pulse-dot" />
                <span className="text-sm font-bold text-foreground">Listening for new opportunities</span>
              </div>
            </motion.div>

            <div className="space-y-6">
              {[
                ...resumeData.basics.emails.map(email => ({
                  Icon: Mail,
                  label: "Email",
                  value: email,
                  href: `mailto:${email}`
                })),
                ...resumeData.basics.links.map(link => ({
                  Icon: link.network === "LinkedIn" ? Linkedin : link.network === "GitHub" ? Github : ExternalLink,
                  label: link.network,
                  value: link.url.replace("https://", "").replace("www.", ""),
                  href: link.url
                }))
              ].map((item, idx) => (
                <motion.a
                  key={idx}
                  href={item.href}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group flex items-center justify-between p-6 bg-white border border-border rounded-3xl hover:border-accent hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-black/5 group-hover:bg-accent group-hover:text-white transition-colors">
                      <item.Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase text-muted mb-0.5 tracking-wider">{item.label}</p>
                      <p className="text-lg font-bold text-foreground">{item.value}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted group-hover:text-accent group-hover:translate-x-1 transition-all" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border bg-white px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-muted text-sm font-medium">
            © {new Date().getFullYear()} Neeraj Sharma. Built for global intelligence.
          </p>
          <div className="flex gap-8">
            <a href="/legal" className="text-muted hover:text-foreground text-sm font-bold transition-colors underline-offset-4 hover:underline">Legal Notice</a>
            <a href="#" className="text-muted hover:text-foreground text-sm font-bold transition-colors underline-offset-4 hover:underline">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
