import { CoffeeBag } from '../catalogue/CoffeeBag';
import { Button } from '../ui/Button';
import { Dialog } from '../ui/Dialog';
import { formatMoney } from '../ui/money';
import { QuantityPicker } from '../ui/QuantityPicker';
import { useCart } from './CartContext';

export function CartDialog({ onClose, onCheckout }: { onClose: () => void; onCheckout: () => void }) {
  const { lines, total, setQuantity } = useCart();
  return (
    <Dialog title="Your cart" place="side" onClose={onClose}>
      <div className="flex min-h-dvh flex-col p-6">
        <h2 className="mb-6 text-3xl font-bold">Your cart</h2>
        {lines.length === 0 ? (
          <div>
            <p className="mb-5">Nothing here yet. Add a bag and it will wait for you, even if you close the page.</p>
            <Button onClick={onClose}>Choose a coffee</Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y-2 divide-petal">
              {lines.map(({ product, quantity, total: lineTotal }) => (
                <li key={product.id} className="flex gap-4 py-4">
                  <CoffeeBag product={product} className="w-16 shrink-0" />
                  <div className="flex-1">
                    <p className="flex justify-between gap-3 font-semibold">
                      {product.name} <span>{formatMoney(lineTotal)}</span>
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <QuantityPicker
                        of={product.name}
                        quantity={quantity}
                        onChange={(next) => setQuantity(product.id, next)}
                      />
                      <Button look="link" aria-label={`Remove ${product.name}`} onClick={() => setQuantity(product.id, 0)}>
                        Remove
                      </Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="sticky bottom-0 -mx-6 -mb-6 bg-white p-6">
              <p className="mb-4 flex justify-between text-2xl font-bold">
                Total <span>{formatMoney(total)}</span>
              </p>
              <Button className="w-full" onClick={onCheckout}>
                Check out
              </Button>
            </div>
          </>
        )}
      </div>
    </Dialog>
  );
}
