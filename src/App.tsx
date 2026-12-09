import { useEffect, useState } from 'react';
import { Footer, SubmittedInquiry } from './components/Footer';
import { Navbar } from './components/Navbar';
import { Language, PageRoute, VarietyId } from './data/mekongData';
import { CapabilitiesPage } from './pages/CapabilitiesPage';
import { HomePage } from './pages/HomePage';
import { PackagingPage } from './pages/PackagingPage';
import { RequestSamplePage } from './pages/RequestSamplePage';
import { VarietiesPage } from './pages/VarietiesPage';

const STORAGE_RFQ_KEY = 'mekong_grain_rfqs_v1';
const STORAGE_LANG_KEY = 'mekong_grain_lang_v1';

const PAGE_TITLES: Record<PageRoute, Record<Language, string>> = {
  home: {
    vi: 'Mekong Grain — Xuất Khẩu Lúa Gạo Việt Nam',
    en: 'Mekong Grain — Vietnam Rice Export',
  },
  capabilities: {
    vi: 'Năng lực & Chứng nhận — Mekong Grain',
    en: 'Capabilities & Quality — Mekong Grain',
  },
  varieties: {
    vi: 'Danh mục Giống gạo — Mekong Grain',
    en: 'Rice Varieties — Mekong Grain',
  },
  packaging: {
    vi: 'Đóng gói & Gia công OEM — Mekong Grain',
    en: 'Packaging & OEM — Mekong Grain',
  },
  contact: {
    vi: 'Nhận mẫu thử & Báo giá B2B — Mekong Grain',
    en: 'Request Sample & Quote — Mekong Grain',
  },
};

function parseRouteFromHash(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'capabilities') return 'capabilities';
  if (hash === 'varieties') return 'varieties';
  if (hash === 'packaging') return 'packaging';
  if (hash === 'contact') return 'contact';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => parseRouteFromHash());
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      return saved === 'en' ? 'en' : 'vi';
    } catch {
      return 'vi';
    }
  });
  const [activeTab, setActiveTab] = useState<VarietyId>('st25');
  const [selectedFormVariety, setSelectedFormVariety] = useState<string>('ST25');
  const [recentInquiries, setRecentInquiries] = useState<SubmittedInquiry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_RFQ_KEY);
      return raw ? (JSON.parse(raw) as SubmittedInquiry[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parseRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = PAGE_TITLES[currentPage][lang];
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // ignore storage quota errors
    }
  }, [lang, currentPage]);

  const navigate = (page: PageRoute) => {
    setCurrentPage(page);
    const nextHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitInquiry = (
    inquiry: Omit<SubmittedInquiry, 'id' | 'timestamp'>
  ): SubmittedInquiry => {
    const randomNum = 800 + Math.floor(Math.random() * 199);
    const created: SubmittedInquiry = {
      ...inquiry,
      id: `MG-2026-${randomNum}`,
      timestamp: new Date().toISOString(),
    };
    setRecentInquiries((prev) => {
      const next = [created, ...prev].slice(0, 10);
      try {
        localStorage.setItem(STORAGE_RFQ_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
    return created;
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar
        currentPage={currentPage}
        lang={lang}
        onNavigate={navigate}
        onLanguageChange={setLang}
      />

      <main
        id="top"
        className={`flex-1 flex flex-col ${
          currentPage === 'contact' ? '' : 'gap-gutter-xl md:gap-section pb-gutter-xl md:pb-section'
        }`}
      >
        {currentPage === 'home' && (
          <HomePage
            lang={lang}
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            onRequestSampleForVariety={(val) => setSelectedFormVariety(val)}
            onNavigate={navigate}
          />
        )}
        {currentPage === 'capabilities' && <CapabilitiesPage lang={lang} />}
        {currentPage === 'varieties' && (
          <VarietiesPage
            lang={lang}
            onSelectForSample={(val) => {
              setSelectedFormVariety(val);
              navigate('contact');
            }}
          />
        )}
        {currentPage === 'packaging' && <PackagingPage lang={lang} />}
        {currentPage === 'contact' && (
          <RequestSamplePage
            lang={lang}
            initialVariety={selectedFormVariety}
            recentInquiries={recentInquiries}
            onSubmitInquiry={handleSubmitInquiry}
          />
        )}
      </main>

      <Footer
        currentPage={currentPage}
        lang={lang}
        selectedFormVariety={selectedFormVariety}
        onSelectFormVariety={setSelectedFormVariety}
        onNavigate={(page) => navigate(page)}
        onSubmitInquiry={handleSubmitInquiry}
      />
    </div>
  );
}
