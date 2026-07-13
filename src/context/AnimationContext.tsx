'use client';

import React, { createContext, useContext, useState } from 'react';

export type TransitionType = 'fade' | 'slide' | 'scale' | 'reveal';

interface AnimationContextType {
  transitionType: TransitionType;
  setTransitionType: (type: TransitionType) => void;
}

const AnimationContext = createContext<AnimationContextType | undefined>(undefined);

export function AnimationProvider({ children }: { children: React.ReactNode }) {
  const [transitionType, setTransitionType] = useState<TransitionType>('fade');

  return (
    <AnimationContext.Provider value={{ transitionType, setTransitionType }}>
      {children}
    </AnimationContext.Provider>
  );
}

export function useAnimation() {
  const context = useContext(AnimationContext);
  if (!context) {
    throw new Error('useAnimation must be used within an AnimationProvider');
  }
  return context;
}
