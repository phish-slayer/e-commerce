import { useCart } from '../cart/CartContext';
import { Button } from '../ui/Button';
import { formatMoney } from '../ui/money';
import { CoffeeBag } from './CoffeeBag';
import type { Product } from './products';
import { RoastScale } from './RoastScale';

export function ProductTile({ product, onOpen }: { product: Product; onOpen: () => void }) {
  const { add } = useCart();
  return (
    <li className="group flex flex-col">
      <button type="button" onClick={onOpen} className="flex flex-1 flex-col text-left">
        {/* The bags stand on a shelf that runs along the whole row */}
        <span className="mb-5 block border-b-8 border-petal px-[16%]">
          <CoffeeBag product={product} className="-mb-1 block w-full" />
        </span>
        <span className="text-2xl font-bold leading-tight decoration-cherry decoration-2 underline-offset-4 group-hover:underline">
          {product.name}
        </span>
        <span className="mb-3 mt-1">{product.notes.slice(0, 3).join(', ')}</span>
      </button>
      <RoastScale product={product} />
      <div className="mt-4 flex items-center justify-between gap-3">
        <p>
          <strong className="text-xl">{formatMoney(product.price)}</strong> for {product.weight}
        </p>
        <Button look="outline" aria-label={`Add ${product.name} to the cart`} onClick={() => add(product.id)}>
          Add
        </Button>
      </div>
    </li>
  );
}
