'use client';

import React from 'react';
import styles from './contact.module.scss';

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Message sent successfully!');
  };

  return (
    <div className={styles.mainContainer}>
      {/* Main Visual */}
      <section className={styles.hero}>
        <h1>Get in Touch</h1>
        <p>
          Have questions or want to collaborate? Send a message below.
        </p>
      </section>

      {/* Form Section */}
      <section className={styles.section}>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="name">Name</label>
            <input type="text" id="name" required placeholder="John Doe" />
          </div>
          
          <div className={styles.field}>
            <label htmlFor="email">Email</label>
            <input type="email" id="email" required placeholder="john@example.com" />
          </div>

          <div className={styles.field}>
            <label htmlFor="message">Message</label>
            <textarea id="message" required placeholder="Your message here..." />
          </div>

          <button type="submit" className={styles.submitBtn}>
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}
