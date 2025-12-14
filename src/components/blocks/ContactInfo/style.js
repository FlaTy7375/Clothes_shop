"use client"

import styled from "styled-components"

export const InfoWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 3rem;
  max-width: 1200px;
  margin: 0 auto 5rem;
  padding: 0 2rem;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    margin-bottom: 3rem;
  }
`

export const InfoCard = styled.div`
  text-align: center;
  padding: 3rem 2rem;
  background: #f8f8f8;
  transition: background 0.3s ease;
  
  &:hover {
    background: #f0f0f0;
  }
`

export const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  margin: 0 auto 1.5rem;
  border: 2px solid #0a0a0a;
  color: #0a0a0a;
`

export const InfoTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 500;
  margin-bottom: 1rem;
  letter-spacing: 0.05em;
  text-transform: uppercase;
`

export const InfoText = styled.p`
  color: #666;
  font-size: 0.95rem;
  line-height: 1.6;
  margin-bottom: 0.5rem;
  
  &:last-child {
    margin-bottom: 0;
  }
`
