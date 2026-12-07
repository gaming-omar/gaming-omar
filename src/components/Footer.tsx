import { Globe } from 'lucide-react';
import { TranslationBundle } from '../i18n/translations';
import { AppPage, Language } from '../types/game';
import { InfoModalTopic } from './InfoModal';

interface FooterProps {
  t: TranslationBundle;
  language: Language;
  isSampleMode: boolean;
  onChangeLanguage: (lang: Language) => void;
  onOpenInfo: (topic: Exclude<InfoModalTopic, null>) => void;
  onNavigatePage: (page: AppPage) => void;
  onNavigateHomeSection: (sectionId: string) => void;
}

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
  { code: 'ar', label: 'العربية' },
];

export function Footer({
  t,
  language,
  isSampleMode,
  onChangeLanguage,
  onOpenInfo,
  onNavigatePage,
  onNavigateHomeSection,
}: FooterProps) {
  return (
    <footer className="bg-[#080A0F] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/[0.08] pb-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-white">
              <svg
                width="26"
                height="26"
                viewBox="0 0 28 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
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
            </div>
            <p className="mt-2 text-xs font-medium text-[#1769FF]">
              {t.tagline} · {t.scopeBadge}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#9CA3AF]">
              {t.footer.description}
            </p>
          </div>

          {/* Discovery Links */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold tracking-wide text-white">
              {t.footer.platformHeading}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#9CA3AF]">
              <li>
                <a
                  href="#catalog"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePage('catalog');
                  }}
                  className="transition-colors hover:text-white"
                >
                  {t.nav.catalog}
                </a>
              </li>
              <li>
                <a
                  href="#categories"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePage('categories');
                  }}
                  className="transition-colors hover:text-white"
                >
                  {t.nav.categories}
                </a>
              </li>
              <li>
                <a
                  href="#popular"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHomeSection('popular');
                  }}
                  className="transition-colors hover:text-white"
                >
                  {t.footer.links.popular}
                </a>
              </li>
              <li>
                <a
                  href="#new-releases"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHomeSection('new-releases');
                  }}
                  className="transition-colors hover:text-white"
                >
                  {t.footer.links.newReleases}
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Safety Links */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold tracking-wide text-white">
              {t.footer.legalHeading}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#9CA3AF]">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('about')}
                  className="cursor-pointer text-start transition-colors hover:text-white"
                >
                  {t.footer.links.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('safety')}
                  className="cursor-pointer text-start transition-colors hover:text-white"
                >
                  {t.footer.links.safety}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('distribution')}
                  className="cursor-pointer text-start transition-colors hover:text-white"
                >
                  {t.footer.links.distribution}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo('catalogStatus')}
                  className="cursor-pointer text-start transition-colors hover:text-white"
                >
                  {t.footer.links.catalogStatus}
                </button>
              </li>
            </ul>
          </div>

          {/* Language Selection */}
          <div className="md:col-span-3">
            <h3 className="flex items-center gap-2 text-xs font-semibold tracking-wide text-white">
              <Globe className="h-3.5 w-3.5 text-[#1769FF]" aria-hidden="true" />
              <span>{t.footer.languageHeading}</span>
            </h3>
            <div
              className="mt-3 inline-flex flex-wrap gap-1.5 rounded-2xl border border-white/[0.08] bg-[#0D1017] p-1.5"
              role="group"
              aria-label={t.footer.languageHeading}
            >
              {LANGUAGES.map((item) => {
                const active = language === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => onChangeLanguage(item.code)}
                    aria-pressed={active}
                    className={`min-h-[38px] cursor-pointer whitespace-nowrap rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                      active
                        ? 'bg-[#1769FF] text-white'
                        : 'text-[#9CA3AF] hover:bg-[#121722] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 text-xs text-[#6B7280] sm:flex-row sm:items-center">
          <p>{t.footer.copyright}</p>
          <p className={isSampleMode ? 'text-[#F12B3F]' : ''}>
            {isSampleMode ? t.footer.sampleStatus : t.footer.liveStatus}
          </p>
        </div>
      </div>
    </footer>
  );
}
