"use client"

import styled from "styled-components"
import Link from "next/link"
import Image from "next/image"

export const Card = styled(Link)`
  display: block;
  text-decoration: none;
  color: inherit;
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-4px);
  }
`

export const ImageWrapper = styled.div`
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background: #f8f8f8;
  margin-bottom: 1rem;
  
  &:hover img {
    transform: scale(1.05);
  }
`

export const ProductImage = styled(Image)`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
`

export const ProductInfo = styled.div`
  padding: 0.5rem 0;
`

export const ProductName = styled.h3`
  font-size: 1rem;
  font-weight: 400;
  margin-bottom: 0.5rem;
  color: #0a0a0a;
  letter-spacing: 0.02em;
`

export const ProductPrice = styled.p`
  font-size: 1.1rem;
  font-weight: 500;
  color: #0a0a0a;
`
