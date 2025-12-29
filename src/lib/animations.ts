// Smooth animation presets for butter-smooth animations
export const smoothEase = [0.4, 0, 0.2, 1] as const; // cubic-bezier for smooth animations
export const smoothEaseOut = [0.25, 0.1, 0.25, 1] as const;
export const smoothEaseIn = [0.4, 0, 1, 1] as const;

// Common animation variants
export const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: smoothEase }
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.8, ease: smoothEase }
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.8, ease: smoothEase }
};

// Stagger children animation
export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

