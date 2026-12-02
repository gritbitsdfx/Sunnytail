import { ADOPTER_REVIEWS } from '../data/storeData';

export function ReviewsSection() {
  return (
    <section id="reviews" className="max-w-7xl mx-auto px-page-margin py-section">
      <div className="mb-8">
        <h2 className="font-headline text-headline-lg text-light-on-surface mb-2">
          Loved by neighborhood pet parents
        </h2>
        <p className="font-body text-body-md text-light-on-surface-variant">
          Rated 4.9 out of 5 across 640+ local adopters and regulars.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {ADOPTER_REVIEWS.map((review) => (
          <article
            key={review.id}
            className="rounded-lg bg-light-surface-container-lowest p-6 shadow-sm border border-light-outline-variant flex flex-col justify-between gap-4"
          >
            <div>
              <div
                className="flex items-center gap-1 text-accent mb-3"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <span
                    key={idx}
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    star
                  </span>
                ))}
              </div>
              <h3 className="font-title text-title-lg text-light-on-surface mb-2">
                {review.title}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {review.body}
              </p>
            </div>
            <p className="font-label text-label-sm text-light-on-surface-variant">
              {review.author}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
