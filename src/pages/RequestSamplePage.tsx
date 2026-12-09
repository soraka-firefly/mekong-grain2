import { FormEvent, useState } from 'react';
import { COPY, Language, RICE_VARIETIES } from '../data/mekongData';
import { SubmittedInquiry } from '../components/Footer';

interface RequestSamplePageProps {
  lang: Language;
  initialVariety: string;
  recentInquiries: SubmittedInquiry[];
  onSubmitInquiry: (inquiry: Omit<SubmittedInquiry, 'id' | 'timestamp'>) => SubmittedInquiry;
}

export function RequestSamplePage({
  lang,
  initialVariety,
  recentInquiries,
  onSubmitInquiry,
}: RequestSamplePageProps) {
  const t = COPY[lang];
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [variety, setVariety] = useState(initialVariety || 'ST25');
  const [incoterm, setIncoterm] = useState('FOB Cảng Cát Lái / Cái Mép');
  const [packaging, setPackaging] = useState('Túi bán lẻ 1kg');
  const [portVolume, setPortVolume] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !email.trim()) return;
    const saved = onSubmitInquiry({
      company: company.trim(),
      email: email.trim(),
      variety,
      incoterm,
      packaging,
      port: portVolume.trim() || 'Rotterdam — 2 x 20ft FCL',
    });
    setSubmittedRef(saved.id);
    setCompany('');
    setEmail('');
    setPortVolume('');
  };

  return (
    <div className="py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-xl md:gap-section">
      {/* Page Header */}
      <section className="max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-sm md:gap-gutter-md">
        <span className="font-label text-label-md uppercase tracking-wider text-primary">
          {t.rfqPageEyebrow}
        </span>
        <h1 className="font-display text-display-md-mobile md:text-display-md text-on-surface text-balance max-w-3xl">
          {t.rfqPageTitle}
        </h1>
        <p className="font-body text-body-sm md:text-body-md text-on-surface-variant text-pretty max-w-2xl">
          {t.rfqPageDesc}
        </p>
      </section>

      {/* 2-Column RFQ Form + Export Documentation Bento */}
      <section
        id="rfq-form"
        className="max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-start"
      >
        {/* Left: Detailed Sample & RFQ Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-lg bg-surface-container p-gutter-lg md:p-gutter-xl border border-outline-variant flex flex-col gap-gutter-md md:gap-gutter-lg"
        >
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-sm md:text-headline-md text-on-surface">
              {t.rfqFormTitle}
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">{t.rfqFormSub}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">{t.rfqCompany}</span>
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="EuroGrain Trading GmbH"
                className="w-full rounded-DEFAULT border border-outline-variant bg-surface px-4 py-2.5 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">{t.rfqEmail}</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="buyer@eurograin.de"
                className="w-full rounded-DEFAULT border border-outline-variant bg-surface px-4 py-2.5 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">{t.rfqVariety}</span>
              <select
                value={variety}
                onChange={(e) => setVariety(e.target.value)}
                className="w-full rounded-DEFAULT border border-outline-variant bg-surface px-4 py-2.5 font-body text-body-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                {RICE_VARIETIES.map((v) => (
                  <option key={v.id} value={v.formOptionValue}>
                    {v.shortName[lang]}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">{t.rfqIncoterm}</span>
              <select
                value={incoterm}
                onChange={(e) => setIncoterm(e.target.value)}
                className="w-full rounded-DEFAULT border border-outline-variant bg-surface px-4 py-2.5 font-body text-body-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="FOB Cảng Cát Lái / Cái Mép">
                  {lang === 'vi'
                    ? 'FOB Cảng Cát Lái / Cái Mép'
                    : 'FOB Cat Lai / Cai Mep Port'}
                </option>
                <option value="CIF Cảng đích">
                  {lang === 'vi' ? 'CIF Cảng đích' : 'CIF Destination Port'}
                </option>
                <option value="CFR Cảng đích">
                  {lang === 'vi' ? 'CFR Cảng đích' : 'CFR Destination Port'}
                </option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">{t.rfqPackaging}</span>
              <select
                value={packaging}
                onChange={(e) => setPackaging(e.target.value)}
                className="w-full rounded-DEFAULT border border-outline-variant bg-surface px-4 py-2.5 font-body text-body-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="Túi bán lẻ 1kg">{t.pack1Title}</option>
                <option value="Bao PP 25kg">{t.pack2Title}</option>
                <option value="Bao Jumbo 50kg">{t.pack3Title}</option>
                <option value="Private Label OEM">{t.pack4Title}</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">{t.rfqPortVolume}</span>
              <input
                type="text"
                value={portVolume}
                onChange={(e) => setPortVolume(e.target.value)}
                placeholder="Rotterdam — 2 x 20ft FCL"
                className="w-full rounded-DEFAULT border border-outline-variant bg-surface px-4 py-2.5 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            {submittedRef && (
              <span role="status" className="font-body text-body-sm text-primary font-medium">
                {t.rfqSuccessPrefix} {submittedRef}.
              </span>
            )}
            <button
              type="submit"
              className="ml-auto w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150 ease-out cursor-pointer"
            >
              <span>{t.rfqSubmitBtn}</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </form>

        {/* Right: Export Documentation Checklist */}
        <aside className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <article className="rounded-lg bg-primary p-gutter-lg md:p-gutter-xl text-on-primary flex flex-col gap-gutter-md">
            <span className="rounded-full bg-accent px-3 py-1 font-label text-label-sm md:text-label-md text-on-accent w-fit">
              {t.docsBadge}
            </span>
            <h3 className="font-headline text-headline-sm md:text-headline-md text-on-primary">
              {t.docsTitle}
            </h3>
            <ul className="flex flex-col gap-3 font-body text-body-sm text-on-primary/90">
              <li className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-accent text-[18px]" aria-hidden="true">
                  check_circle
                </span>
                <span>Bill of Lading (B/L) &amp; Commercial Invoice</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-accent text-[18px]" aria-hidden="true">
                  check_circle
                </span>
                <span>Certificate of Origin (C/O Form E, EUR.1, EVFTA)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-accent text-[18px]" aria-hidden="true">
                  check_circle
                </span>
                <span>Phytosanitary &amp; Fumigation Certificate</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-accent text-[18px]" aria-hidden="true">
                  check_circle
                </span>
                <span>SGS / Vinacontrol Weight &amp; Quality Certificate</span>
              </li>
            </ul>
          </article>

          {recentInquiries.length > 0 && (
            <article className="rounded-lg bg-surface-container p-gutter-lg border border-outline-variant flex flex-col gap-3">
              <h3 className="font-headline text-headline-sm text-on-surface">{t.recentRfqTitle}</h3>
              <div className="flex flex-col gap-2">
                {recentInquiries.slice(0, 3).map((inq) => (
                  <div
                    key={inq.id}
                    className="rounded-md bg-surface p-3 border border-outline-variant flex flex-col gap-1 text-xs tabular-nums"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-on-surface">{inq.company}</span>
                      <span className="font-mono text-primary font-semibold">{inq.id}</span>
                    </div>
                    <div className="text-on-surface-variant">
                      {inq.variety} · {inq.port}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          )}
        </aside>
      </section>
    </div>
  );
}
