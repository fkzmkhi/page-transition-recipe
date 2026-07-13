'use client';

import React from 'react';
import styled from '@emotion/styled';
import { motion } from 'framer-motion';

const MainContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
  color: ${props => props.theme.colors.text};
`;

export default function Home() {
  return (
    <MainContainer>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <h2>Welcome to Page Transition Recipe</h2>
      </motion.div>
    </MainContainer>
  );
}
