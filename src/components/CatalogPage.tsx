import { AlertTriangle, Loader2, RefreshCw, Search, X } from 'lucide-react';
import { RefObject, useEffect, useMemo, useState } from 'react';
import { TranslationBundle } from '../i18n/translations';
import {
  GenreSummary,
  Language,
  ModListItem,
  OnlineFilter,
  SortOption,
} from '../types/game';
import { filterAndRankMods } from '../utils/catalogSearch';
import { GameCard } from './GameCard';

interface CatalogPageProps {
  t: TranslationBundle;
  language: Language;
  mods: ModListItem[];
  genres: GenreSummary[];
  isLoading: boolean;
  loadedProgressCount: number;
  loadError: string | null;
  isSampleMode: boolean;
  searchQuery: string;
  activeGenre: string;
  onlineFilter: OnlineFilter;
  sortBy: SortOption;
  searchInputRef: RefObject<HTMLInputElement | null>;
  onSearchChange: (value: string) => void;
  onGenreChange: (genre: string) => void;
  onOnlineFilterChange: (mode: OnlineFilter) => void;
  onSortChange: (sort: SortOption) => void;
  onResetFilters: () => void;
  onSelectGame: (game: ModListItem) => void;
  onRetryLoad: () => void;
  onEnableSampleFallback: () => void;
}

const CATALOG_PAGE_SIZE = 24;

export function CatalogPage({
  t,
  language,
  mods,
  genres,
  isLoading,
  loadedProgressCount,
  loadError,
  isSampleMode,
  searchQuery,
  activeGenre,
  onlineFilter,
  sortBy,
  searchInputRef,
  onSearchChange,
  onGenreChange,
  onOnlineFilterChange,
  onSortChange,
  onResetFilters,
  onSelectGame,
  onRetryLoad,
  onEnableSampleFallback,
}: CatalogPageProps) {
  const [visibleCount, setVisibleCount] = useState(CATALOG_PAGE_SIZE);
  const isRtl = language === 'ar';

  const filteredGames = useMemo(
    () => filterAndRankMods(mods, searchQuery, activeGenre, sortBy, onlineFilter),
    [mods, searchQuery, activeGenre, sortBy, onlineFilter]
  );

  useEffect(() => {
    setVisibleCount(CATALOG_PAGE_SIZE);
  }, [searchQuery, activeGenre, onlineFilter, sortBy]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    activeGenre !== 'all' ||
    onlineFilter !== 'all' ||
    sortBy !== 'newest';

  const modeOptions: { id: OnlineFilter; label: string }[] = [
    { id: 'all', label: t.search.modeAll },
    { id: 'online', label: t.search.modeOnline },
    { id: 'offline', label: t.search.modeOffline },
  ];

  return (
    <section className="border-b border-white/[0.08] bg-[#080A0F] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#9CA3AF]">
              {t.scopeBadge}
            </p>
            <h1 className="mt-2 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t.pages.catalogTitle}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9CA3AF]">
              {t.pages.catalogSubtitle}
            </p>
          </div>

          {!isLoading && !loadError && (
            <div className="shrink-0 text-sm font-semibold text-white tabular-nums">
              {filteredGames.length.toLocaleString()} {t.search.showingCount}
            </div>
          )}
        </div>

        {isSampleMode && (
          <div className="mt-6 flex items-center gap-2.5 rounded-2xl border border-[#F12B3F]/40 bg-[#0D1017] px-4 py-3 text-xs text-[#F12B3F]">
            <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.hero.sampleModeWarning}</span>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="py-12">
            <div className="flex items-center gap-3">
              <Loader2 className="h-5 w-5 animate-spin text-[#1769FF]" aria-hidden="true" />
              <div>
                <h2 className="text-lg font-semibold text-white">
                  {t.states.loadingTitle}
                </h2>
                <p className="text-xs text-[#9CA3AF] tabular-nums">
                  {t.states.loadingBody} ({loadedProgressCount.toLocaleString()})
                </p>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D1017]"
                >
                  <div className="aspect-[4/3] animate-pulse bg-[#121722]" />
                  <div className="space-y-3 p-5">
                    <div className="h-3 w-24 animate-pulse rounded bg-[#121722]" />
                    <div className="h-5 w-3/4 animate-pulse rounded bg-[#121722]" />
                    <div className="h-3 w-full animate-pulse rounded bg-[#121722]" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Error State */}
        {!isLoading && loadError && (
          <div className="py-12">
            <div className="mx-auto max-w-2xl rounded-2xl border border-[#F12B3F]/40 bg-[#0D1017] p-6 sm:p-8">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#F12B3F]" aria-hidden="true" />
                <div>
                  <h2 className="text-lg font-bold text-white">{t.states.errorTitle}</h2>
                  <p className="mt-1.5 text-sm text-[#9CA3AF]">{loadError}</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={onRetryLoad}
                      className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl bg-[#1769FF] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2E78FF]"
                    >
                      <RefreshCw className="h-4 w-4" aria-hidden="true" />
                      <span>{t.states.errorRetry}</span>
                    </button>

                    <button
                      type="button"
                      onClick={onEnableSampleFallback}
                      className="inline-flex min-h-[42px] cursor-pointer items-center rounded-xl border border-white/15 bg-[#121722] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#F12B3F]"
                    >
                      {t.states.errorLoadSample}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Empty Database State */}
        {!isLoading && !loadError && mods.length === 0 && (
          <div className="py-12">
            <div className="mx-auto max-w-2xl rounded-2xl border border-white/[0.08] bg-[#0D1017] p-8 text-center">
              <h2 className="text-lg font-bold text-white">{t.states.emptyTitle}</h2>
              <p className="mt-2 text-sm text-[#9CA3AF]">{t.states.emptyBody}</p>
              <button
                type="button"
                onClick={onRetryLoad}
                className="mt-5 inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl bg-[#1769FF] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2E78FF]"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>{t.states.errorRetry}</span>
              </button>
            </div>
          </div>
        )}

        {/* Catalog Filter Bar & Results Grid */}
        {!isLoading && !loadError && mods.length > 0 && (
          <>
            <div className="mt-7 rounded-2xl border border-white/[0.08] bg-[#0D1017] p-4 sm:p-5">
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
                {/* Search Input */}
                <div className="relative lg:col-span-5">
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

                {/* Genre Select */}
                <div className="lg:col-span-3">
                  <label className="sr-only" htmlFor="catalog-genre-select">
                    {t.search.genreLabel}
                  </label>
                  <select
                    id="catalog-genre-select"
                    value={activeGenre}
                    onChange={(e) => onGenreChange(e.target.value)}
                    className="min-h-[44px] w-full cursor-pointer rounded-xl border border-white/[0.08] bg-[#080A0F] px-3.5 py-2 text-xs font-semibold capitalize text-white focus:border-[#1769FF] focus:outline-none"
                  >
                    <option value="all">
                      {t.search.allGenres} ({mods.length.toLocaleString()})
                    </option>
                    {genres.map((item) => (
                      <option key={item.genre} value={item.genre}>
                        {item.genre} ({item.count.toLocaleString()})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Online / Offline Segmented Filter */}
                <div className="lg:col-span-2">
                  <div
                    className="grid grid-cols-3 gap-1 rounded-xl border border-white/[0.08] bg-[#080A0F] p-1"
                    role="group"
                    aria-label={t.search.modeLabel}
                  >
                    {modeOptions.map((option) => {
                      const active = onlineFilter === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => onOnlineFilterChange(option.id)}
                          aria-pressed={active}
                          className={`min-h-[34px] cursor-pointer whitespace-nowrap rounded-lg px-2 text-xs font-semibold transition-colors ${
                            active
                              ? 'bg-[#1769FF] text-white'
                              : 'text-[#9CA3AF] hover:text-white'
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Sort Dropdown */}
                <div className="lg:col-span-2">
                  <label className="sr-only" htmlFor="catalog-sort-select">
                    {t.search.sortLabel}
                  </label>
                  <select
                    id="catalog-sort-select"
                    value={sortBy}
                    onChange={(e) => onSortChange(e.target.value as SortOption)}
                    className="min-h-[44px] w-full cursor-pointer rounded-xl border border-white/[0.08] bg-[#080A0F] px-3.5 py-2 text-xs font-semibold text-white focus:border-[#1769FF] focus:outline-none"
                  >
                    <option value="newest">{t.search.sortNewest}</option>
                    <option value="popular">{t.search.sortPopular}</option>
                    <option value="rating">{t.search.sortRating}</option>
                  </select>
                </div>
              </div>

              {hasActiveFilters && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-3 text-xs text-[#9CA3AF]">
                  <span className="tabular-nums">
                    {filteredGames.length.toLocaleString()} {t.search.showingCount}
                    {activeGenre !== 'all' ? ` · ${activeGenre}` : ''}
                    {onlineFilter !== 'all'
                      ? ` · ${
                          onlineFilter === 'online'
                            ? t.search.modeOnline
                            : t.search.modeOffline
                        }`
                      : ''}
                  </span>

                  <button
                    type="button"
                    onClick={onResetFilters}
                    className="inline-flex min-h-[34px] cursor-pointer items-center justify-center whitespace-nowrap rounded-xl border border-[#F12B3F]/50 bg-[#121722] px-3.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#F12B3F]"
                  >
                    {t.search.resetFilter}
                  </button>
                </div>
              )}
            </div>

            {filteredGames.length > 0 ? (
              <>
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredGames.slice(0, visibleCount).map((game) => (
                    <GameCard
                      key={game.id}
                      game={game}
                      t={t}
                      onSelect={onSelectGame}
                    />
                  ))}
                </div>

                {visibleCount < filteredGames.length && (
                  <div className="mt-10 flex justify-center">
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleCount((prev) => prev + CATALOG_PAGE_SIZE)
                      }
                      className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-[#0D1017] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#1769FF] hover:bg-[#121722]"
                    >
                      {t.search.loadMore} (
                      {(filteredGames.length - visibleCount).toLocaleString()})
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#0D1017] p-8 text-center">
                <h3 className="text-base font-semibold text-white">
                  {t.search.noResultsTitle}
                </h3>
                <p className="mt-1.5 text-sm text-[#9CA3AF]">
                  {t.search.noResultsBody}
                </p>
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="mt-5 inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-xl bg-[#1769FF] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2E78FF]"
                >
                  {t.search.resetFilter}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
