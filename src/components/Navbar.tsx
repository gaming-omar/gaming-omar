import { Menu, Search, X } from 'lucide-react';
import { useState } from 'react';
import { TranslationBundle } from '../i18n/translations';
import { AppPage } from '../types/game';

interface NavbarProps {
  t: TranslationBundle;
  activePage: AppPage;
  onNavigatePage: (page: AppPage) => void;
  onNavigateHomeSection: (sectionId: string) => void;
  onExploreClick: () => void;
}

export function Navbar({
  t,
  activePage,
  onNavigatePage,
  onNavigateHomeSection,
  onExploreClick,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: {
    id: string;
    href: string;
    label: string;
    isActive: boolean;
    onClick: () => void;
  }[] = [
    {
      id: 'home',
      href: '#home',
      label: t.nav.home,
      isActive: activePage === 'home',
      onClick: () => onNavigatePage('home'),
    },
    {
      id: 'catalog',
      href: '#catalog',
      label: t.nav.catalog,
      isActive: activePage === 'catalog',
      onClick: () => onNavigatePage('catalog'),
    },
    {
      id: 'categories',
      href: '#categories',
      label: t.nav.categories,
      isActive: activePage === 'categories',
      onClick: () => onNavigatePage('categories'),
    },
    {
      id: 'popular',
      href: '#popular',
      label: t.nav.popular,
      isActive: false,
      onClick: () => onNavigateHomeSection('popular'),
    },
    {
      id: 'new-releases',
      href: '#new-releases',
      label: t.nav.newReleases,
      isActive: false,
      onClick: () => onNavigateHomeSection('new-releases'),
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#080A0F]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigatePage('home');
            setMobileOpen(false);
          }}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-base font-bold tracking-tight text-white sm:text-lg"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="28" height="28" rx="8" fill="#121722" />
            <rect
              x="0.75"
              y="0.75"
              width="26.5"
              height="26.5"
              rx="7.25"
              stroke="#1769FF"
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
            <path
              d="M8.5 14C8.5 10.9624 10.9624 8.5 14 8.5C16.22 8.5 18.132 9.814 19.001 11.707H14.5V15.5H19.3C18.698 17.801 16.551 19.5 14 19.5C10.9624 19.5 8.5 17.0376 8.5 14Z"
              fill="#FFFFFF"
            />
            <circle cx="20" cy="9" r="2.2" fill="#F12B3F" />
          </svg>
          <span>{t.brandName}</span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-current={item.isActive ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                item.onClick();
              }}
              className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 ${
                item.isActive
                  ? 'text-white'
                  : 'text-[#9CA3AF] hover:text-white'
              }`}
            >
              <span>{item.label}</span>
              {item.isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-[#1769FF]"
                />
              )}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onExploreClick();
            }}
            className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl bg-[#1769FF] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#2E78FF]"
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.nav.browseAction}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.modal.close : 'Menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#0D1017] text-white transition-colors hover:border-white/25 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/[0.08] bg-[#0B0E15] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                aria-current={item.isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  item.onClick();
                }}
                className={`flex min-h-[44px] items-center justify-between rounded-xl px-3 text-sm font-medium transition-colors ${
                  item.isActive
                    ? 'bg-[#1769FF]/15 text-white'
                    : 'text-[#D1D5DB] hover:bg-[#121722] hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {item.isActive && (
                  <span className="h-2 w-2 rounded-full bg-[#1769FF]" aria-hidden="true" />
                )}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
