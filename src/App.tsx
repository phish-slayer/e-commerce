import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CartDialog } from './cart/CartDialog';
import { CartProvider, useCart } from './cart/CartContext';
import { filterNames, findProducts, type FilterName } from './catalogue/filters';
import { ProductDialog } from './catalogue/ProductDialog';
import { ProductTile } from './catalogue/ProductTile';
import { products, type Product } from './catalogue/products';
import { CheckoutDialog } from './checkout/CheckoutDialog';
import { Button } from './ui/Button';

type Open = { dialog: 'product'; product: Product } | { dialog: 'cart' } | { dialog: 'checkout' } | null;

function Shop() {
  const { count } = useCart();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterName>('All');
  const [open, setOpen] = useState<Open>(null);
  const shown = useMemo(() => findProducts(products, filter, query), [filter, query]);
  const close = () => setOpen(null);

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-10">
      <header className="flex items-center justify-between py-6">
        <p className="text-2xl font-bold tracking-tight">Ember &amp; Brew</p>
        <Button aria-label={`Cart, ${count} ${count === 1 ? 'bag' : 'bags'}`} onClick={() => setOpen({ dialog: 'cart' })}>
          Cart{count > 0 && ` (${count})`}
        </Button>
      </header>

      <main>
        <h1 className="max-w-4xl pb-8 pt-8 text-5xl font-bold leading-[0.95] tracking-[-0.035em] sm:pt-14 sm:text-7xl lg:text-8xl">
          Six coffees, from light to dark
        </h1>

        <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <fieldset className="-ml-4 flex flex-wrap">
            <legend className="sr-only">Show</legend>
            {filterNames.map((name) => (
              <label key={name} className="cursor-pointer rounded-full px-4 py-2 font-semibold hover:bg-petal has-checked:bg-skin has-checked:text-blossom has-focus-visible:outline-3 has-focus-visible:outline-cherry">
                <input
                  type="radio"
                  name="filter"
                  className="sr-only"
                  checked={filter === name}
                  onChange={() => setFilter(name)}
                />
                {name}
              </label>
            ))}
          </fieldset>
          <label className="flex w-full items-center gap-2 rounded-full bg-white px-4 py-2.5 focus-within:outline-3 focus-within:outline-cherry sm:w-72">
            <Search size={20} aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try “chocolate”"
              aria-label="Search by name, origin or taste"
              className="w-full min-w-0 bg-transparent outline-none placeholder:text-skin/70"
            />
          </label>
        </div>

        <p role="status" className="sr-only">
          {shown.length} {shown.length === 1 ? 'coffee' : 'coffees'} shown
        </p>
        {shown.length > 0 ? (
          <ul className="grid gap-y-16 sm:grid-cols-2 lg:grid-cols-3 [&>li]:px-3 sm:[&>li]:px-0 sm:[&>li>*:not(:first-child)]:mr-8 sm:[&>li>button>span:not(:first-child)]:mr-8">
            {shown.map((product) => (
              <ProductTile key={product.id} product={product} onOpen={() => setOpen({ dialog: 'product', product })} />
            ))}
          </ul>
        ) : (
          <div className="py-10">
            <p className="mb-5 text-2xl">No coffee matches that. Try a taste, such as “honey”, or a country.</p>
            <Button
              look="outline"
              onClick={() => {
                setQuery('');
                setFilter('All');
              }}
            >
              Show all six
            </Button>
          </div>
        )}
      </main>

      <footer className="mt-24 border-t-8 border-petal py-8">
        <p>Ember &amp; Brew is a made-up shop, built to show a storefront. Nothing here is for sale.</p>
      </footer>

      {open?.dialog === 'product' && <ProductDialog product={open.product} onClose={close} />}
      {open?.dialog === 'cart' && <CartDialog onClose={close} onCheckout={() => setOpen({ dialog: 'checkout' })} />}
      {open?.dialog === 'checkout' && <CheckoutDialog onClose={close} />}
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Shop />
    </CartProvider>
  );
}
