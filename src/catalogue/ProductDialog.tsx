import { useState } from 'react';
import { useCart } from '../cart/CartContext';
import { Button } from '../ui/Button';
import { Dialog } from '../ui/Dialog';
import { formatMoney } from '../ui/money';
import { QuantityPicker } from '../ui/QuantityPicker';
import { CoffeeBag } from './CoffeeBag';
import type { Product } from './products';
import { RoastScale } from './RoastScale';

export function ProductDialog({ product, onClose }: { product: Product; onClose: () => void }) {
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);

  return (
    <Dialog title={product.name} onClose={onClose}>
      <div className="grid sm:grid-cols-[2fr_3fr]">
        <div className="grid place-items-center bg-petal p-8">
          <CoffeeBag product={product} className="w-32 sm:w-full" />
        </div>
        <div className="flex flex-col gap-5 p-6 sm:p-10">
          <div>
            <h2 className="pr-10 text-4xl font-bold leading-none tracking-tight">{product.name}</h2>
            <p className="mt-2">
              {product.origin}, {product.kind.toLowerCase()}
            </p>
          </div>
          <p className="leading-relaxed">{product.description}</p>
          <p>
            <strong>Tastes of</strong> {product.notes.join(', ').toLowerCase()}
          </p>
          <RoastScale product={product} />
          <div className="mt-auto flex flex-wrap items-center gap-4 pt-3">
            <QuantityPicker of={product.name} quantity={quantity} onChange={setQuantity} />
            <Button
              className="flex-1 whitespace-nowrap"
              onClick={() => {
                add(product.id, quantity);
                onClose();
              }}
            >
              Add for {formatMoney(product.price * quantity)}
            </Button>
          </div>
        </div>
      </div>
    </Dialog>
  );
}
