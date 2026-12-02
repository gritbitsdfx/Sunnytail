interface HeaderProps {
  bagCount: number;
  onOpenSearch: () => void;
  onOpenBag: () => void;
}

export function Header({ bagCount, onOpenSearch, onOpenBag }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin h-20 flex items-center justify-between gap-6">
        <a href="#" className="flex items-center gap-2.5 text-light-primary whitespace-nowrap shrink-0">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-primary text-light-on-primary">
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              pets
            </span>
          </span>
          <span className="font-headline text-headline-sm text-light-on-surface tracking-tight">
            Sunnytail Goods
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          <a
            href="#best-sellers"
            className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            Shop
          </a>
          <a
            href="#starter-kits"
            className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            Starter Kits
          </a>
          <a
            href="#grooming"
            className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            Grooming
          </a>
          <a
            href="#our-story"
            className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            Our Story
          </a>
          <a
            href="#reviews"
            className="font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
          >
            Care Guide
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search products"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              search
            </span>
          </button>

          <button
            id="bag-button"
            type="button"
            onClick={onOpenBag}
            aria-label={`Open shopping bag (${bagCount} items)`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              shopping_bag
            </span>
            <span
              id="bag-count"
              className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-light-secondary text-light-on-secondary font-mono text-mono-sm flex items-center justify-center tabular-nums"
            >
              {bagCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
