import { FormEvent, useState } from 'react';
import {
  COPY,
  downloadSpecSheet,
  Language,
  MARITIME_PORTS,
  PageRoute,
  RICE_VARIETIES,
  STITCH_IMAGES,
  VarietyId,
} from '../data/mekongData';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  lang: Language;
  activeTab: VarietyId;
  onSelectTab: (id: VarietyId) => void;
  onRequestSampleForVariety: (formOptionValue: string) => void;
  onNavigate: (page: PageRoute) => void;
}

export function HomePage({
  lang,
  activeTab,
  onSelectTab,
  onRequestSampleForVariety,
}: HomePageProps) {
  const t = COPY[lang];
  const [searchQuery, setSearchQuery] = useState('');
  const [activePortId, setActivePortId] = useState<string | null>(null);

  const jumpToVariety = (varietyId: VarietyId) => {
    onSelectTab(varietyId);
    const section = document.getElementById('varieties');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = searchQuery.toLowerCase().trim();
    if (q.includes('jas')) jumpToVariety('jasmine');
    else if (q.includes('jap') || q.includes('sushi')) jumpToVariety('japonica');
    else if (q.includes('trắng') || q.includes('white') || q.includes('5%'))
      jumpToVariety('whiterice');
    else jumpToVariety('st25');
  };

  const selectedPort = MARITIME_PORTS.find((p) => p.id === activePortId);

  return (
    <>
      {/* Hero Banner Section */}
      <section className="relative w-full overflow-hidden min-h-[calc(100svh-4rem)] md:min-h-[calc(100svh-5rem)] flex items-center justify-center">
        <ResilientImage
          src="/assets/aistudio/30936__1__ba4f7c52.jpg"
          alt={
            lang === 'vi'
              ? 'Thung lũng ruộng lúa xanh mướt bên sườn núi'
              : 'Lush green rice fields in mountain valley'
          }
          fallbackTitle="Mekong Grain Rice Valley"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/35 to-black/60"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl w-full mx-auto px-gutter-md md:px-page-margin py-gutter-xl text-center flex flex-col items-center gap-gutter-md md:gap-gutter-lg">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 md:px-4 py-1 md:py-1.5 font-label text-label-sm md:text-label-md text-on-accent uppercase tracking-wider">
            {t.heroBadge}
          </span>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
            {t.heroTitle}
          </h1>

          <p className="font-body text-body-sm md:text-body-lg text-on-primary/90 max-w-2xl text-pretty">
            {t.heroDesc}
          </p>

          {/* Quick Search & Variety Filter Bar */}
          <form
            onSubmit={handleHeroSearch}
            className="w-full max-w-2xl rounded-lg md:rounded-full bg-surface p-2 flex flex-col md:flex-row items-stretch md:items-center gap-2 border border-outline-variant mt-1 md:mt-2"
          >
            <div className="relative flex-1 flex items-center">
              <span
                className="material-symbols-outlined text-on-surface-variant text-[18px] md:text-[20px] absolute left-3.5 md:left-4 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                id="hero-variety-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                className="w-full rounded-DEFAULT md:rounded-full border-0 bg-surface-container-low md:bg-transparent pl-9 md:pl-11 pr-3 md:pr-4 py-2 md:py-2.5 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-0"
              />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-1.5 px-1">
              <button
                type="button"
                onClick={() => jumpToVariety('st25')}
                className="rounded-full bg-surface-container px-3 md:px-3.5 py-1.5 md:py-2 font-label text-label-sm md:text-label-md text-on-surface hover:bg-primary hover:text-on-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer"
              >
                ST25
              </button>
              <button
                type="button"
                onClick={() => jumpToVariety('jasmine')}
                className="rounded-full bg-surface-container px-3 md:px-3.5 py-1.5 md:py-2 font-label text-label-sm md:text-label-md text-on-surface hover:bg-primary hover:text-on-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer"
              >
                Jasmine
              </button>
              <button
                type="button"
                onClick={() => jumpToVariety('japonica')}
                className="rounded-full bg-surface-container px-3 md:px-3.5 py-1.5 md:py-2 font-label text-label-sm md:text-label-md text-on-surface hover:bg-primary hover:text-on-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer"
              >
                Japonica
              </button>
              <button
                type="button"
                onClick={() => jumpToVariety('whiterice')}
                className="rounded-full bg-surface-container px-3 md:px-3.5 py-1.5 md:py-2 font-label text-label-sm md:text-label-md text-on-surface hover:bg-primary hover:text-on-primary transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.chipWhite}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Company Capability Bento Grid */}
      <section
        id="capabilities"
        className="max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg md:gap-gutter-xl"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-label-md uppercase tracking-wider text-primary">
              {t.capEyebrow}
            </span>
            <h2 className="font-headline text-headline-md md:text-headline-lg text-on-surface text-balance">
              {t.capTitle}
            </h2>
          </div>
          <p className="font-body text-body-sm md:text-body-md text-on-surface-variant max-w-md text-pretty">
            {t.capSub}
          </p>
        </div>

        {/* 5-Card Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md md:gap-gutter-lg items-stretch">
          {/* Bento Card 1 & 2 (2-col side-by-side on mobile, 5+4 cols on desktop) */}
          <div className="md:col-span-9 grid grid-cols-2 md:grid-cols-9 gap-gutter-md md:gap-gutter-lg items-stretch">
            <article className="col-span-1 md:col-span-5 flex flex-col justify-between gap-gutter-md md:gap-gutter-lg rounded-lg bg-surface-container p-gutter-md md:p-gutter-xl border border-outline-variant">
              <header className="flex items-center justify-between gap-2 md:gap-4">
                <span className="font-label text-label-sm md:text-label-md uppercase tracking-wider text-on-surface-variant">
                  {t.bento1Label}
                </span>
                <span className="inline-flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-full bg-surface border border-outline-variant text-primary shrink-0">
                  <span className="material-symbols-outlined text-[18px] md:text-[20px]" aria-hidden="true">
                    warehouse
                  </span>
                </span>
              </header>
              <div className="flex flex-col gap-1 md:gap-2">
                <h3 className="font-display text-headline-md md:text-display-md text-on-surface tabular-nums">
                  {t.bento1Val}
                </h3>
                <p className="font-headline text-label-md md:text-headline-sm text-primary">
                  {t.bento1Unit}
                </p>
                <p className="font-body text-body-sm md:text-body-md text-on-surface-variant text-pretty">
                  {t.bento1Desc}
                </p>
              </div>
            </article>

            <article className="col-span-1 md:col-span-4 flex flex-col justify-between gap-gutter-md md:gap-gutter-lg rounded-lg bg-surface-container p-gutter-md md:p-gutter-xl border border-outline-variant">
              <header className="flex items-center justify-between gap-2 md:gap-4">
                <span className="font-label text-label-sm md:text-label-md uppercase tracking-wider text-on-surface-variant">
                  {t.bento2Label}
                </span>
                <span className="inline-flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-full bg-surface border border-outline-variant text-primary shrink-0">
                  <span className="material-symbols-outlined text-[18px] md:text-[20px]" aria-hidden="true">
                    public
                  </span>
                </span>
              </header>
              <div className="flex flex-col gap-1 md:gap-2">
                <h3 className="font-display text-headline-md md:text-display-md text-on-surface tabular-nums">
                  {t.bento2Val}
                </h3>
                <p className="font-headline text-label-md md:text-headline-sm text-primary">
                  {t.bento2Unit}
                </p>
                <p className="font-body text-body-sm md:text-body-md text-on-surface-variant text-pretty">
                  {t.bento2Desc}
                </p>
              </div>
            </article>
          </div>

          {/* Bento Card 3: ISO 22000 Certification */}
          <article className="md:col-span-3 flex flex-col justify-between gap-gutter-md md:gap-gutter-lg rounded-lg bg-primary p-gutter-lg md:p-gutter-xl text-on-primary">
            <header className="flex items-center justify-between gap-3">
              <span className="rounded-full bg-accent px-3 py-1 font-label text-label-sm md:text-label-md text-on-accent">
                CERTIFIED
              </span>
              <span className="material-symbols-outlined text-accent text-[22px] md:text-[24px]" aria-hidden="true">
                verified
              </span>
            </header>
            <div className="flex flex-col gap-1.5 md:gap-2">
              <h3 className="font-headline text-headline-sm md:text-headline-lg text-on-primary">
                {t.bento3Val}
              </h3>
              <p className="font-body text-body-sm text-on-primary/85 text-pretty">
                {t.bento3Desc}
              </p>
            </div>
          </article>

          {/* Bento Card 4: Global Shipping Routes Map (Wide 7 cols) */}
          <article className="md:col-span-7 flex flex-col justify-between gap-gutter-md rounded-lg bg-surface-container p-gutter-lg md:p-gutter-xl border border-outline-variant overflow-hidden">
            <header className="flex flex-wrap items-center justify-between gap-3 md:gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-md uppercase tracking-wider text-on-surface-variant">
                  {t.bento4Label}
                </span>
                <h3 className="font-headline text-headline-sm md:text-headline-md text-on-surface">
                  {t.bento4Title}
                </h3>
              </div>
              <span className="rounded-full bg-accent-container px-3.5 py-1.5 font-label text-label-sm md:text-label-md text-on-accent-container">
                FOB / CIF / CFR
              </span>
            </header>

            <div className="relative rounded-md bg-primary text-on-primary overflow-hidden min-h-[240px] sm:min-h-[270px] md:min-h-[300px] flex flex-col justify-end">
              <ResilientImage
                src={STITCH_IMAGES.strategicMaritimeMap}
                alt={
                  lang === 'vi'
                    ? 'Bản đồ chiến lược các tuyến vận chuyển gạo đường biển từ Việt Nam đi toàn cầu'
                    : 'Strategic global maritime shipping route map from Vietnam'
                }
                fallbackTitle="Global Maritime Logistics Map"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                aria-hidden="true"
              />

              <div className="relative z-10 p-gutter-md flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {MARITIME_PORTS.map((port) => {
                    const isFocused = activePortId === port.id;
                    return (
                      <button
                        key={port.id}
                        type="button"
                        onClick={() =>
                          setActivePortId((prev) => (prev === port.id ? null : port.id))
                        }
                        aria-pressed={isFocused}
                        className={`rounded-md px-2.5 py-1 font-label text-label-sm transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer ${
                          isFocused
                            ? 'bg-accent text-on-accent'
                            : 'bg-black/55 text-on-primary/90 hover:bg-black/75 border border-white/15'
                        }`}
                      >
                        {port.label}
                      </button>
                    );
                  })}
                </div>

                {selectedPort && (
                  <div className="pt-2 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-xs text-on-primary/95 tabular-nums">
                    <span className="font-semibold text-accent">
                      {selectedPort.label} · {selectedPort.routeNote[lang]}
                    </span>
                    <span>
                      {lang === 'vi' ? 'Thời gian vận chuyển:' : 'Transit:'}{' '}
                      <strong className="text-on-primary">{selectedPort.transitDays[lang]}</strong>
                    </span>
                  </div>
                )}
              </div>
            </div>
          </article>

          {/* Bento Card 5: Editorial Grain Craftsmanship Photo (5 cols) */}
          <article className="relative overflow-hidden md:col-span-5 flex flex-col justify-end min-h-[280px] md:min-h-[320px] rounded-lg p-gutter-lg md:p-gutter-xl">
            <ResilientImage
              src={STITCH_IMAGES.riceSt25Editorial}
              alt={
                lang === 'vi'
                  ? 'Hạt gạo thơm ST25 tuyển chọn'
                  : 'Selected ST25 aromatic rice grains'
              }
              fallbackTitle="ST25 Raw Material Region"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent"
              aria-hidden="true"
            />
            <div className="relative z-10 flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex rounded-full bg-accent px-3 py-1 font-label text-label-sm md:text-label-md uppercase tracking-wider text-on-accent">
                  {t.bento5Label}
                </span>
                <span className="font-label text-label-md text-on-primary/90 tabular-nums">
                  12.500 ha
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-on-primary">{t.bento5Title}</h3>
              <p className="font-body text-body-sm text-on-primary/85 text-pretty">{t.bento5Desc}</p>
            </div>
          </article>
        </div>
      </section>

      {/* Tabbed Product Catalog */}
      <section
        id="varieties"
        className="max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg md:gap-gutter-xl"
      >
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-wider text-primary">
            {t.prodEyebrow}
          </span>
          <h2 className="font-headline text-headline-md md:text-headline-lg text-on-surface text-balance">
            {t.prodTitle}
          </h2>
        </div>

        <div className="flex flex-col gap-gutter-lg">
          <div
            role="tablist"
            aria-label={lang === 'vi' ? 'Danh mục giống gạo' : 'Rice variety catalog'}
            className="inline-flex flex-wrap items-center gap-1.5 md:gap-2 rounded-full bg-surface-container p-1.5 border border-outline-variant w-fit"
          >
            {RICE_VARIETIES.map((variety) => {
              const isSelected = activeTab === variety.id;
              return (
                <button
                  key={variety.id}
                  role="tab"
                  id={`tab-${variety.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${variety.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => onSelectTab(variety.id)}
                  className={`rounded-full px-4 md:px-5 py-2 md:py-2.5 font-label text-label-md md:text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ease-out cursor-pointer ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface'
                  }`}
                >
                  {variety.tabLabel[lang]}
                </button>
              );
            })}
          </div>

          {RICE_VARIETIES.filter((v) => v.id === activeTab).map((variety) => (
            <div
              key={variety.id}
              role="tabpanel"
              id={`panel-${variety.id}`}
              aria-labelledby={`tab-${variety.id}`}
              tabIndex={0}
              className="rounded-lg bg-surface-container p-gutter-lg md:p-gutter-xl border border-outline-variant grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center"
            >
              <div className="lg:col-span-6 flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-accent px-3 py-1 font-label text-label-md text-on-accent">
                    {variety.badge}
                  </span>
                  <span className="font-label text-label-md text-on-surface-variant">
                    {variety.origin[lang]}
                  </span>
                </div>
                <h3 className="font-headline text-headline-md md:text-headline-lg text-on-surface">
                  {variety.title[lang]}
                </h3>
                <p className="font-body text-body-sm md:text-body-md text-on-surface-variant text-pretty">
                  {variety.description[lang]}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      downloadSpecSheet(variety, lang);
                      onRequestSampleForVariety(variety.formOptionValue);
                    }}
                    className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:underline cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      download
                    </span>
                    <span>{t.downloadSpec}</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-2 gap-gutter-sm md:gap-gutter-md">
                <div className="rounded-md bg-surface p-gutter-md md:p-gutter-lg border border-outline-variant flex flex-col gap-1">
                  <span className="font-label text-label-sm md:text-label-md text-on-surface-variant">
                    {t.specBroken}
                  </span>
                  <span className="font-display text-headline-sm md:text-display-md-mobile text-on-surface tabular-nums">
                    {variety.brokenRate}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {variety.brokenNote[lang]}
                  </span>
                </div>
                <div className="rounded-md bg-surface p-gutter-md md:p-gutter-lg border border-outline-variant flex flex-col gap-1">
                  <span className="font-label text-label-sm md:text-label-md text-on-surface-variant">
                    {t.specMoisture}
                  </span>
                  <span className="font-display text-headline-sm md:text-display-md-mobile text-on-surface tabular-nums">
                    {variety.moisture}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {variety.moistureNote[lang]}
                  </span>
                </div>
                <div className="rounded-md bg-surface p-gutter-md md:p-gutter-lg border border-outline-variant flex flex-col gap-1">
                  <span className="font-label text-label-sm md:text-label-md text-on-surface-variant">
                    {t.specLength}
                  </span>
                  <span className="font-display text-headline-sm md:text-display-md-mobile text-on-surface tabular-nums">
                    {variety.grainLength}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {variety.grainLengthNote[lang]}
                  </span>
                </div>
                <div className="rounded-md bg-surface p-gutter-md md:p-gutter-lg border border-outline-variant flex flex-col gap-1">
                  <span className="font-label text-label-sm md:text-label-md text-on-surface-variant">
                    {t.specPurity}
                  </span>
                  <span className="font-display text-headline-sm md:text-display-md-mobile text-on-surface tabular-nums">
                    {variety.purity}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {variety.purityNote[lang]}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Packaging & OEM Options (Full Width Background) */}
      <section id="packaging" className="relative w-full overflow-hidden py-gutter-xl md:py-section">
        <ResilientImage
          src={STITCH_IMAGES.packagingRetailOem}
          alt={
            lang === 'vi'
              ? 'Mẫu bao bì túi bán lẻ 1kg và bao PP xuất khẩu 25kg'
              : '1kg retail pouch and 25kg PP woven export rice packaging'
          }
          fallbackTitle="Export Packaging & OEM"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/40"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg md:gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md max-w-3xl">
            <span className="inline-flex w-fit rounded-full bg-accent px-3 py-1 font-label text-label-md uppercase tracking-wider text-on-accent">
              {t.packEyebrow}
            </span>
            <h2 className="font-headline text-headline-md md:text-headline-lg text-on-primary text-balance">
              {t.packTitle}
            </h2>
            <p className="font-body text-body-sm md:text-body-md text-on-primary text-pretty">
              {t.packSub}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md md:gap-gutter-lg items-stretch">
            <article className="flex flex-col justify-between gap-gutter-md rounded-lg bg-surface p-gutter-lg md:p-gutter-xl border border-outline-variant">
              <header className="flex items-center justify-between gap-2">
                <span className="material-symbols-outlined text-primary text-[26px]" aria-hidden="true">
                  shopping_bag
                </span>
                <span className="rounded-full bg-surface-container px-3 py-1 font-label text-label-md text-on-surface border border-outline-variant">
                  1 kg
                </span>
              </header>
              <div className="flex flex-col gap-2">
                <h3 className="font-headline text-headline-sm text-on-surface">{t.pack1Title}</h3>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  {t.pack1Desc}
                </p>
              </div>
            </article>

            <article className="flex flex-col justify-between gap-gutter-md rounded-lg bg-surface p-gutter-lg md:p-gutter-xl border border-outline-variant">
              <header className="flex items-center justify-between gap-2">
                <span className="material-symbols-outlined text-primary text-[26px]" aria-hidden="true">
                  inventory
                </span>
                <span className="rounded-full bg-surface-container px-3 py-1 font-label text-label-md text-on-surface border border-outline-variant">
                  25 kg
                </span>
              </header>
              <div className="flex flex-col gap-2">
                <h3 className="font-headline text-headline-sm text-on-surface">{t.pack2Title}</h3>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  {t.pack2Desc}
                </p>
              </div>
            </article>

            <article className="flex flex-col justify-between gap-gutter-md rounded-lg bg-surface p-gutter-lg md:p-gutter-xl border border-outline-variant">
              <header className="flex items-center justify-between gap-2">
                <span className="material-symbols-outlined text-primary text-[26px]" aria-hidden="true">
                  local_shipping
                </span>
                <span className="rounded-full bg-surface-container px-3 py-1 font-label text-label-md text-on-surface border border-outline-variant">
                  50 kg
                </span>
              </header>
              <div className="flex flex-col gap-2">
                <h3 className="font-headline text-headline-sm text-on-surface">{t.pack3Title}</h3>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  {t.pack3Desc}
                </p>
              </div>
            </article>

            <article className="flex flex-col justify-between gap-gutter-md rounded-lg bg-primary p-gutter-lg md:p-gutter-xl text-on-primary border border-on-primary/20">
              <header className="flex items-center justify-between gap-2">
                <span className="material-symbols-outlined text-accent text-[26px]" aria-hidden="true">
                  design_services
                </span>
                <span className="rounded-full bg-accent px-3 py-1 font-label text-label-md text-on-accent">
                  OEM
                </span>
              </header>
              <div className="flex flex-col gap-2">
                <h3 className="font-headline text-headline-sm text-on-primary">{t.pack4Title}</h3>
                <p className="font-body text-body-sm text-on-primary/85 text-pretty">
                  {t.pack4Desc}
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
