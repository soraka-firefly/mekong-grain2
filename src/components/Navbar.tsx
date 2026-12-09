import { useState } from 'react';
import { COPY, Language, PageRoute } from '../data/mekongData';

interface NavbarProps {
  currentPage: PageRoute;
  lang: Language;
  onNavigate: (page: PageRoute) => void;
  onLanguageChange: (lang: Language) => void;
}

export function Navbar({ currentPage, lang, onNavigate, onLanguageChange }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = COPY[lang];

  const navItems: { route: PageRoute; label: string }[] = [
    { route: 'capabilities', label: t.navCap },
    { route: 'varieties', label: t.navVar },
    { route: 'packaging', label: t.navPack },
    { route: 'contact', label: t.navContact },
  ];

  const handleNavClick = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin h-16 md:h-20 flex items-center justify-between gap-gutter-md">
        {/* Brand Mark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 md:gap-3 shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-sm cursor-pointer"
        >
          <span className="inline-flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-DEFAULT bg-primary text-accent">
            <span className="material-symbols-outlined text-[20px] md:text-[22px]" aria-hidden="true">
              grass
            </span>
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-label-lg md:text-headline-sm text-on-surface tracking-tight font-bold whitespace-nowrap">
              MEKONG GRAIN
            </span>
            <span className="font-label text-label-sm md:text-label-md text-on-surface-variant whitespace-nowrap">
              {t.brandSub}
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav
          aria-label={lang === 'vi' ? 'Điều hướng chính' : 'Primary Navigation'}
          className="hidden lg:flex items-center gap-gutter-xl"
        >
          {navItems.map((item) => {
            const isActive = currentPage === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNavClick(item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ease-out cursor-pointer ${
                  isActive
                    ? 'text-primary border-b-2 border-primary py-1'
                    : 'text-on-surface-variant hover:text-primary py-1'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: VI/EN Switcher + CTA / Mobile Toggle */}
        <div className="flex items-center gap-2 md:gap-3 shrink-0">
          <div
            role="group"
            aria-label={lang === 'vi' ? 'Chọn ngôn ngữ' : 'Select language'}
            className="inline-flex items-center rounded-full bg-surface-container p-0.5 md:p-1 border border-outline-variant"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('vi')}
              aria-pressed={lang === 'vi'}
              className={`rounded-full px-2.5 md:px-3 py-1 font-label text-label-sm md:text-label-md transition-colors duration-150 ease-out cursor-pointer ${
                lang === 'vi'
                  ? 'bg-surface text-on-surface shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              VI
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={lang === 'en'}
              className={`rounded-full px-2.5 md:px-3 py-1 font-label text-label-sm md:text-label-md transition-colors duration-150 ease-out cursor-pointer ${
                lang === 'en'
                  ? 'bg-surface text-on-surface shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-on-primary font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ease-out hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
          >
            {t.ctaSample}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={lang === 'vi' ? 'Mở menu điều hướng' : 'Toggle navigation menu'}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full bg-surface-container border border-outline-variant text-on-surface hover:bg-surface-container-high transition-colors duration-150 ease-out cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label={lang === 'vi' ? 'Điều hướng di động' : 'Mobile navigation'}
          className="lg:hidden border-t border-outline-variant bg-surface px-gutter-md py-gutter-md"
        >
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = currentPage === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-left rounded-DEFAULT px-3 py-2 font-label text-label-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-surface-container text-primary'
                      : 'text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-on-primary font-label text-label-lg hover:bg-primary-hover transition-colors cursor-pointer"
            >
              {t.ctaSample}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
