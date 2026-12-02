import { PetFilter, StoreProduct } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface StarterBundlesSectionProps {
  bundles: StoreProduct[];
  petFilter: PetFilter;
  onChangeFilter: (filter: PetFilter) => void;
  onSelectBundle: (bundle: StoreProduct) => void;
}

export function StarterBundlesSection({
  bundles,
  petFilter,
  onChangeFilter,
  onSelectBundle,
}: StarterBundlesSectionProps) {
  const visibleBundles = bundles.filter(
    (b) => petFilter === 'all' || b.petType === 'all' || b.petType === petFilter
  );

  const filterOptions: { value: PetFilter; label: string; showIcon?: boolean }[] = [
    { value: 'all', label: 'All Pets', showIcon: true },
    { value: 'dog', label: 'For Dogs' },
    { value: 'cat', label: 'For Cats' },
  ];

  return (
    <section id="starter-kits" className="max-w-7xl mx-auto px-page-margin py-section">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div className="max-w-xl">
          <h2 className="font-headline text-headline-lg text-light-on-surface mb-2">
            Curated starter bundles
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Everything a new puppy or kitten needs on day one, bundled together at 15% savings.
          </p>
        </div>

        <div role="group" aria-label="Filter by pet type" className="flex flex-wrap items-center gap-3">
          {filterOptions.map((opt) => {
            const isActive = petFilter === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => onChangeFilter(opt.value)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-label text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary'
                    : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                {opt.showIcon && (
                  <span className="material-symbols-outlined" aria-hidden="true">
                    pets
                  </span>
                )}
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {visibleBundles.map((bundle) => (
          <button
            key={bundle.id}
            type="button"
            onClick={() => onSelectBundle(bundle)}
            className="group text-left flex flex-col rounded-lg bg-light-surface-container-low border border-light-outline-variant overflow-hidden transition-transform duration-surface-enter ease-surface-enter hover:-translate-y-0.5 hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-light-surface-container">
              <ResilientImage
                src={bundle.imageUrl}
                alt={bundle.imageAlt}
                fallbackIcon={bundle.fallbackIcon}
                fallbackLabel={bundle.name}
                className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-[1.02]"
              />
            </div>

            <div className="p-6 flex-1 w-full flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  {bundle.savingsBadge && (
                    <span className="inline-flex items-center rounded-full bg-light-secondary-container text-light-on-secondary-container px-3 py-1 font-label text-label-sm">
                      {bundle.savingsBadge}
                    </span>
                  )}
                  <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                    ${bundle.price.toFixed(2)}
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-light-on-surface mb-1">
                  {bundle.name}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {bundle.summary}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant">
                <span className="font-label text-label-lg text-light-primary">
                  {bundle.ctaLabel ?? 'Explore Bundle'}
                </span>
                <span
                  className="material-symbols-outlined text-light-primary transition-transform duration-state-change group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
