import { FormEvent, useState } from 'react';
import { COPY, Language, PageRoute, RICE_VARIETIES, VarietyId } from '../data/mekongData';

export interface SubmittedInquiry {
  id: string;
  company: string;
  email: string;
  variety: string;
  incoterm?: string;
  packaging?: string;
  port: string;
  timestamp: string;
}

interface FooterProps {
  currentPage: PageRoute;
  lang: Language;
  selectedFormVariety: string;
  onSelectFormVariety: (val: string) => void;
  onNavigate: (page: PageRoute, variety?: VarietyId) => void;
  onSubmitInquiry: (inquiry: Omit<SubmittedInquiry, 'id' | 'timestamp'>) => SubmittedInquiry;
}

export function Footer({
  currentPage,
  lang,
  selectedFormVariety,
  onSelectFormVariety,
  onNavigate,
  onSubmitInquiry,
}: FooterProps) {
  const t = COPY[lang];
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [port, setPort] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleHomeFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !email.trim()) return;
    const saved = onSubmitInquiry({
      company: company.trim(),
      email: email.trim(),
      variety: selectedFormVariety,
      port: port.trim() || 'Rotterdam',
    });
    setSubmittedRef(saved.id);
    setCompany('');
    setEmail('');
    setPort('');
  };

  const renderRightPanel = () => {
    if (currentPage === 'contact') {
      return null;
    }

    if (currentPage === 'home') {
      return (
        <div className="lg:col-span-6">
          <form
            id="sample-form"
            onSubmit={handleHomeFormSubmit}
            className="rounded-lg bg-surface p-gutter-lg md:p-gutter-xl text-on-surface flex flex-col gap-gutter-md"
          >
            <div className="flex flex-col gap-1">
              <h3 className="font-headline text-headline-sm md:text-headline-md text-on-surface">
                {t.formTitle}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">{t.formSub}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">{t.fieldCompany}</span>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Pacific Grain Imports"
                  className="w-full rounded-DEFAULT border border-outline-variant bg-surface-container-low px-4 py-2.5 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">{t.fieldEmail}</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="procurement@company.com"
                  className="w-full rounded-DEFAULT border border-outline-variant bg-surface-container-low px-4 py-2.5 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">{t.fieldVariety}</span>
                <select
                  id="form-variety-select"
                  value={selectedFormVariety}
                  onChange={(e) => onSelectFormVariety(e.target.value)}
                  className="w-full rounded-DEFAULT border border-outline-variant bg-surface-container-low px-4 py-2.5 font-body text-body-sm text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  {RICE_VARIETIES.map((v) => (
                    <option key={v.id} value={v.formOptionValue}>
                      {v.shortName[lang]}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">{t.fieldPort}</span>
                <input
                  type="text"
                  value={port}
                  onChange={(e) => setPort(e.target.value)}
                  placeholder="Rotterdam / Los Angeles / Jebel Ali"
                  className="w-full rounded-DEFAULT border border-outline-variant bg-surface-container-low px-4 py-2.5 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              {submittedRef && (
                <span
                  role="status"
                  className="font-body text-body-sm text-primary font-medium"
                >
                  {t.formSuccess} ({submittedRef})
                </span>
              )}
              <button
                type="submit"
                className="ml-auto w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-on-primary font-label text-label-lg transition-colors duration-150 ease-out hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
              >
                <span>{t.formSubmit}</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </form>
        </div>
      );
    }

    let ctaTitle: string = t.varFooterCtaTitle;
    let ctaDesc: string = t.varFooterCtaDesc;
    let ctaBtn: string = t.varFooterCtaBtn;

    if (currentPage === 'capabilities') {
      ctaTitle = t.capFooterCtaTitle;
      ctaDesc = t.capFooterCtaDesc;
      ctaBtn = t.capFooterCtaBtn;
    } else if (currentPage === 'packaging') {
      ctaTitle = t.packFooterCtaTitle;
      ctaDesc = t.packFooterCtaDesc;
      ctaBtn = t.packFooterCtaBtn;
    }

    return (
      <div className="lg:col-span-6">
        <div className="rounded-lg bg-surface p-gutter-lg md:p-gutter-xl text-on-surface flex flex-col justify-between gap-gutter-lg h-full">
          <div className="flex flex-col gap-2">
            <h3 className="font-headline text-headline-sm md:text-headline-md text-on-surface">
              {ctaTitle}
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant text-pretty">{ctaDesc}</p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors duration-150 ease-out cursor-pointer"
            >
              <span>{ctaBtn}</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <footer id="contact" className="bg-primary text-on-primary pt-gutter-xl md:pt-section pb-gutter-lg md:pb-gutter-xl">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        {/* Left Column: Brand, Offices & Seaports */}
        <div
          className={`${
            currentPage === 'contact' ? 'lg:col-span-6' : 'lg:col-span-6'
          } flex flex-col justify-between gap-gutter-xl`}
        >
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-DEFAULT bg-accent text-on-accent">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  grass
                </span>
              </span>
              <span className="font-headline text-headline-sm md:text-headline-md text-on-primary">
                MEKONG GRAIN
              </span>
            </div>
            <p className="font-body text-body-sm md:text-body-md text-on-primary/85 max-w-md text-pretty">
              {t.footerDesc}
            </p>
          </div>

          {currentPage !== 'contact' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg border-t border-on-primary/20 pt-gutter-lg">
              <div className="flex flex-col gap-3">
                <span className="font-label text-label-md uppercase tracking-wider text-accent">
                  {t.officeTitle}
                </span>
                <div className="flex flex-col gap-2 font-body text-body-sm text-on-primary/90">
                  <p>
                    <strong className="font-semibold text-on-primary">TP. Hồ Chí Minh:</strong>{' '}
                    {lang === 'vi'
                      ? 'Tầng 14, Tòa nhà Saigon Centre, Quận 1'
                      : '14F, Saigon Centre, District 1'}
                  </p>
                  <p>
                    <strong className="font-semibold text-on-primary">
                      {lang === 'vi' ? 'Cần Thơ (Nhà máy):' : 'Can Tho (Mill):'}
                    </strong>{' '}
                    {lang === 'vi' ? 'KCN Trà Nóc II, Quận Ô Môn' : 'Tra Noc II IP, O Mon District'}
                  </p>
                  <p>
                    <strong className="font-semibold text-on-primary">Rotterdam (EU):</strong> Blaak
                    520, 3011 TA Rotterdam
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <span className="font-label text-label-md uppercase tracking-wider text-accent">
                  {t.portTitle}
                </span>
                <div className="flex flex-col gap-2 font-body text-body-sm text-on-primary/90 tabular-nums">
                  <div className="flex items-center justify-between gap-2 border-b border-on-primary/15 pb-1.5">
                    <span>{lang === 'vi' ? 'Cảng Cát Lái (HCMC)' : 'Cat Lai Port (HCMC)'}</span>
                    <span className="font-label text-label-lg text-accent">18 km</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-b border-on-primary/15 pb-1.5">
                    <span>
                      {lang === 'vi' ? 'Cảng Cái Mép – Thị Vải' : 'Cai Mep – Thi Vai Deep Port'}
                    </span>
                    <span className="font-label text-label-lg text-accent">52 km</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span>{lang === 'vi' ? 'Cảng Cái Cui (Cần Thơ)' : 'Cai Cui Port (Can Tho)'}</span>
                    <span className="font-label text-label-lg text-accent">8 km</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Contact Page uses right 6 cols for Offices + Seaport Distances */}
        {currentPage === 'contact' ? (
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
            <div className="flex flex-col gap-3">
              <span className="font-label text-label-md uppercase tracking-wider text-accent">
                {t.officeTitle}
              </span>
              <div className="flex flex-col gap-2 font-body text-body-sm text-on-primary/90">
                <p>
                  <strong className="font-semibold text-on-primary">TP. Hồ Chí Minh:</strong>{' '}
                  {lang === 'vi'
                    ? 'Tầng 14, Tòa nhà Saigon Centre, Quận 1'
                    : '14F, Saigon Centre, District 1'}
                </p>
                <p>
                  <strong className="font-semibold text-on-primary">
                    {lang === 'vi' ? 'Cần Thơ (Nhà máy):' : 'Can Tho (Mill):'}
                  </strong>{' '}
                  {lang === 'vi' ? 'KCN Trà Nóc II, Quận Ô Môn' : 'Tra Noc II IP, O Mon District'}
                </p>
                <p>
                  <strong className="font-semibold text-on-primary">Rotterdam (EU):</strong> Blaak
                  520, 3011 TA Rotterdam
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <span className="font-label text-label-md uppercase tracking-wider text-accent">
                {t.portTitle}
              </span>
              <div className="flex flex-col gap-2 font-body text-body-sm text-on-primary/90 tabular-nums">
                <div className="flex items-center justify-between gap-2 border-b border-on-primary/15 pb-1.5">
                  <span>{lang === 'vi' ? 'Cảng Cát Lái (HCMC)' : 'Cat Lai Port (HCMC)'}</span>
                  <span className="font-label text-label-lg text-accent">18 km</span>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-on-primary/15 pb-1.5">
                  <span>
                    {lang === 'vi' ? 'Cảng Cái Mép – Thị Vải' : 'Cai Mep – Thi Vai Deep Port'}
                  </span>
                  <span className="font-label text-label-lg text-accent">52 km</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span>{lang === 'vi' ? 'Cảng Cái Cui (Cần Thơ)' : 'Cai Cui Port (Can Tho)'}</span>
                  <span className="font-label text-label-lg text-accent">8 km</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          renderRightPanel()
        )}
      </div>

      {/* Bottom Copyright Bar */}
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin mt-gutter-xl pt-gutter-lg border-t border-on-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-body-sm text-on-primary/75">
        <span>© 2026 Mekong Grain Export Co., Ltd. All rights reserved.</span>
        <span>ISO 22000:2018 • HACCP • VietGAP Certified</span>
      </div>
    </footer>
  );
}
