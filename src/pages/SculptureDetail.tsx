import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getSculptureById } from '@/data/sculptures';
import { Navigation } from '@/components/Navigation';
import { CursorGlow } from '@/components/CursorGlow';
import { Footer } from '@/components/sections/Footer';

const SculptureDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const sculpture = getSculptureById(Number(id));

  if (!sculpture) {
    return (
      <div className="relative min-h-screen bg-background">
        <Navigation />
        <div className="flex min-h-screen items-center justify-center">
          <div className="text-center">
            <h1 className="mb-4 font-display text-4xl text-cream">Sculpture Not Found</h1>
            <p className="mb-4 text-cream-muted">The sculpture you're looking for doesn't exist.</p>
            <button
              onClick={() => navigate('/')}
              className="text-primary hover:text-primary/80 transition-colors underline-artistic"
            >
              Return to Gallery
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      {/* Noise texture overlay */}
      <div className="noise-overlay" />
      
      {/* Cursor glow effect */}
      <CursorGlow />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main content */}
      <main className="pt-24">
        <section className="relative py-16 px-6">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-deep via-background to-background" />
          
          <div className="relative max-w-6xl mx-auto">
            {/* Back button */}
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              onClick={() => {
                navigate('/');
                setTimeout(() => {
                  const galleryElement = document.querySelector('#gallery');
                  if (galleryElement) {
                    galleryElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }, 100);
              }}
              className="mb-8 flex items-center gap-2 text-cream-muted hover:text-primary transition-colors font-sans text-sm tracking-widest uppercase"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>Back to Gallery</span>
            </motion.button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
              {/* Image */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                className="museum-card overflow-hidden"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-charcoal-deep">
                  <img
                    src={sculpture.image}
                    alt={sculpture.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = '/placeholder.svg';
                    }}
                  />
                </div>
              </motion.div>

              {/* Basic Info */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
                className="space-y-6"
              >
                <div>
                  <span className="text-primary text-sm tracking-[0.3em] uppercase font-sans">Sculpture Details</span>
                  <h1 className="font-display text-4xl md:text-5xl mt-4 text-cream mb-6">
                    {sculpture.title}
                  </h1>
                  <div className="section-divider" />
                </div>

                <div className="space-y-4 text-cream-muted">
                  <div className="flex items-start gap-4">
                    <span className="text-primary font-sans text-sm tracking-widest uppercase min-w-[120px]">Material:</span>
                    <span className="text-cream font-sans">{sculpture.material}</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-primary font-sans text-sm tracking-widest uppercase min-w-[120px]">Year:</span>
                    <span className="text-cream font-sans">{sculpture.year}</span>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-primary font-sans text-sm tracking-widest uppercase min-w-[120px]">Dimensions:</span>
                    <span className="text-cream font-sans">{sculpture.dimensions}</span>
                  </div>
                  {sculpture.artist && (
                    <div className="flex items-start gap-4">
                      <span className="text-primary font-sans text-sm tracking-widest uppercase min-w-[120px]">Artist:</span>
                      <span className="text-cream font-sans">{sculpture.artist}</span>
                    </div>
                  )}
                  {sculpture.location && (
                    <div className="flex items-start gap-4">
                      <span className="text-primary font-sans text-sm tracking-widest uppercase min-w-[120px]">Location:</span>
                      <span className="text-cream font-sans">{sculpture.location}</span>
                    </div>
                  )}
                </div>

                <div className="pt-4">
                  <p className="text-cream-muted leading-relaxed font-sans">
                    {sculpture.description}
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Detailed Information Sections */}
            <div className="space-y-8">
              {/* Manufacturing Process */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
                className="museum-card p-8"
              >
                <h2 className="font-display text-2xl md:text-3xl text-cream mb-4 flex items-center gap-3">
                  <span className="text-primary text-sm tracking-widest uppercase font-sans">01</span>
                  Manufacturing Process
                </h2>
                <div className="section-divider mb-6" />
                <p className="text-cream-muted leading-relaxed font-sans whitespace-pre-line">
                  {sculpture.manufacturingProcess}
                </p>
              </motion.div>

              {/* Usage */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
                className="museum-card p-8"
              >
                <h2 className="font-display text-2xl md:text-3xl text-cream mb-4 flex items-center gap-3">
                  <span className="text-primary text-sm tracking-widest uppercase font-sans">02</span>
                  Usage & Purpose
                </h2>
                <div className="section-divider mb-6" />
                <p className="text-cream-muted leading-relaxed font-sans whitespace-pre-line">
                  {sculpture.usage}
                </p>
              </motion.div>

              {/* Method */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6, ease: [0.4, 0, 0.2, 1] }}
                className="museum-card p-8"
              >
                <h2 className="font-display text-2xl md:text-3xl text-cream mb-4 flex items-center gap-3">
                  <span className="text-primary text-sm tracking-widest uppercase font-sans">03</span>
                  Method & Technique
                </h2>
                <div className="section-divider mb-6" />
                <p className="text-cream-muted leading-relaxed font-sans whitespace-pre-line">
                  {sculpture.method}
                </p>
              </motion.div>

              {/* Duration */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7, ease: [0.4, 0, 0.2, 1] }}
                className="museum-card p-8"
              >
                <h2 className="font-display text-2xl md:text-3xl text-cream mb-4 flex items-center gap-3">
                  <span className="text-primary text-sm tracking-widest uppercase font-sans">04</span>
                  Duration & Timeline
                </h2>
                <div className="section-divider mb-6" />
                <p className="text-cream-muted leading-relaxed font-sans whitespace-pre-line">
                  {sculpture.duration}
                </p>
              </motion.div>
            </div>

            {/* Navigation to other sculptures */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8, ease: [0.4, 0, 0.2, 1] }}
              className="mt-16 pt-8 border-t border-border/30"
            >
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <button
                  onClick={() => {
                    navigate('/');
                    setTimeout(() => {
                      const contactElement = document.querySelector('#contact');
                      if (contactElement) {
                        contactElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }, 100);
                  }}
                  className="inline-flex items-center gap-3 text-cream-muted hover:text-primary transition-colors duration-300 font-sans text-sm tracking-widest uppercase underline-artistic cursor-pointer"
                >
                  <span>Inquire About Commissions</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
                <button
                  onClick={() => {
                    navigate('/');
                    setTimeout(() => {
                      const galleryElement = document.querySelector('#gallery');
                      if (galleryElement) {
                        galleryElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }, 100);
                  }}
                  className="inline-flex items-center gap-3 text-cream-muted hover:text-primary transition-colors duration-300 font-sans text-sm tracking-widest uppercase underline-artistic"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                  <span>View All Sculptures</span>
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default SculptureDetail;

