'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useAnimation } from '@/context/AnimationContext';
import styles from './template.module.scss';

const animationVariants = {
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.4, ease: 'easeInOut' as const }
  },
  slide: {
    initial: { opacity: 0, x: 40 },
    animate: { opacity: 1, x: 0 },
    transition: { type: 'spring' as const, stiffness: 140, damping: 20 }
  },
  scale: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    transition: { type: 'spring' as const, stiffness: 100, damping: 15 }
  },
  reveal: {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } // easeOutExpo
  }
} as const;

export default function Template({ children }: { children: React.ReactNode }) {
  const { transitionType } = useAnimation();
  const active = animationVariants[transitionType] || animationVariants.fade;

  return (
    <motion.main
      className={styles.animatedMain}
      initial={active.initial}
      animate={active.animate}
      transition={active.transition}
    >
      {children}
    </motion.main>
  );
}
