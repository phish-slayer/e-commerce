import type { Product } from './products';

export const filters = {
  All: () => true,
  Light: (product: Product) => product.roast === 'Light',
  Medium: (product: Product) => product.roast === 'Medium',
  Dark: (product: Product) => product.roast === 'Medium-dark' || product.roast === 'Dark',
  Espresso: (product: Product) => product.kind === 'Espresso',
  Decaf: (product: Product) => product.kind === 'Decaf',
} satisfies Record<string, (product: Product) => boolean>;

export type FilterName = keyof typeof filters;
export const filterNames = Object.keys(filters) as FilterName[];

// Every word has to appear somewhere: "ethiopia peach" finds the Yirgacheffe
export function findProducts(products: Product[], filter: FilterName, query: string): Product[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return products.filter((product) => {
    const text = [product.name, product.origin, product.roast, product.kind, ...product.notes]
      .join(' ')
      .toLowerCase();
    return filters[filter](product) && words.every((word) => text.includes(word));
  });
}
