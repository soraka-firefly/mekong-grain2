import { COPY, downloadSpecSheet, Language, RICE_VARIETIES, STITCH_IMAGES } from '../data/mekongData';
import { ResilientImage } from '../components/ResilientImage';

interface VarietiesPageProps {
  lang: Language;
  onSelectForSample: (varietyFormValue: string) => void;
}

export function VarietiesPage({ lang, onSelectForSample }: VarietiesPageProps) {
  const t = COPY[lang];

  return (
    <>
      {/* Editorial Header + Trio Visual */}
      <section className="relative w-full overflow-hidden min-h-[340px] md:min-h-[440px] flex items-center py-gutter-xl md:py-section">
        <ResilientImage
          src={STITCH_IMAGES.riceVarietiesTrio}
          alt={
            lang === 'vi'
              ? 'Ba loại gạo ST25, Jasmine và Japonica'
              : 'Trio of ST25, Jasmine, and Japonica Vietnamese rice varieties'
          }
          fallbackTitle="Export Rice Varieties"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/25"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-md">
          <span className="inline-flex w-fit rounded-full bg-accent px-3 py-1 font-label text-label-sm md:text-label-md uppercase tracking-wider text-on-accent">
            {t.varPageEyebrow}
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-on-primary text-balance max-w-3xl">
            {t.varPageTitle}
          </h1>
          <p className="font-body text-body-sm md:text-body-md text-on-primary text-pretty max-w-2xl">
            {t.varPageDesc}
          </p>
        </div>
      </section>

      {/* Technical Specification Comparison Table (Desktop) + Cards (Mobile) */}
      <section className="max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-md md:gap-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-headline text-headline-md md:text-headline-lg text-on-surface">
            {t.matrixTitle}
          </h2>
          <button
            type="button"
            onClick={() => downloadSpecSheet(undefined, lang)}
            className="inline-flex items-center gap-2 font-label text-label-md md:text-label-lg text-primary hover:underline cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px] md:text-[20px]" aria-hidden="true">
              download
            </span>
            <span>{t.downloadAllSpec}</span>
          </button>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto rounded-lg border border-outline-variant bg-surface">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container border-b border-outline-variant">
                <th className="px-gutter-lg py-4 font-label text-label-md uppercase tracking-wider text-on-surface-variant">
                  {t.thVariety}
                </th>
                <th className="px-gutter-lg py-4 font-label text-label-md uppercase tracking-wider text-on-surface-variant">
                  {t.thBroken}
                </th>
                <th className="px-gutter-lg py-4 font-label text-label-md uppercase tracking-wider text-on-surface-variant">
                  {t.thMoisture}
                </th>
                <th className="px-gutter-lg py-4 font-label text-label-md uppercase tracking-wider text-on-surface-variant">
                  {t.thLength}
                </th>
                <th className="px-gutter-lg py-4 font-label text-label-md uppercase tracking-wider text-on-surface-variant">
                  {t.thPurity}
                </th>
                <th className="px-gutter-lg py-4 font-label text-label-md uppercase tracking-wider text-on-surface-variant">
                  {t.thMoq}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant font-body text-body-sm tabular-nums">
              {RICE_VARIETIES.map((v) => (
                <tr
                  key={v.id}
                  onClick={() => onSelectForSample(v.formOptionValue)}
                  className="hover:bg-surface-container-low transition-colors cursor-pointer"
                >
                  <td className="px-gutter-lg py-4">
                    <div className="flex flex-col">
                      <span className="font-headline text-headline-sm text-on-surface">
                        {v.shortName[lang]}
                      </span>
                      <span className="text-on-surface-variant">{v.originShort}</span>
                    </div>
                  </td>
                  <td className="px-gutter-lg py-4 text-on-surface">{v.brokenRate}</td>
                  <td className="px-gutter-lg py-4 text-on-surface">{v.moisture}</td>
                  <td className="px-gutter-lg py-4 text-on-surface">{v.grainLength}</td>
                  <td className="px-gutter-lg py-4 text-on-surface">{v.purity}</td>
                  <td className="px-gutter-lg py-4 text-on-surface">{v.moq}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Lab Spec Cards */}
        <div className="flex flex-col gap-gutter-md md:hidden">
          {RICE_VARIETIES.map((v) => (
            <article
              key={v.id}
              onClick={() => onSelectForSample(v.formOptionValue)}
              className="rounded-lg border border-outline-variant bg-surface-container p-gutter-lg flex flex-col gap-gutter-md cursor-pointer"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-col">
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    {v.shortName[lang]}
                  </h3>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {v.originShort}
                  </span>
                </div>
                <span className="rounded-full bg-surface px-2.5 py-1 font-label text-label-sm text-primary border border-outline-variant shrink-0">
                  {v.moq}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-gutter-sm tabular-nums">
                <div className="rounded-md bg-surface p-gutter-sm border border-outline-variant flex flex-col">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    {t.thBroken}
                  </span>
                  <span className="font-headline text-headline-sm text-on-surface">
                    {v.brokenRate}
                  </span>
                </div>
                <div className="rounded-md bg-surface p-gutter-sm border border-outline-variant flex flex-col">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    {t.thMoisture}
                  </span>
                  <span className="font-headline text-headline-sm text-on-surface">
                    {v.moisture}
                  </span>
                </div>
                <div className="rounded-md bg-surface p-gutter-sm border border-outline-variant flex flex-col">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    {t.thLength}
                  </span>
                  <span className="font-headline text-headline-sm text-on-surface">
                    {v.grainLength}
                  </span>
                </div>
                <div className="rounded-md bg-surface p-gutter-sm border border-outline-variant flex flex-col">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    {t.thPurity}
                  </span>
                  <span className="font-headline text-headline-sm text-on-surface">{v.purity}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
