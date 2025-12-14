"use client"

import styled from "styled-components"

export const HeroWrapper = styled.section`
  max-width: 1400px;
  margin: 0 auto;
  padding: 6rem 2rem 3rem;
  padding-top: 0;
  text-align: center;
  
  @media (max-width: 768px) {
    padding: 4rem 2rem 2rem;
  }
`

export const HeroTitle = styled.h1`
  font-size: 4rem;
  font-weight: 400;
  margin-bottom: 1.5rem;
  letter-spacing: -0.02em;
  font-family: var(--font-heading), serif;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`

export const HeroDescription = styled.p`
  font-size: 1.25rem;
  color: #666;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
  
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`
