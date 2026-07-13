'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAnimation, TransitionType } from '@/context/AnimationContext';
import styles from './Header.module.scss';

export default function Header() {
  const pathname = usePathname();
  const { transitionType, setTransitionType } = useAnimation();

  const handleTransitionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setTransitionType(e.target.value as TransitionType);
  };

  return (
    <header className={styles.header}>
      <div className={styles.logo}>TRANSITION.RECIPE</div>
      
      <nav className={styles.nav}>
        <Link href="/" className={pathname === '/' ? styles.active : ''}>
          Home
        </Link>
        <Link href="/about" className={pathname === '/about' ? styles.active : ''}>
          About
        </Link>
        <Link href="/contact" className={pathname === '/contact' ? styles.active : ''}>
          Contact
        </Link>
      </nav>

      <div className={styles.controlGroup}>
        <span className={styles.label}>Transition:</span>
        <select 
          className={styles.select} 
          value={transitionType} 
          onChange={handleTransitionChange}
        >
          <option value="fade">Fade</option>
          <option value="slide">Slide</option>
          <option value="scale">Scale</option>
          <option value="reveal">Reveal</option>
        </select>
      </div>
    </header>
  );
}
