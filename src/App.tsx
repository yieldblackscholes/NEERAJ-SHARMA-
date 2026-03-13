/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { AnimatedBackground } from './components/AnimatedBackground';
import { SplashScreen } from './components/SplashScreen';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Achievements } from './components/Achievements';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Skills } from './components/Skills';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-50 selection:bg-emerald-500/30 selection:text-emerald-200">
      <AnimatePresence mode="wait">
        {showSplash && (
          <SplashScreen key="splash" onComplete={() => setShowSplash(false)} />
        )}
      </AnimatePresence>

      {!showSplash && (
        <>
          <AnimatedBackground />
          <Navigation />
          
          <main className="relative z-10 flex flex-col items-center w-full overflow-hidden">
            <Hero />
            <Experience />
            <Achievements />
            <Projects />
            <Education />
            <Skills />
            
            {/* Footer */}
            <footer className="w-full py-8 text-center border-t border-white/10 bg-black/20 backdrop-blur-md">
              <p className="text-sm text-slate-500">
                © {new Date().getFullYear()} Neeraj Sharma. All rights reserved.
              </p>
            </footer>
          </main>
        </>
      )}
    </div>
  );
}

