import { STORY_IMAGE } from '../data/storeData';
import { ResilientImage } from './ResilientImage';

export function OurStorySection() {
  return (
    <section id="our-story" className="max-w-7xl mx-auto px-page-margin py-section">
      <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-light-surface-container">
            <ResilientImage
              src={STORY_IMAGE.url}
              alt={STORY_IMAGE.alt}
              fallbackIcon="storefront"
              fallbackLabel="Sunnytail Goods Maplewood"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col items-start gap-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-light-surface-variant text-light-on-surface-variant px-4 py-1.5 font-label text-label-sm">
            <span
              className="material-symbols-outlined text-light-primary"
              style={{ fontSize: '18px' }}
              aria-hidden="true"
            >
              favorite
            </span>
            <span>About Us &amp; Our Story</span>
          </span>

          <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
            Started with one rescue pup and a promise
          </h2>

          <div className="flex flex-col gap-3 max-w-prose">
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Sunnytail Goods began in 2021 when founders Claire and Mateo brought home Barnaby, a
              shy rescue retriever who was overwhelmed by crowded big-box pet aisles and noisy
              grooming rooms.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              We opened our Maplewood shop to make those first weeks home calmer—curating vet-checked
              nutrition, durable everyday gear, and unhurried one-on-one grooming under one roof.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 w-full pt-4 border-t border-light-outline-variant">
            <div>
              <p className="font-headline text-headline-sm text-light-primary tabular-nums">2021</p>
              <p className="font-label text-label-sm text-light-on-surface-variant">
                Founded in Maplewood
              </p>
            </div>
            <div>
              <p className="font-headline text-headline-sm text-light-primary tabular-nums">100%</p>
              <p className="font-label text-label-sm text-light-on-surface-variant">
                Vet-vetted ingredients
              </p>
            </div>
            <div>
              <p className="font-headline text-headline-sm text-light-primary tabular-nums">40+</p>
              <p className="font-label text-label-sm text-light-on-surface-variant">
                Local rescue partners
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
