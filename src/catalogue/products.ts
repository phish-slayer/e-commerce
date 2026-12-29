// Kept in shelf order, from the lightest roast to the darkest
export type Roast = 'Light' | 'Medium' | 'Medium-dark' | 'Dark';
export type Kind = 'Filter' | 'Espresso' | 'Decaf';
export type BagDesign = 'jasmine' | 'moon' | 'apple' | 'sunrise' | 'crema' | 'volcano';

export interface Product {
  id: number;
  name: string;
  origin: string;
  roast: Roast;
  /** 1 is the lightest roast, 5 the darkest */
  roastLevel: number;
  kind: Kind;
  /** In cents, so that totals never pick up rounding errors */
  price: number;
  weight: string;
  description: string;
  notes: string[];
  design: BagDesign;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Ethiopian Yirgacheffe',
    origin: 'Ethiopia',
    roast: 'Light',
    roastLevel: 1,
    kind: 'Filter',
    price: 1850,
    weight: '250 g',
    description:
      'Grown above 1,800 metres in the Yirgacheffe region. Smells of flowers, tastes of stone fruit, and stays light and silky as it cools.',
    notes: ['Jasmine', 'Bergamot', 'Peach', 'Honey'],
    design: 'jasmine',
  },
  {
    id: 6,
    name: 'Swiss Water Decaf',
    origin: 'Mexico',
    roast: 'Medium',
    roastLevel: 2,
    kind: 'Decaf',
    price: 1700,
    weight: '250 g',
    description:
      'Organic Mexican coffee with 99.9% of the caffeine taken out by water alone, with no solvents. Sweet and full enough to drink after dinner.',
    notes: ['Milk chocolate', 'Vanilla', 'Toasted marshmallow', 'Pecan'],
    design: 'moon',
  },
  {
    id: 2,
    name: 'Colombian Supremo',
    origin: 'Colombia',
    roast: 'Medium',
    roastLevel: 3,
    kind: 'Filter',
    price: 1600,
    weight: '250 g',
    description:
      'From small farms in Huila. The roast brings out caramel and keeps the red-apple fruit of the bean, so neither takes over.',
    notes: ['Caramel', 'Red apple', 'Cocoa', 'Walnut'],
    design: 'apple',
  },
  {
    id: 5,
    name: 'Morning Ritual Blend',
    origin: 'Guatemala and Kenya',
    roast: 'Medium',
    roastLevel: 3,
    kind: 'Filter',
    price: 1500,
    weight: '250 g',
    description:
      'Chocolatey Guatemalan Antigua with a share of bright Kenyan AA. Made for the first cup of the day, and forgiving if you brew it half asleep.',
    notes: ['Milk chocolate', 'Orange zest', 'Toasted almond', 'Honey'],
    design: 'sunrise',
  },
  {
    id: 4,
    name: 'Artisan Espresso Blend',
    origin: 'Brazil and Ethiopia',
    roast: 'Medium-dark',
    roastLevel: 4,
    kind: 'Espresso',
    price: 1750,
    weight: '250 g',
    description:
      'Brazilian Santos for depth and natural-process Ethiopian for fruit. Pulls a thick, syrupy shot and holds its own in milk.',
    notes: ['Dark chocolate', 'Dried fig', 'Hazelnut', 'Brown sugar'],
    design: 'crema',
  },
  {
    id: 3,
    name: 'Sumatra Mandheling',
    origin: 'Indonesia',
    roast: 'Dark',
    roastLevel: 5,
    kind: 'Filter',
    price: 1900,
    weight: '250 g',
    description:
      'From the volcanic highlands of Sumatra, hulled while still wet as is the custom there. Earthy and heavy, with a long peppery finish.',
    notes: ['Dark chocolate', 'Cedar', 'Tobacco', 'Black pepper'],
    design: 'volcano',
  },
];
