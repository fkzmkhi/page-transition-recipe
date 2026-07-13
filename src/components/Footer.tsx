'use client';

import React from 'react';
import styled from '@emotion/styled';

const StyledFooter = styled.footer`
  padding: 1rem;
  background-color: ${props => props.theme.colors.background};
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  color: ${props => props.theme.colors.text};
  text-align: center;
  margin-top: auto;
`;

export default function Footer() {
  return (
    <StyledFooter>
      <p>Footer</p>
    </StyledFooter>
  );
}
