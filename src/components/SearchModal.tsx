import { useEffect, useRef, useState } from 'react';
import { PetFilter, StoreProduct } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface SearchModalProps {
  isOpen: boolean;
  products: StoreProduct[];
  onClose: () => void;
  onSelectProduct: (product: StoreProduct) => void;
  onAddToBag: (product: StoreProduct, variant?: string) => void;
}

export function SearchModal({
  isOpen,
  products,
  onClose,
  onSelectProduct,
  onAddToBag,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [petFilter, setPetFilter] = useState<PetFilter>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 50);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.clearTimeout(timer);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const filtered = products.filter((item) => {
    const matchesPet = petFilter === 'all' || item.petType === 'all' || item.petType === petFilter;
    if (!matchesPet) return false;
    if (!trimmed) return true;
    return (
      item.name.toLowerCase().includes(trimmed) ||
      item.category.toLowerCase().includes(trimmed) ||
      item.summary.toLowerCase().includes(trimmed) ||
      item.description.toLowerCase().includes(trimmed)
    );
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-light-inverse-surface/55 backdrop-blur-xs p-4 pt-12 md:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Search Sunnytail Goods"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-xl bg-light-surface border border-light-outline-variant shadow-xl overflow-hidden flex flex-col max-h-[82vh]">
        <div className="p-4 md:p-5 border-b border-light-outline-variant bg-light-surface-container-lowest flex items-center gap-3">
          <span className="material-symbols-outlined text-light-on-surface-variant" aria-hidden="true">
            search
          </span>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search leashes, salmon treats, starter kits, beds..."
            className="flex-1 bg-transparent font-body text-body-lg text-light-on-surface placeholder:text-light-outline focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="px-4 md:px-5 py-3 border-b border-light-outline-variant bg-light-surface-container-low flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="group" aria-label="Filter search by pet">
            {(
              [
                { value: 'all', label: 'All Pets' },
                { value: 'dog', label: 'Dogs' },
                { value: 'cat', label: 'Cats' },
              ] as { value: PetFilter; label: string }[]
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setPetFilter(opt.value)}
                className={`rounded-full px-3.5 py-1 font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  petFilter === opt.value
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
            {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
          </span>
        </div>

        <div className="overflow-y-auto p-4 md:p-5 flex flex-col gap-3">
          {filtered.length === 0 ? (
            <div className="py-10 text-center flex flex-col items-center gap-2">
              <span className="material-symbols-outlined text-light-outline" style={{ fontSize: '32px' }}>
                search_off
              </span>
              <p className="font-title text-title-md text-light-on-surface">
                No matching goods found
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Try searching for &ldquo;salmon&rdquo;, &ldquo;leash&rdquo;, &ldquo;bed&rdquo;, or
                &ldquo;kitten&rdquo;.
              </p>
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-4 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-3 hover:bg-light-surface-container-low transition-colors"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectProduct(item);
                  }}
                  className="flex items-center gap-4 text-left flex-1 min-w-0 cursor-pointer"
                >
                  <div className="w-16 h-16 rounded-md overflow-hidden bg-light-surface-container shrink-0">
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      fallbackIcon={item.fallbackIcon}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-label text-label-sm text-light-secondary">{item.category}</p>
                    <p className="font-title text-title-md text-light-on-surface truncate">
                      {item.name}
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant truncate">
                      {item.summary}
                    </p>
                  </div>
                </button>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                    ${item.price.toFixed(2)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddToBag(item, item.variants[0])}
                    className="rounded-full bg-light-primary text-light-on-primary px-4 py-2 font-label text-label-sm hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Add
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
