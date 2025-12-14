"use client"

import { HeroWrapper, HeroTitle, HeroDescription } from "./style"

export default function CategoryHero({ title, description }) {
  return (
    <HeroWrapper>
      <HeroTitle>{title}</HeroTitle>
      <HeroDescription>{description}</HeroDescription>
    </HeroWrapper>
  )
}
