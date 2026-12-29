import type { Product } from './products';

// The colour of the beans at each stage of the roast
const COLOURS = ['#c89a62', '#a8713c', '#7f4a22', '#532c15', '#2b150c'];

export function RoastScale({ product }: { product: Product }) {
  return (
    <p className="flex items-center gap-3">
      <span className="flex gap-1" aria-hidden>
        {COLOURS.map((colour, index) => (
          <svg key={colour} viewBox="0 0 20 26" className={index + 1 === product.roastLevel ? 'w-5' : 'w-3 opacity-45'}>
            <ellipse cx="10" cy="13" rx="9" ry="12" fill={colour} />
            <path d="M11 2c-7 7 5 14-2 22" fill="none" stroke="#fdeceb" strokeWidth="2" />
          </svg>
        ))}
      </span>
      {product.roast} roast
    </p>
  );
}
