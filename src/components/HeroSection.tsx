import { HERO_IMAGE } from '../data/storeData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBookGrooming: () => void;
}

export function HeroSection({ onBookGrooming }: HeroSectionProps) {
  return (
    <section className="max-w-7xl mx-auto px-page-margin pt-6 pb-section">
      <div className="relative overflow-hidden rounded-xl bg-light-primary min-h-[520px] flex items-center">
        <ResilientImage
          src={HERO_IMAGE.url}
          alt={HERO_IMAGE.alt}
          fallbackIcon="pets"
          darkSurface
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-light-inverse-surface/90 via-light-inverse-surface/65 to-light-inverse-surface/10" />

        <div className="relative z-10 max-w-xl p-8 md:p-12 flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-light-surface-container-lowest/90 text-light-primary px-4 py-1.5 font-label text-label-sm">
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: "'FILL' 1", fontSize: '18px' }}
              aria-hidden="true"
            >
              verified
            </span>
            <span>New Adopter &amp; Everyday Outfitter</span>
          </span>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-inverse-on-surface text-balance">
            Everything for their happiest days
          </h1>

          <p className="font-body text-body-lg text-light-inverse-on-surface/90 text-pretty max-w-prose">
            Thoughtfully vetted nutrition, cozy beds, and gentle neighborhood grooming designed for
            first-time adopters and lifelong companions.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#starter-kits"
              className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-inverse-on-surface whitespace-nowrap shrink-0"
            >
              <span>Shop Starter Kits</span>
            </a>

            <button
              type="button"
              onClick={onBookGrooming}
              className="inline-flex items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface px-6 py-3 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-inverse-on-surface whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Book Grooming</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
