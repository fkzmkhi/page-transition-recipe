'use client';

import React from 'react';
import Link from 'next/link';
import styles from './page.module.scss';

export default function Home() {
  return (
    <div className={styles.mainContainer}>
      {/* Main Visual */}
      <section className={styles.hero}>
        <h1>
          Create Fluid <br />
          <span>Interactivity</span>
        </h1>
        <p>
          A minimal boilerplate recipe featuring Next.js 16, Framer Motion transitions, 
          TypeScript type-safety, and modular styles with SCSS.
        </p>
        <Link href="/about" className={styles.ctaButton}>
          Learn More
        </Link>
      </section>

      {/* Feature Section */}
      <section className={styles.section}>
        <h2>Key Ingredients</h2>
        <div className={styles.grid}>
          <div className={styles.card}>
            <span className={styles.icon}>✨</span>
            <h3>Dynamic Transitions</h3>
            <p>Select different transition variants from the header to test slide, scale, and fade animations.</p>
          </div>
          <div className={styles.card}>
            <span className={styles.icon}>🎨</span>
            <h3>Modular SCSS</h3>
            <p>Component-scoped styling utilizing Next.js built-in CSS/SCSS modules support.</p>
          </div>
          <div className={styles.card}>
            <span className={styles.icon}>🛡️</span>
            <h3>Type Safety</h3>
            <p>TypeScript integration ensures clean compile checks and robust autocompletion.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
