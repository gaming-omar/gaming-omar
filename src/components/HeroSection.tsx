import { AlertTriangle, ArrowLeft, ArrowRight, Database, Download, Search, Star, X } from 'lucide-react';
import { RefObject } from 'react';
import { TranslationBundle } from '../i18n/translations';
import { Language, ModListItem } from '../types/game';
import { GameCoverArt } from './GameCoverArt';

interface HeroSectionProps {
  t: TranslationBundle;
  language: Language;
  featuredGame: ModListItem | null;
  totalLoaded: number;
  isLoading: boolean;
  isSampleMode: boolean;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
  searchInputRef: RefObject<HTMLInputElement | null>;
  onSelectGame: (game: ModListItem) => void;
}

export function HeroSection({
  t,
  language,
  featuredGame,
  totalLoaded,
  isLoading,
  isSampleMode,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  searchInputRef,
  onSelectGame,
}: HeroSectionProps) {
  const isRtl = language === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section id="top" className="border-b border-white/[0.08] bg-[#080A0F] py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Value Proposition + Search Interface */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#9CA3AF]">
                {t.hero.kicker}
              </p>

              <h1
                className="mt-3 text-balance font-bold tracking-tight text-white"
                style={{ fontSize: 'clamp(2.15rem, 3.8vw, 3.35rem)', lineHeight: 1.1 }}
              >
                {t.hero.headline}
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#9CA3AF]">
                {t.hero.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#popular"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl bg-[#1769FF] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#2E78FF]"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href="#categories"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-[#0D1017] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#F12B3F]/60 hover:bg-[#121722]"
                >
                  <span>{t.hero.secondaryCta}</span>
                </a>
              </div>
            </div>

            {/* Functional Search Interface */}
            <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#0D1017] p-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onSearchSubmit();
                }}
                className="flex flex-col gap-2 sm:flex-row sm:items-center"
                role="search"
              >
                <div className="relative flex-1">
                  <Search
                    className={`pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF] ${
                      isRtl ? 'right-3.5' : 'left-3.5'
                    }`}
                    aria-hidden="true"
                  />
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder={t.hero.searchPlaceholder}
                    aria-label={t.hero.searchPlaceholder}
                    className={`min-h-[44px] w-full rounded-xl border border-white/[0.08] bg-[#080A0F] py-2.5 text-sm text-white placeholder-[#6B7280] transition-colors focus:border-[#1769FF] focus:outline-none ${
                      isRtl ? 'pr-10 pl-10' : 'pl-10 pr-10'
                    }`}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => onSearchChange('')}
                      aria-label={t.hero.clearSearch}
                      className={`absolute top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-[#9CA3AF] hover:bg-white/10 hover:text-white ${
                        isRtl ? 'left-2' : 'right-2'
                      }`}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-xl bg-[#1769FF] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#2E78FF]"
                >
                  {t.hero.searchButton}
                </button>
              </form>

              <p className="mt-2.5 flex items-center gap-2 px-1 text-xs leading-relaxed text-[#9CA3AF]">
                {isSampleMode ? (
                  <>
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#F12B3F]" aria-hidden="true" />
                    <span className="text-[#F12B3F]">{t.hero.sampleModeWarning}</span>
                  </>
                ) : (
                  <>
                    <Database className="h-3.5 w-3.5 shrink-0 text-[#1769FF]" aria-hidden="true" />
                    <span className="tabular-nums">
                      {isLoading
                        ? `${t.hero.loadingCatalog} (${totalLoaded})`
                        : `${t.hero.liveCatalogPrefix} ${totalLoaded.toLocaleString()}`}
                    </span>
                  </>
                )}
              </p>
            </div>
          </div>

          {/* Right Column: Spotlight Featured Android Game Card */}
          <div className="lg:col-span-6">
            {featuredGame ? (
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D1017]">
                <div className="relative flex-1 overflow-hidden">
                  <GameCoverArt
                    title={featuredGame.title}
                    genre={featuredGame.genre}
                    imageUrl={featuredGame.image_url}
                    fallbackAccent="blue"
                    aspectClass="aspect-[16/9] lg:h-full lg:aspect-auto"
                    className="h-full w-full"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A0F] via-[#080A0F]/45 to-transparent"
                    aria-hidden="true"
                  />
                </div>

                <div className="relative border-t border-white/[0.08] bg-[#0D1017] p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9CA3AF]">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-[#F12B3F]">
                        {t.hero.featuredTag}
                      </span>
                      {featuredGame.genre && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="capitalize">{featuredGame.genre}</span>
                        </>
                      )}
                      {featuredGame.game_version && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{featuredGame.game_version}</span>
                        </>
                      )}
                      {featuredGame.file_size && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{featuredGame.file_size}</span>
                        </>
                      )}
                    </div>

                    <div className="flex items-center gap-3 tabular-nums">
                      {typeof featuredGame.rating_avg === 'number' && (
                        <div className="flex items-center gap-1 font-medium text-white">
                          <Star className="h-3.5 w-3.5 fill-[#1769FF] text-[#1769FF]" aria-hidden="true" />
                          <span>{featuredGame.rating_avg.toFixed(1)}</span>
                        </div>
                      )}
                      {typeof featuredGame.download_count === 'number' && (
                        <div className="flex items-center gap-1 text-[#9CA3AF]">
                          <Download className="h-3.5 w-3.5 text-[#1769FF]" aria-hidden="true" />
                          <span>{featuredGame.download_count.toLocaleString()}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-2.5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="min-w-0">
                      <h2 className="truncate text-xl font-bold text-white">
                        {featuredGame.title}
                      </h2>
                      {featuredGame.short_desc && (
                        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#9CA3AF]">
                          {featuredGame.short_desc}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectGame(featuredGame)}
                      className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-xl bg-[#1769FF] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#2E78FF]"
                    >
                      {t.card.viewDetails}
                    </button>
                  </div>
                </div>
              </article>
            ) : (
              <div className="flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D1017] p-6">
                <div className="h-52 w-full animate-pulse rounded-xl bg-[#121722]" />
                <div className="mt-5 space-y-3">
                  <div className="h-4 w-32 animate-pulse rounded bg-[#121722]" />
                  <div className="h-6 w-3/4 animate-pulse rounded bg-[#121722]" />
                  <div className="h-4 w-full animate-pulse rounded bg-[#121722]" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
