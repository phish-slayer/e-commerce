import { Minus, Plus } from 'lucide-react';
import { MAX_QUANTITY } from '../cart/cart';

interface QuantityPickerProps {
  of: string;
  quantity: number;
  min?: number;
  onChange: (quantity: number) => void;
}

export function QuantityPicker({ of, quantity, min = 1, onChange }: QuantityPickerProps) {
  const button = 'rounded-full p-2 hover:bg-petal disabled:opacity-35 disabled:hover:bg-transparent';
  return (
    <div role="group" aria-label={`Bags of ${of}`} className="flex items-center rounded-full border-2 border-petal">
      <button
        type="button"
        aria-label="One fewer"
        className={button}
        disabled={quantity <= min}
        onClick={() => onChange(quantity - 1)}
      >
        <Minus size={18} aria-hidden />
      </button>
      <output className="w-7 text-center font-semibold tabular-nums">{quantity}</output>
      <button
        type="button"
        aria-label="One more"
        className={button}
        disabled={quantity >= MAX_QUANTITY}
        onClick={() => onChange(quantity + 1)}
      >
        <Plus size={18} aria-hidden />
      </button>
    </div>
  );
}
