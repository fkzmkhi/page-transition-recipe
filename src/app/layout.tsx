'use client';

import React from 'react';
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import EmotionRegistry from "./registry";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "./layout.module.scss";
import { AnimationProvider } from "@/context/AnimationContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <EmotionRegistry>
          <AnimationProvider>
            <div className={styles.appContainer}>
              <Header />
              <main className={styles.mainContent}>
                {children}
              </main>
              <Footer />
            </div>
          </AnimationProvider>
        </EmotionRegistry>
      </body>
    </html>
  );
}
