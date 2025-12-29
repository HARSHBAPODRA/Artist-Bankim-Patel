import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ProcessScene } from '@/components/three/ProcessScene';

const processSteps = [
  {
    number: '01',
    title: 'Wax Model Creation',
    description: 'The journey begins with sculpting a detailed wax model, capturing every nuance and emotion the final piece will embody.',
    color: '#e8d4a8'
  },
  {
    number: '02',
    title: 'Mold Formation',
    description: 'The wax sculpture is encased in multiple layers of ceramic shell, creating a precise negative space.',
    color: '#6b5344'
  },
  {
    number: '03',
    title: 'Metal Casting',
    description: 'Molten bronze at 2,000°F flows into the mold, replacing the melted wax in a moment of transformation.',
    color: '#ff6b35'
  },
  {
    number: '04',
    title: 'Finishing Touches',
    description: 'Hours of chasing, patination, and polishing reveal the final masterpiece in all its glory.',
    color: '#b8860b'
  }
];

export function ProcessSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="process" className="relative py-32 px-6 overflow-hidden bg-charcoal-deep">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[200px]" />
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-primary text-sm tracking-[0.3em] uppercase font-sans">The Craft</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mt-4 text-cream">
            Lost Wax Casting
          </h2>
          <p className="mt-6 text-cream-muted max-w-2xl mx-auto font-sans">
            An ancient technique perfected over millennia, transforming vision into bronze through fire and craft.
          </p>
          <div className="section-divider mt-8" />
        </motion.div>

        {/* 3D Scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-16"
        >
          <ProcessScene activeStep={activeStep} />
        </motion.div>

        {/* Process steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              onMouseEnter={() => setActiveStep(index)}
              className={`group cursor-pointer p-8 transition-all duration-500 ${
                activeStep === index
                  ? 'museum-card border-primary/50'
                  : 'bg-charcoal/50 border border-border/30 hover:border-primary/30'
              }`}
            >
              <span 
                className="font-display text-5xl transition-colors duration-300"
                style={{ color: activeStep === index ? step.color : 'hsl(var(--muted-foreground))' }}
              >
                {step.number}
              </span>
              <h3 className="font-display text-xl text-cream mt-4 mb-3">{step.title}</h3>
              <p className="text-cream-muted text-sm leading-relaxed font-sans">{step.description}</p>
              
              {/* Progress indicator */}
              <div className="mt-6 h-0.5 bg-muted overflow-hidden">
                <motion.div
                  className="h-full bg-primary"
                  initial={{ width: '0%' }}
                  animate={{ width: activeStep === index ? '100%' : '0%' }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
