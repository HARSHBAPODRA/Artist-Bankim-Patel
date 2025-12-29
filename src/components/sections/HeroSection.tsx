import { motion } from 'framer-motion';
import { SculptureScene } from '../three/SculptureScene';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <SculptureScene />
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/30 to-background pointer-events-none z-10" />
      
      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          <span className="inline-block text-primary/80 font-sans text-sm tracking-[0.3em] uppercase mb-6">
            Master Sculptor
          </span>
        </motion.div>
        
        <motion.h1
          className="font-display text-5xl md:text-7xl lg:text-8xl tracking-tight mb-8 text-gradient-bronze"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.7, ease: [0.4, 0, 0.2, 1] }}
        >
          Bankim Patel
        </motion.h1>
        
        <motion.p
          className="font-display text-xl md:text-2xl lg:text-3xl italic text-cream-muted mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, ease: [0.4, 0, 0.2, 1] }}
        >
          "Sculpting Timeless Art Through Lost Wax Casting"
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5, ease: [0.4, 0, 0.2, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#gallery"
            className="group px-8 py-4 bg-primary/10 border border-primary/30 text-cream hover:bg-primary/20 transition-all duration-500 font-sans text-sm tracking-widest uppercase"
          >
            View Gallery
            <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </a>
          <a
            href="#about"
            className="px-8 py-4 text-cream-muted hover:text-cream transition-colors duration-300 font-sans text-sm tracking-widest uppercase"
          >
            Learn More
          </a>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2, ease: [0.4, 0, 0.2, 1] }}
      >
        <div className="scroll-indicator">
          <span className="text-xs tracking-[0.2em] uppercase">Scroll</span>
          <div className="scroll-indicator-line" />
        </div>
      </motion.div>
    </section>
  );
}
