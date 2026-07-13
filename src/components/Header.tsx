'use client';

import React from 'react';
import styled from '@emotion/styled';

const StyledHeader = styled.header`
  padding: 1rem;
  background-color: ${props => props.theme.colors.background};
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  color: ${props => props.theme.colors.text};
`;

export default function Header() {
  return (
    <StyledHeader>
      <h1>Header</h1>
    </StyledHeader>
  );
}
