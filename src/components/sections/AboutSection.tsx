import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-bronze-dark blur-[120px]" />
      </div>
      
      <div ref={ref} className="relative max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column - Artist Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/5] museum-card overflow-hidden group">
              {/* Portrait Image */}
              <img
                src="/artist-portrait.jpg"
                alt="Bankim Patel - Master Sculptor"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  // Fallback to placeholder if image doesn't exist
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const placeholder = target.nextElementSibling as HTMLElement;
                  if (placeholder) placeholder.style.display = 'flex';
                }}
              />
              {/* Fallback placeholder */}
              <div 
                className="absolute inset-0 bg-gradient-to-br from-charcoal to-charcoal-deep flex items-center justify-center"
                style={{ display: 'none' }}
              >
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary/20 flex items-center justify-center">
                    <svg className="w-12 h-12 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                  </div>
                  <p className="text-cream-muted font-display italic">Artist Portrait</p>
                </div>
              </div>
              
              {/* Overlay gradient for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Decorative corner accents */}
              <div className="absolute top-4 left-4 w-16 h-16 border-l-2 border-t-2 border-primary/30 opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-4 right-4 w-16 h-16 border-r-2 border-b-2 border-primary/30 opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Signature badge */}
              <div className="absolute bottom-6 left-6 px-4 py-2 bg-background/80 backdrop-blur-sm border border-primary/20">
                <p className="text-cream text-sm font-display tracking-wider">Bankim Patel</p>
                <p className="text-cream-muted text-xs font-sans tracking-widest uppercase">Master Sculptor</p>
              </div>
            </div>
          </motion.div>

          {/* Right column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
            className="space-y-8"
          >
            <div>
              <span className="text-primary text-sm tracking-[0.3em] uppercase font-sans">About the Artist</span>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mt-4 text-cream">
                A Legacy of
                <span className="block text-gradient-bronze">Craftsmanship</span>
              </h2>
            </div>

            <div className="section-divider ml-0" />

            <div className="space-y-6 text-cream-muted leading-relaxed font-sans">
              <p>
                For over three decades, Bankim Patel has dedicated his life to the ancient art of 
                <span className="text-primary"> lost wax casting</span>, a technique that dates back 
                millennia yet demands contemporary mastery.
              </p>
              <p>
                Based in the heart of Gujarat, his studio has become a sanctuary where traditional 
                craftsmanship meets artistic vision. Each sculpture emerges from countless hours of 
                meticulous work, transforming molten bronze into forms that capture the essence of 
                human emotion and natural beauty.
              </p>
              <p>
                His works grace prestigious galleries, private collections, and public spaces across 
                India, each piece a testament to the enduring power of handcrafted art.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap gap-8 pt-6"
            >
              <div>
                <span className="font-display text-4xl text-gradient-bronze">30+</span>
                <p className="text-cream-muted text-sm tracking-wide uppercase mt-1">Years of Mastery</p>
              </div>
              <div>
                <span className="font-display text-4xl text-gradient-bronze">500+</span>
                <p className="text-cream-muted text-sm tracking-wide uppercase mt-1">Sculptures Created</p>
              </div>
              <div>
                <span className="font-display text-4xl text-gradient-bronze">50+</span>
                <p className="text-cream-muted text-sm tracking-wide uppercase mt-1">Exhibitions</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
