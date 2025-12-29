import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GalleryScene } from '@/components/three/GalleryScene';
import { sculptures } from '@/data/sculptures';

export function GallerySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  const handleSculptureClick = (id: number) => {
    navigate(`/sculpture/${id}`);
  };

  return (
    <section id="gallery" className="relative py-32 px-6 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-deep via-background to-background" />

      <div ref={ref} className="relative max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm tracking-[0.3em] uppercase font-sans">Collection</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mt-4 text-cream">
            Sculpture Gallery
          </h2>
          <div className="section-divider mt-8" />
        </motion.div>

        {/* 3D Gallery Scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
          className="mb-12"
        >
          <GalleryScene activeIndex={activeIndex} />
        </motion.div>

        {/* Image Gallery Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {sculptures.map((sculpture, index) => (
            <motion.div
              key={sculpture.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 + index * 0.1, ease: [0.4, 0, 0.2, 1] }}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => handleSculptureClick(sculpture.id)}
              className={`group cursor-pointer transition-all duration-500 ${
                activeIndex === index ? 'scale-[1.02]' : ''
              }`}
            >
              <div className={`museum-card overflow-hidden transition-all duration-500 ${
                activeIndex === index ? 'border-primary/50' : 'border-border/30'
              }`}>
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-charcoal-deep">
                  <img
                    src={sculpture.image}
                    alt={sculpture.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      // Fallback to placeholder if image doesn't exist
                      const target = e.target as HTMLImageElement;
                      target.src = '/placeholder.svg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Overlay info */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center gap-3 mb-2">
                      <div 
                        className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                          activeIndex === index ? 'bg-primary' : 'bg-muted-foreground'
                        }`}
                      />
                      <span className="text-cream-muted text-xs tracking-widest uppercase">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="font-display text-xl text-cream mb-1">
                      {sculpture.title}
                    </h3>
                    <div className="space-y-1 text-cream-muted text-sm font-sans">
                      <p>{sculpture.material}</p>
                      <p>{sculpture.dimensions}</p>
                      <p className="text-primary/80">{sculpture.year}</p>
                    </div>
                  </div>
                </div>

                {/* Card footer - visible on mobile, hidden on hover */}
                <div className="p-6 md:hidden">
                  <h3 className="font-display text-lg text-cream mb-2">
                    {sculpture.title}
                  </h3>
                  <div className="space-y-1 text-cream-muted text-sm font-sans">
                    <p>{sculpture.material}</p>
                    <p>{sculpture.dimensions}</p>
                    <p className="text-primary/80">{sculpture.year}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View all link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="text-center mt-12"
        >
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              const contactElement = document.querySelector('#contact');
              if (contactElement) {
                contactElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            className="inline-flex items-center gap-3 text-cream-muted hover:text-primary transition-colors duration-300 font-sans text-sm tracking-widest uppercase underline-artistic cursor-pointer"
          >
            <span>Inquire About Commissions</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
