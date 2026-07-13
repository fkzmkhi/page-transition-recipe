'use client';

import React from 'react';
import styles from './about.module.scss';

export default function About() {
  return (
    <div className={styles.mainContainer}>
      {/* Main Visual */}
      <section className={styles.hero}>
        <h1>The Recipe Concept</h1>
        <p>
          Understanding the mechanism of route transitions in the Next.js App Router structure.
        </p>
      </section>

      {/* Concept Section */}
      <section className={styles.section}>
        <div className={styles.card}>
          <h2>Why template.tsx?</h2>
          <p>
            In Next.js App Router, <code>layout.tsx</code> persists state and DOM structure across navigations to prevent re-renders. 
            While highly performant, it makes page enter/exit transition animations impossible to run.
          </p>
          <p>
            By contrast, <code>template.tsx</code> creates a brand new component instance for each navigation, 
            which triggers Framer Motion animations cleanly every time routes change.
          </p>
          <ul>
            <li>Dynamic React Key Generation</li>
            <li>Automatic DOM Remounting</li>
            <li>Consistent Mount Animations</li>
            <li>Stateless Transition Shell</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
