'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './template.module.scss';

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.main
      className={styles.animatedMain}
      initial={{ opacity: 0, y: 15, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.45,
        ease: [0.16, 1, 0.3, 1], // easeOutExpo
      }}
    >
      {children}
    </motion.main>
  );
}
