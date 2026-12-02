import { GROOMING_IMAGE, GROOMING_SERVICES } from '../data/storeData';
import { GroomingReservation, GroomingService } from '../types/store';
import { ResilientImage } from './ResilientImage';

interface GroomingSectionProps {
  onReserveSlot: (service?: GroomingService) => void;
  confirmedReservation: GroomingReservation | null;
}

export function GroomingSection({ onReserveSlot, confirmedReservation }: GroomingSectionProps) {
  return (
    <section id="grooming" className="max-w-7xl mx-auto px-page-margin py-section">
      <div className="rounded-xl bg-light-primary-container text-light-on-primary overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-8 md:p-12 flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-light-primary text-light-on-primary-container px-4 py-1.5 font-label text-label-sm">
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }} aria-hidden="true">
              content_cut
            </span>
            <span>Neighborhood Grooming Studio</span>
          </span>

          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-primary text-balance">
            Calm, one-on-one grooming for shy &amp; new pets
          </h2>

          <p className="font-body text-body-lg text-light-on-primary-container text-pretty max-w-prose">
            No noisy kennels or rushed dryers. Our certified stylists use botanical oat shampoos and
            unhurried sessions tailored for puppies, kittens, and sensitive coats.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full pt-2">
            {GROOMING_SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onReserveSlot(service)}
                className="text-left rounded-md bg-light-primary/60 p-4 transition-colors duration-state-change hover:bg-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary cursor-pointer"
              >
                <p className="font-title text-title-md text-light-on-primary">{service.title}</p>
                <p className="font-mono text-mono-sm text-light-on-primary-container tabular-nums">
                  {service.duration} · ${service.price}
                </p>
              </button>
            ))}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onReserveSlot()}
              className="inline-flex items-center justify-center rounded-full bg-light-surface-container-lowest text-light-primary px-6 py-3 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Reserve a Grooming Slot</span>
            </button>

            {confirmedReservation && (
              <p className="font-body text-body-md text-light-on-primary-container">
                Booked: {confirmedReservation.serviceTitle} for {confirmedReservation.petName} (
                {confirmedReservation.date} · {confirmedReservation.timeSlot})
              </p>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 min-h-[320px] lg:h-full">
          <ResilientImage
            src={GROOMING_IMAGE.url}
            alt={GROOMING_IMAGE.alt}
            fallbackIcon="content_cut"
            fallbackLabel="Neighborhood Grooming Studio"
            darkSurface
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
