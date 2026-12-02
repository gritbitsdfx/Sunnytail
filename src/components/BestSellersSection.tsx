import { useState } from 'react';
import { PetFilter, StoreProduct } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface BestSellersSectionProps {
  products: StoreProduct[];
  extendedProducts: StoreProduct[];
  petFilter: PetFilter;
  showAllGoods: boolean;
  onToggleShowAll: () => void;
  onAddToBag: (product: StoreProduct, variant?: string) => void;
  onSelectProduct: (product: StoreProduct) => void;
}

export function BestSellersSection({
  products,
  extendedProducts,
  petFilter,
  showAllGoods,
  onToggleShowAll,
  onAddToBag,
  onSelectProduct,
}: BestSellersSectionProps) {
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const combined = showAllGoods ? [...products, ...extendedProducts] : products;
  const visibleProducts = combined.filter(
    (p) => petFilter === 'all' || p.petType === 'all' || p.petType === petFilter
  );

  const handleQuickAdd = (product: StoreProduct) => {
    onAddToBag(product, product.variants[0]);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1000);
  };

  return (
    <section id="best-sellers" className="max-w-7xl mx-auto px-page-margin py-section">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="font-headline text-headline-lg text-light-on-surface mb-2">
            Everyday best-sellers
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Durable gear, clean-ingredient treats, and comfort staples tested by neighborhood pets.
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleShowAll}
          className="font-label text-label-lg text-light-primary hover:underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
        >
          <span>{showAllGoods ? 'Show featured goods' : 'View all goods'}</span>
          <span className="material-symbols-outlined" aria-hidden="true">
            {showAllGoods ? 'expand_less' : 'arrow_forward'}
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {visibleProducts.map((product) => {
          const isAdded = recentlyAddedId === product.id;
          return (
            <article
              key={product.id}
              className="flex flex-col justify-between rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-4 shadow-sm transition-transform duration-surface-enter ease-surface-enter hover:-translate-y-0.5"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="block w-full text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-DEFAULT"
                >
                  <div className="aspect-square w-full overflow-hidden rounded-DEFAULT bg-light-surface-container-low mb-4">
                    <ResilientImage
                      src={product.imageUrl}
                      alt={product.imageAlt}
                      fallbackIcon={product.fallbackIcon}
                      fallbackLabel={product.name}
                      className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-[1.03]"
                    />
                  </div>
                </button>

                <header className="mb-4">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-label text-label-sm text-light-secondary">
                      {product.category}
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="text-left hover:text-light-primary transition-colors cursor-pointer"
                  >
                    <h3 className="font-title text-title-md text-light-on-surface">
                      {product.name}
                    </h3>
                  </button>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {product.summary}
                  </p>
                </header>
              </div>

              <footer className="pt-2">
                <button
                  type="button"
                  onClick={() => handleQuickAdd(product)}
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-full py-2.5 px-4 font-label text-label-lg transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    isAdded
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low text-light-on-surface hover:bg-light-primary hover:text-light-on-primary'
                  }`}
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {isAdded ? 'check' : 'add_shopping_cart'}
                  </span>
                  <span>{isAdded ? 'Added!' : 'Add to Bag'}</span>
                </button>
              </footer>
            </article>
          );
        })}
      </div>
    </section>
  );
}
