import { useId, type ReactNode } from 'react';
import type { BagDesign, Product } from './products';

interface Design {
  bag: string;
  fold: string;
  ink: string;
  art: ReactNode;
}

const PETALS = [0, 72, 144, 216, 288];
const flower = (x: number, y: number, size: number) => (
  <g key={`${x} ${y}`} transform={`translate(${x} ${y}) scale(${size})`}>
    {PETALS.map((turn) => (
      <ellipse key={turn} cy="-15" rx="8.5" ry="15" fill="#fff" transform={`rotate(${turn})`} />
    ))}
    <circle r="5" fill="#f5b82e" />
  </g>
);

// Each label shows something from the cup or from the place it was grown
const designs: Record<BagDesign, Design> = {
  jasmine: {
    bag: '#8fc7a4',
    fold: '#74b08b',
    ink: '#12382a',
    art: [flower(60, 118, 1.25), flower(141, 134, 1), flower(98, 176, 0.9), flower(38, 186, 0.7), flower(163, 193, 0.75)],
  },
  moon: {
    bag: '#2f3f86',
    fold: '#243270',
    ink: '#eef0ff',
    art: (
      <>
        <circle cx="100" cy="142" r="44" fill="#f4e7b4" />
        <circle cx="120" cy="130" r="40" fill="#2f3f86" />
        {[[46, 106], [150, 178], [160, 108], [52, 186], [131, 134]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="2.8" fill="#f4e7b4" />
        ))}
      </>
    ),
  },
  apple: {
    bag: '#f4b73f',
    fold: '#dc9f28',
    ink: '#4d1a08',
    art: (
      <>
        <path d="M100 116c-16-12-47-6-47 27 0 28 20 53 34 53 6 0 9-3 13-3s7 3 13 3c14 0 34-25 34-53 0-33-31-39-47-27z" fill="#cf2a2a" />
        <path d="M100 115c0-10 3-17 10-23" fill="none" stroke="#4d1a08" strokeWidth="5" strokeLinecap="round" />
        <path d="M112 104c4-14 18-17 28-15-2 12-14 19-28 15z" fill="#3c7a3f" />
      </>
    ),
  },
  sunrise: {
    bag: '#f58a5b',
    fold: '#dd7143',
    ink: '#4b1208',
    art: (
      <>
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d="M100 186 L94 88 L106 88z" fill="#ffd9a3" transform={`rotate(${i * 22.5 - 90} 100 186)`} />
        ))}
        <path d="M52 186a48 48 0 0 1 96 0z" fill="#ffc247" />
        <path d="M24 186h152v11H24z" fill="#4b1208" />
      </>
    ),
  },
  crema: {
    bag: '#c98b56',
    fold: '#b27443',
    ink: '#2c1206',
    art: [54, 43, 32, 21, 10].map((radius, i) => (
      <circle key={radius} cx={100 + i * 3} cy={143 - i * 2} r={radius} fill={i % 2 ? '#f0c48d' : '#5b2a10'} />
    )),
  },
  volcano: {
    bag: '#33211f',
    fold: '#241615',
    ink: '#ffdcc9',
    art: (
      <>
        <path d="M24 197 L76 120 L92 120 L124 166 L142 146 L176 197z" fill="#8c4a3a" />
        <path d="M76 120 L92 120 L101 133 L92 142 L84 131 L74 143 L67 133z" fill="#ff6a3d" />
        <path d="M84 110c-9-9 8-14 1-24M96 104c-5-7 7-10 2-17" fill="none" stroke="#ffdcc9" strokeWidth="4" strokeLinecap="round" />
      </>
    ),
  },
};

const words = (name: string) => {
  const [first, ...rest] = name.split(' ');
  return [first, rest.join(' ')];
};

export function CoffeeBag({ product, className = '' }: { product: Product; className?: string }) {
  const { bag, fold, ink, art } = designs[product.design];
  const shape = useId();
  return (
    <svg viewBox="8 4 184 284" className={`bag ${className}`} aria-hidden>
      <ellipse cx="100" cy="278" rx="82" ry="7" fill="#460a1d" opacity=".16" />
      <clipPath id={shape}>
        <path d="M30 14h140l7 246q0 17-14 17H37q-14 0-14-17z" />
      </clipPath>
      <g clipPath={`url(#${shape})`}>
        <path d="M0 0h200v288H0z" fill={bag} />
        {art}
      </g>
      <path d="M30 14h140l1 32H29z" fill={fold} />
      <path d="M22 41h156v9H22z" fill={ink} />
      <g fill={ink} textAnchor="middle" fontWeight="700" letterSpacing="-.4">
        <text x="100" y="74" fontSize="15" fontWeight="600" letterSpacing="0">Ember &amp; Brew</text>
        <text x="100" y="228" fontSize="23">{words(product.name)[0]}</text>
        <text x="100" y="250" fontSize="19">{words(product.name)[1]}</text>
      </g>
      {/* The side seam catches the light */}
      <path d="M36 50h7l-3 220q-9-1-9-12z" fill="#fff" opacity=".18" />
    </svg>
  );
}
