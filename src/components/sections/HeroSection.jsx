import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Play } from 'lucide-react';
import Scene3D from '../3d/Scene3D';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { getWhatsAppJoinUrl } from '../../utils/whatsappUtils';

export default function HeroSection() {
  const scrollProgress = useScrollProgress();

  const handleScroll = () => {
    const el = document.querySelector('#about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-dark-bg"
    >
      {/* Animated radial gradient background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 50% 50%, rgba(239,35,60,0.08) 0%, transparent 70%),
            radial-gradient(ellipse 60% 80% at 80% 20%, rgba(239,35,60,0.05) 0%, transparent 60%),
            #0a0a0a
          `,
        }}
      />

      {/* Grid lines overlay */}
      <div
        className="absolute inset-0 z-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* 3D Scene - takes up right half on desktop, full on mobile behind text */}
      <div className="absolute inset-0 z-10">
        <Scene3D scrollProgress={scrollProgress} />
      </div>

      {/* Hero content */}
      <div className="relative z-20 section-container w-full">
        <div className="max-w-2xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6"
          >
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-primary text-xs font-semibold uppercase tracking-[0.2em]">
              Now Accepting Members
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-white uppercase leading-none tracking-wider mb-6"
          >
            PR
            <br />
            <span className="text-gradient">FITNESS</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-lg md:text-xl text-white/60 font-light leading-relaxed mb-10 max-w-lg"
          >
            Build Your{' '}
            <span className="text-white font-semibold">Strongest Self.</span>
            {' '}Premium training, expert coaches, and an elite community to fuel your transformation.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <a href={getWhatsAppJoinUrl()} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Join Now
            </a>
            <button
              onClick={() => {
                const el = document.querySelector('#programs');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-outline"
            >
              <Play className="w-4 h-4" />
              View Programs
            </button>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="flex items-center gap-8 mt-14 pt-8 border-t border-white/10"
          >
            {[
              { val: '500+', label: 'Members' },
              { val: '15+', label: 'Expert Trainers' },
              { val: '10+', label: 'Years Experience' },
            ].map(({ val, label }) => (
              <div key={label} className="flex flex-col">
                <span className="font-display text-3xl text-primary tracking-wider">{val}</span>
                <span className="text-xs text-white/50 uppercase tracking-widest mt-1">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={handleScroll}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/40 hover:text-primary transition-colors duration-300"
      >
        <span className="text-xs uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </motion.button>
    </section>
  );
}
