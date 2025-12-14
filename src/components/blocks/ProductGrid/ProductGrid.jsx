"use client"

import ProductCard from "../ProductCard/ProductCard"
import { GridWrapper, Grid } from "./style"

export default function ProductGrid({ products }) {
  return (
    <GridWrapper>
      <Grid>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </Grid>
    </GridWrapper>
  )
}
