import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const achievements = [
  {
    year: '1992',
    title: 'First Solo Exhibition',
    description: 'Inaugural showcase at Gujarat State Lalit Kala Akademi, marking the beginning of a celebrated career.'
  },
  {
    year: '2001',
    title: 'National Recognition',
    description: 'Received the prestigious National Award for Excellence in Sculpture from the Ministry of Culture.'
  },
  {
    year: '2008',
    title: 'International Exhibition',
    description: 'Featured artist at the International Sculpture Symposium in Singapore, representing Indian art.'
  },
  {
    year: '2015',
    title: 'Public Commission',
    description: 'Installed monumental bronze sculpture at Sabarmati Riverfront, Ahmedabad—a 12-foot masterpiece.'
  },
  {
    year: '2019',
    title: 'Lifetime Achievement',
    description: 'Honored with the Gujarat Gaurav Award for outstanding contribution to visual arts.'
  },
  {
    year: '2023',
    title: 'Master Craftsman Title',
    description: 'Designated as Master Craftsman by the All India Fine Arts and Crafts Society.'
  }
];

export function AchievementsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="achievements" className="relative py-32 px-6 overflow-hidden bg-charcoal-deep">
      {/* Decorative background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
      </div>

      <div ref={ref} className="relative max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-primary text-sm tracking-[0.3em] uppercase font-sans">Recognition</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mt-4 text-cream">
            Achievements & Awards
          </h2>
          <div className="section-divider mt-8" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Central line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent" />

          <div className="space-y-12">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_20px_hsl(var(--primary)/0.5)]" />

                {/* Content card */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-16' : 'md:pl-16'}`}>
                  <div className="museum-card p-8 group hover:border-primary/50 transition-colors duration-500">
                    <span className="font-display text-3xl text-gradient-bronze">{achievement.year}</span>
                    <h3 className="font-display text-xl text-cream mt-3 mb-2 group-hover:text-primary transition-colors">
                      {achievement.title}
                    </h3>
                    <p className="text-cream-muted text-sm leading-relaxed font-sans">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
