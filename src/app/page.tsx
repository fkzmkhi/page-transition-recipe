"use client";

import React from "react";
import { motion } from "framer-motion";
import styles from "./page.module.scss";

export default function Home() {
  return (
    <div className={styles.mainContainer}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h2>Welcome to Page Transition Recipe</h2>
      </motion.div>
    </div>
  );
}
