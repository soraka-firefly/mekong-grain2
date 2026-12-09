import { CAPABILITY_STEPS, CERTIFICATIONS, COPY, Language, STITCH_IMAGES } from '../data/mekongData';
import { ResilientImage } from '../components/ResilientImage';

interface CapabilitiesPageProps {
  lang: Language;
}

export function CapabilitiesPage({ lang }: CapabilitiesPageProps) {
  const t = COPY[lang];

  return (
    <>
      {/* Page Header & Facility Showcase */}
      <section className="relative w-full overflow-hidden min-h-[360px] md:min-h-[480px] flex items-center py-gutter-xl md:py-section">
        <ResilientImage
          src={STITCH_IMAGES.millingFacility}
          alt={
            lang === 'vi'
              ? 'Nhà máy xay xát và tách màu tự động Mekong Grain'
              : 'Mekong Grain automated milling and optical sorting facility'
          }
          fallbackTitle="Mekong Grain Milling Facility"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/20"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-md">
          <span className="inline-flex w-fit rounded-full bg-accent px-3 py-1 font-label text-label-sm md:text-label-md uppercase tracking-wider text-on-accent">
            {t.capPageEyebrow}
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-on-primary text-balance max-w-3xl">
            {t.capPageTitle}
          </h1>
          <p className="font-body text-body-sm md:text-body-md text-on-primary/90 text-pretty max-w-2xl">
            {t.capPageDesc}
          </p>
        </div>
      </section>

      {/* 4-Step Traceability & Milling Process Bento Grid */}
      <section className="max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-wider text-primary">
            {t.processEyebrow}
          </span>
          <h2 className="font-headline text-headline-md md:text-headline-lg text-on-surface text-balance">
            {t.processTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg items-stretch">
          {CAPABILITY_STEPS.map((item) => (
            <article
              key={item.step}
              className={`flex flex-col justify-between gap-gutter-md rounded-lg p-gutter-lg md:p-gutter-xl ${
                item.highlight
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container border border-outline-variant text-on-surface'
              }`}
            >
              <header className="flex items-center justify-between">
                <span
                  className={`rounded-full px-3 py-1 font-label text-label-sm md:text-label-md tabular-nums ${
                    item.highlight
                      ? 'bg-accent text-on-accent'
                      : 'bg-surface text-primary border border-outline-variant'
                  }`}
                >
                  {t.stepPrefix} {item.step}
                </span>
                <span
                  className={`material-symbols-outlined text-[22px] md:text-[24px] ${
                    item.highlight ? 'text-accent' : 'text-primary'
                  }`}
                  aria-hidden="true"
                >
                  {item.icon}
                </span>
              </header>
              <div className="flex flex-col gap-1.5 md:gap-2">
                <h3
                  className={`font-headline text-headline-sm ${
                    item.highlight ? 'text-on-primary' : 'text-on-surface'
                  }`}
                >
                  {item.title[lang]}
                </h3>
                <p
                  className={`font-body text-body-sm text-pretty ${
                    item.highlight ? 'text-on-primary/85' : 'text-on-surface-variant'
                  }`}
                >
                  {item.desc[lang]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Certifications & Compliance Bento */}
      <section className="max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-wider text-primary">
            {t.certEyebrow}
          </span>
          <h2 className="font-headline text-headline-md md:text-headline-lg text-on-surface text-balance">
            {t.certTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.title}
              className="rounded-lg bg-surface p-gutter-lg md:p-gutter-xl border border-outline-variant flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-accent-container px-3 py-1 font-label text-label-sm md:text-label-md text-on-accent-container">
                  {cert.tag[lang]}
                </span>
                <span className="material-symbols-outlined text-primary text-[22px] md:text-[24px]" aria-hidden="true">
                  {cert.icon}
                </span>
              </div>
              <div className="flex flex-col gap-1.5 md:gap-2">
                <h3 className="font-headline text-headline-sm md:text-headline-md text-on-surface">
                  {cert.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  {cert.desc[lang]}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
