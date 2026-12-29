import { useState, type ComponentProps, type FormEvent } from 'react';
import { useCart } from '../cart/CartContext';
import { Button } from '../ui/Button';
import { Dialog } from '../ui/Dialog';
import { formatMoney } from '../ui/money';

function Field({ label, className = '', ...input }: { label: string } & ComponentProps<'input'>) {
  return (
    <label className={`block ${className}`}>
      <span className="font-semibold">{label}</span>
      <input
        required
        maxLength={120}
        className="mt-1 w-full rounded-xl border-2 border-petal bg-white px-4 py-2.5 focus:border-cherry"
        {...input}
      />
    </label>
  );
}

const newOrderNumber = () =>
  `EB-${Array.from(crypto.getRandomValues(new Uint8Array(3)), (byte) => byte.toString(16).padStart(2, '0')).join('').toUpperCase()}`;

// A demonstration. It asks for no card details, because there is nowhere safe to send them.
export function CheckoutDialog({ onClose }: { onClose: () => void }) {
  const { lines, total, clear } = useCart();
  const [order, setOrder] = useState<{ number: string; name: string } | null>(null);

  function placeOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setOrder({ number: newOrderNumber(), name: String(form.get('name')) });
    clear();
  }

  if (order) {
    return (
      <Dialog title="Order placed" onClose={onClose}>
        <div className="p-8 sm:p-12" role="status">
          <h2 className="mb-3 pr-10 text-4xl font-bold tracking-tight">Thank you, {order.name}</h2>
          <p className="mb-8 max-w-prose">
            Your demo order is {order.number}. This shop is a demonstration, so nothing was charged and nothing will be
            sent.
          </p>
          <Button onClick={onClose}>Back to the shop</Button>
        </div>
      </Dialog>
    );
  }

  return (
    <Dialog title="Check out" onClose={onClose}>
      <div className="grid md:grid-cols-[3fr_2fr]">
        <form className="grid grid-cols-2 gap-4 p-6 sm:p-10" onSubmit={placeOrder}>
          <h2 className="col-span-2 pr-10 text-4xl font-bold tracking-tight">Where should it go?</h2>
          <Field label="Name" name="name" autoComplete="name" className="col-span-2" />
          <Field label="Email" name="email" type="email" autoComplete="email" className="col-span-2" />
          <Field label="Address" name="address" autoComplete="street-address" className="col-span-2" />
          <Field label="City" name="city" autoComplete="address-level2" />
          <Field label="Postal code" name="postalCode" autoComplete="postal-code" />
          <p className="col-span-2">This shop is a demonstration. No payment is taken, and your details stay on this page.</p>
          <Button type="submit" className="col-span-2">
            Place demo order
          </Button>
        </form>
        <div className="bg-petal p-6 sm:p-10">
          <h3 className="mb-4 text-xl font-bold">Your order</h3>
          <ul className="space-y-2">
            {lines.map(({ product, quantity, total: lineTotal }) => (
              <li key={product.id} className="flex justify-between gap-4">
                <span>
                  {quantity} × {product.name}
                </span>
                {formatMoney(lineTotal)}
              </li>
            ))}
          </ul>
          <p className="mt-5 flex justify-between border-t-2 border-skin pt-4 text-xl font-bold">
            Total <span>{formatMoney(total)}</span>
          </p>
        </div>
      </div>
    </Dialog>
  );
}
