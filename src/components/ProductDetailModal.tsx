import { useEffect, useState } from 'react';
import { StoreProduct } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: StoreProduct | null;
  onClose: () => void;
  onAddToBag: (product: StoreProduct, variant: string, quantity: number) => void;
}

export function ProductDetailModal({ product, onClose, onAddToBag }: ProductDetailModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0] ?? 'Standard');
      setQuantity(1);
      setJustAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToBag(product, selectedVariant, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-inverse-surface/55 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl rounded-xl bg-light-surface border border-light-outline-variant shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 max-h-[90vh]">
        <div className="md:col-span-5 bg-light-surface-container-low min-h-[240px]">
          <ResilientImage
            src={product.imageUrl}
            alt={product.imageAlt}
            fallbackIcon={product.fallbackIcon}
            fallbackLabel={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between gap-6 overflow-y-auto">
          <div>
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-label text-label-sm text-light-secondary">
                  {product.category}
                </span>
                {product.savingsBadge && (
                  <span className="inline-flex items-center rounded-full bg-light-secondary-container text-light-on-secondary-container px-2.5 py-0.5 font-label text-label-sm">
                    {product.savingsBadge}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="flex items-baseline justify-between gap-4 mb-3">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                {product.name}
              </h2>
              <span className="font-mono text-title-lg text-light-primary tabular-nums shrink-0">
                ${product.price.toFixed(2)}
              </span>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant text-pretty mb-5">
              {product.description}
            </p>

            {product.includedItems && product.includedItems.length > 0 && (
              <div className="mb-5 rounded-lg bg-light-surface-container-low border border-light-outline-variant p-4">
                <p className="font-title text-title-md text-light-on-surface mb-2">
                  What&apos;s included in this bundle
                </p>
                <ul className="flex flex-col gap-1.5">
                  {product.includedItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 font-body text-body-md text-light-on-surface-variant"
                    >
                      <span
                        className="material-symbols-outlined text-light-primary shrink-0 mt-0.5"
                        style={{ fontSize: '16px' }}
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mb-5">
              <p className="font-label text-label-sm text-light-on-surface-variant mb-2">
                Select option
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const active = selectedVariant === variant;
                  return (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`rounded-full px-3.5 py-1.5 font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-light-primary text-light-on-primary'
                          : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                      }`}
                    >
                      {variant}
                    </button>
                  );
                })}
              </div>
            </div>

            <ul className="flex flex-col gap-1.5 border-t border-light-outline-variant pt-4">
              {product.details.map((detail) => (
                <li
                  key={detail}
                  className="flex items-center gap-2 font-body text-body-md text-light-on-surface-variant"
                >
                  <span
                    className="material-symbols-outlined text-light-primary"
                    style={{ fontSize: '16px' }}
                    aria-hidden="true"
                  >
                    verified
                  </span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-light-outline-variant">
            <div className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-2 py-1">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
              >
                -
              </button>
              <span className="w-8 text-center font-mono text-mono-sm tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => q + 1)}
                className="w-8 h-8 rounded-full inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                {justAdded ? 'check' : 'add_shopping_cart'}
              </span>
              <span>
                {justAdded
                  ? 'Added to Bag'
                  : `Add to Bag · $${(product.price * quantity).toFixed(2)}`}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
