import { COPY, Language, PACKAGING_LOADING, STITCH_IMAGES } from '../data/mekongData';
import { ResilientImage } from '../components/ResilientImage';

interface PackagingPageProps {
  lang: Language;
}

export function PackagingPage({ lang }: PackagingPageProps) {
  const t = COPY[lang];

  return (
    <>
      {/* Editorial Header + Packaging Visual */}
      <section className="relative w-full overflow-hidden min-h-[340px] md:min-h-[440px] flex items-center py-gutter-xl md:py-section">
        <ResilientImage
          src={STITCH_IMAGES.packagingRetailOem}
          alt={
            lang === 'vi'
              ? 'Giải pháp bao bì bán lẻ 1kg và bao PP 25kg'
              : '1kg retail pouch and 25kg PP woven export packaging'
          }
          fallbackTitle="Export Packaging & Private Label OEM"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/20"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-md">
          <span className="inline-flex w-fit rounded-full bg-accent px-3 py-1 font-label text-label-sm md:text-label-md uppercase tracking-wider text-on-accent">
            {t.packPageEyebrow}
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-on-primary text-balance max-w-3xl">
            {t.packPageTitle}
          </h1>
          <p className="font-body text-body-sm md:text-body-md text-on-primary text-pretty max-w-2xl">
            {t.packPageDesc}
          </p>
        </div>
      </section>

      {/* Container Loading Reference Bento */}
      <section className="max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col gap-1.5 md:gap-2 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-wider text-primary">
            {t.loadingEyebrow}
          </span>
          <h2 className="font-headline text-headline-md md:text-headline-lg text-on-surface text-balance">
            {t.loadingTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg items-stretch">
          {PACKAGING_LOADING.map((item) => {
            const metricText =
              typeof item.metric === 'string' ? item.metric : item.metric[lang];
            return (
              <article
                key={item.tag}
                className={`rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-3 md:gap-4 ${
                  item.highlight
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container border border-outline-variant text-on-surface'
                }`}
              >
                <header className="flex items-center justify-between">
                  <span
                    className={`font-headline text-headline-sm ${
                      item.highlight ? 'text-on-primary' : 'text-on-surface'
                    }`}
                  >
                    {item.title[lang]}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 font-label text-label-sm md:text-label-md ${
                      item.highlight
                        ? 'bg-accent text-on-accent'
                        : 'bg-surface text-primary border border-outline-variant'
                    }`}
                  >
                    {item.tag}
                  </span>
                </header>
                <div className="flex flex-col gap-0.5 md:gap-1 tabular-nums">
                  <span
                    className={`font-display text-display-md-mobile ${
                      item.highlight ? 'text-on-primary' : 'text-on-surface'
                    }`}
                  >
                    {metricText}
                  </span>
                  <span
                    className={`font-body text-body-sm ${
                      item.highlight ? 'text-on-primary/85' : 'text-on-surface-variant'
                    }`}
                  >
                    {item.note[lang]}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
