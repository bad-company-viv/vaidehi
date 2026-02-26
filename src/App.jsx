import React, { useEffect } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Swayamvar from './components/Swayamvar';
import TheBow from './components/TheBow';
import Vidai from './components/Vidai';
import Vanvaas from './components/Vanvaas';
import Philosophy from './components/Philosophy';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const lenis = useLenis();

  // A small script to handle smooth scrolling to anchor links via lenis
  useEffect(() => {
    const handleAnchorClick = (e) => {
      e.preventDefault();
      const target = e.currentTarget.getAttribute('href');
      if (lenis && target && target.startsWith('#')) {
        lenis.scrollTo(target);
      }
    };

    const anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach(anchor => anchor.addEventListener('click', handleAnchorClick));

    return () => {
      anchors.forEach(anchor => anchor.removeEventListener('click', handleAnchorClick));
    };
  }, [lenis]);

  return (
    <ReactLenis root>
      <div className="bg-background-dark text-off-white antialiased min-h-screen selection:bg-saffron selection:text-white">
        {/* Navigation (Fixed) */}
        <nav className="fixed top-0 left-0 right-0 z-[60] flex items-center justify-between px-6 py-4 md:px-12 bg-black/60 backdrop-blur-md border-b border-white/10 text-off-white pointer-events-none transition-colors duration-300">
          <div className="flex items-center gap-4 text-off-white/90 hover:text-white transition-colors cursor-pointer group pointer-events-auto">
            <span className="material-symbols-outlined text-2xl group-hover:rotate-180 transition-transform duration-700">radio_button_unchecked</span>
            <span className="font-display font-black text-xl lg:text-2xl tracking-[0.3em] uppercase bg-clip-text text-transparent bg-gradient-to-r from-swayamvar-gold via-[#FFF8E7] to-swayamvar-gold drop-shadow-md">VAIDEHI</span>
          </div>
          <div className="hidden md:flex flex-1 justify-end gap-8 items-center pointer-events-auto">
            <div className="flex items-center gap-9 bg-black/20 px-6 py-2 rounded-full backdrop-blur-md border border-white/5">
              <a className="text-off-white/70 hover:text-saffron transition-colors text-xs font-ui tracking-[0.15em] uppercase" href="#swayamvar">I. The Opening</a>
              <a className="text-off-white/70 hover:text-saffron transition-colors text-xs font-ui tracking-[0.15em] uppercase" href="#thebow">II. The Breaking</a>
              <a className="text-off-white/70 hover:text-saffron transition-colors text-xs font-ui tracking-[0.15em] uppercase" href="#vidai">III. The Parting</a>
              <a className="text-off-white/70 hover:text-saffron transition-colors text-xs font-ui tracking-[0.15em] uppercase" href="#vanvaas">IV. The Journey</a>
              <a className="text-off-white/70 hover:text-saffron transition-colors text-xs font-ui tracking-[0.15em] uppercase" href="#philosophy">V. The Loom</a>
            </div>
          </div>
          <button className="md:hidden text-off-white pointer-events-auto">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </nav>

        {/* Global Noise Overlay */}
        <div className="fixed inset-0 z-[55] pointer-events-none opacity-[0.03] bg-[url('data:image/svg+xml;utf8,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')]"></div>

        {/* Main Flow Container */}
        <main className="w-full relative">
          <Swayamvar />
          <TheBow />
          <Vidai />
          <Vanvaas />
          <Philosophy />
        </main>
      </div>
    </ReactLenis>
  );
}

export default App;
