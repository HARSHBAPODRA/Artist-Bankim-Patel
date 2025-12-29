import { motion } from 'framer-motion';

export function Footer() {
  return (
    <footer className="relative py-16 px-6 border-t border-border/30">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 items-center">
          {/* Logo/Name */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="font-display text-2xl text-gradient-bronze">Bankim Patel</h3>
            <p className="text-cream-muted text-sm mt-2 font-sans">Master Sculptor</p>
          </motion.div>

          {/* Navigation */}
          <motion.nav
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-6"
          >
            {['About', 'Process', 'Gallery', 'Achievements', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-cream-muted hover:text-primary transition-colors text-sm font-sans tracking-wide uppercase underline-artistic"
              >
                {item}
              </a>
            ))}
          </motion.nav>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-right"
          >
            <p className="text-cream-muted text-sm font-sans">
              © {new Date().getFullYear()} Bankim Patel
            </p>
            <p className="text-muted-foreground text-xs mt-1 font-sans">
              All artworks protected under copyright
            </p>
          </motion.div>
        </div>

        {/* Bottom decorative line */}
        <div className="section-divider mt-12" />
        
        <p className="text-center text-muted-foreground text-xs mt-8 font-sans tracking-wider">
          Crafted with passion in Gujarat, India
        </p>
      </div>
    </footer>
  );
}
