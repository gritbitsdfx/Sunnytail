import { GROOMING_SERVICES } from '../data/storeData';
import { GroomingService, PetFilter } from '../types/store';

interface FooterProps {
  onFilterAndScroll: (filter: PetFilter, sectionId: string) => void;
  onSelectGroomingService: (service: GroomingService) => void;
}

export function Footer({ onFilterAndScroll, onSelectGroomingService }: FooterProps) {
  return (
    <footer className="bg-light-surface-container-low border-t border-light-outline-variant mt-section">
      <div className="max-w-7xl mx-auto px-page-margin py-section grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-primary text-light-on-primary">
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: "'FILL' 1", fontSize: '18px' }}
                aria-hidden="true"
              >
                pets
              </span>
            </span>
            <span className="font-headline text-title-lg text-light-on-surface">
              Sunnytail Goods
            </span>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Curated everyday pet gear, clean nutrition, and calm neighborhood grooming.
          </p>
        </div>

        <div>
          <h3 className="font-title text-title-md text-light-on-surface mb-3">Shop</h3>
          <ul className="flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant">
            <li>
              <button
                type="button"
                onClick={() => onFilterAndScroll('dog', 'starter-kits')}
                className="hover:text-light-primary transition-colors cursor-pointer text-left"
              >
                Puppy Starter Kits
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onFilterAndScroll('cat', 'starter-kits')}
                className="hover:text-light-primary transition-colors cursor-pointer text-left"
              >
                Kitten Starter Kits
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onFilterAndScroll('all', 'best-sellers')}
                className="hover:text-light-primary transition-colors cursor-pointer text-left"
              >
                Walks &amp; Gear
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onFilterAndScroll('all', 'best-sellers')}
                className="hover:text-light-primary transition-colors cursor-pointer text-left"
              >
                Treats &amp; Nutrition
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-title text-title-md text-light-on-surface mb-3">Grooming</h3>
          <ul className="flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant">
            {GROOMING_SERVICES.map((service) => (
              <li key={service.id}>
                <button
                  type="button"
                  onClick={() => onSelectGroomingService(service)}
                  className="hover:text-light-primary transition-colors cursor-pointer text-left"
                >
                  {service.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-title text-title-md text-light-on-surface mb-3">Visit Us</h3>
          <p className="font-body text-body-md text-light-on-surface-variant mb-1">
            418 Maplewood Ave, Suite B
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Open Tue–Sun · 9am – 6pm
          </p>
        </div>
      </div>
    </footer>
  );
}
