import { AlertTriangle, Loader2, RefreshCw } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CatalogPage } from './components/CatalogPage';
import { CategoriesPage } from './components/CategoriesPage';
import { CategoriesSection } from './components/CategoriesSection';
import { Footer } from './components/Footer';
import { GameCard } from './components/GameCard';
import { GameDetailModal } from './components/GameDetailModal';
import { HeroSection } from './components/HeroSection';
import { InfoModal, InfoModalTopic } from './components/InfoModal';
import { Navbar } from './components/Navbar';
import { RecentlyUpdatedSection } from './components/RecentlyUpdatedSection';
import { SAMPLE_FALLBACK_MODS } from './data/sampleGames';
import { TRANSLATIONS } from './i18n/translations';
import { fetchAllPublishedMods } from './services/modsService';
import {
  AppPage,
  GenreSummary,
  Language,
  ModListItem,
  OnlineFilter,
  SortOption,
} from './types/game';
import { buildGenreSummaries, filterAndRankMods } from './utils/catalogSearch';

const CATALOG_PAGE_SIZE = 12;

function parseHashToPage(hash: string): AppPage {
  const clean = hash.replace(/^#/, '').split('?')[0].toLowerCase();
  if (clean === 'catalog') return 'catalog';
  if (clean === 'categories') return 'categories';
  return 'home';
}

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [activePage, setActivePage] = useState<AppPage>(() =>
    typeof window !== 'undefined' ? parseHashToPage(window.location.hash) : 'home'
  );

  const [mods, setMods] = useState<ModListItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadedProgressCount, setLoadedProgressCount] = useState(0);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isSampleMode, setIsSampleMode] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeGenre, setActiveGenre] = useState<string>('all');
  const [onlineFilter, setOnlineFilter] = useState<OnlineFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [showExplorer, setShowExplorer] = useState(false);
  const [visibleCount, setVisibleCount] = useState(CATALOG_PAGE_SIZE);

  const [selectedGame, setSelectedGame] = useState<ModListItem | null>(null);
  const [infoTopic, setInfoTopic] = useState<InfoModalTopic>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const catalogSearchInputRef = useRef<HTMLInputElement | null>(null);
  const resultsRef = useRef<HTMLElement | null>(null);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    const isRtl = language === 'ar';
    document.documentElement.lang = language;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    const handleHashChange = () => {
      const nextPage = parseHashToPage(window.location.hash);
      setActivePage(nextPage);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const loadCatalog = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    setIsSampleMode(false);
    setLoadedProgressCount(0);

    try {
      const rows = await fetchAllPublishedMods((count) => {
        setLoadedProgressCount(count);
      });
      setMods(rows);
    } catch (err) {
      setLoadError(
        err instanceof Error ? err.message : 'Unable to fetch published games from Supabase.'
      );
      setMods([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCatalog();
  }, [loadCatalog]);

  const handleEnableSampleFallback = () => {
    setMods(SAMPLE_FALLBACK_MODS);
    setIsSampleMode(true);
    setLoadError(null);
  };

  const handleDownloadCountUpdated = useCallback((modId: string, newCount: number) => {
    setMods((prev) =>
      prev.map((item) =>
        item.id === modId ? { ...item, download_count: newCount } : item
      )
    );
    setSelectedGame((prev) =>
      prev && prev.id === modId ? { ...prev, download_count: newCount } : prev
    );
  }, []);

  const featuredGame = useMemo(() => {
    if (mods.length === 0) return null;
    return mods.find((m) => m.is_featured) ?? mods[0];
  }, [mods]);

  const popularGames = useMemo(() => {
    return [...mods]
      .sort((a, b) => {
        const dlDiff = (b.download_count ?? 0) - (a.download_count ?? 0);
        if (dlDiff !== 0) return dlDiff;
        const rcDiff = (b.rating_count ?? 0) - (a.rating_count ?? 0);
        if (rcDiff !== 0) return rcDiff;
        return (b.rating_avg ?? 0) - (a.rating_avg ?? 0);
      })
      .slice(0, 6);
  }, [mods]);

  const newReleaseGames = useMemo(() => {
    return mods.slice(0, 6);
  }, [mods]);

  const recentlyUpdatedGames = useMemo(() => {
    return mods.filter((m) => Boolean(m.game_version)).slice(0, 6);
  }, [mods]);

  const genresSummary = useMemo<GenreSummary[]>(() => {
    return buildGenreSummaries(mods);
  }, [mods]);

  const isFiltering =
    searchQuery.trim().length > 0 || activeGenre !== 'all' || sortBy !== 'newest';

  const filteredGames = useMemo(
    () => filterAndRankMods(mods, searchQuery, activeGenre, sortBy),
    [mods, searchQuery, activeGenre, sortBy]
  );

  useEffect(() => {
    setVisibleCount(CATALOG_PAGE_SIZE);
  }, [searchQuery, activeGenre, sortBy]);

  const navigateToPage = useCallback((page: AppPage) => {
    setActivePage(page);
    const targetHash = `#${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToHomeSection = useCallback((sectionId: string) => {
    setActivePage('home');
    const targetHash = `#${sectionId}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  }, []);

  const handleExploreClick = () => {
    if (activePage === 'home') {
      searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => searchInputRef.current?.focus(), 200);
      return;
    }
    if (activePage !== 'catalog') {
      navigateToPage('catalog');
    }
    setTimeout(() => {
      catalogSearchInputRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
      catalogSearchInputRef.current?.focus();
    }, 150);
  };

  const handleSearchSubmit = () => {
    setShowExplorer(true);
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectGenreHome = (genre: string) => {
    setActiveGenre(genre);
    if (genre !== 'all') {
      setShowExplorer(true);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    }
  };

  const handleSelectGenreForCatalog = (genre: string) => {
    setSearchQuery('');
    setActiveGenre(genre);
    navigateToPage('catalog');
  };

  const resetFilters = () => {
    setSearchQuery('');
    setActiveGenre('all');
    setOnlineFilter('all');
    setSortBy('newest');
    setShowExplorer(false);
  };

  return (
    <div className="min-h-screen bg-[#080A0F] text-white">
      <Navbar
        t={t}
        activePage={activePage}
        onNavigatePage={navigateToPage}
        onNavigateHomeSection={navigateToHomeSection}
        onExploreClick={handleExploreClick}
      />

      <main>
        {activePage === 'catalog' && (
          <CatalogPage
            t={t}
            language={language}
            mods={mods}
            genres={genresSummary}
            isLoading={isLoading}
            loadedProgressCount={loadedProgressCount}
            loadError={loadError}
            isSampleMode={isSampleMode}
            searchQuery={searchQuery}
            activeGenre={activeGenre}
            onlineFilter={onlineFilter}
            sortBy={sortBy}
            searchInputRef={catalogSearchInputRef}
            onSearchChange={setSearchQuery}
            onGenreChange={setActiveGenre}
            onOnlineFilterChange={setOnlineFilter}
            onSortChange={setSortBy}
            onResetFilters={resetFilters}
            onSelectGame={setSelectedGame}
            onRetryLoad={loadCatalog}
            onEnableSampleFallback={handleEnableSampleFallback}
          />
        )}

        {activePage === 'categories' && (
          <CategoriesPage
            t={t}
            language={language}
            genres={genresSummary}
            isLoading={isLoading}
            loadedProgressCount={loadedProgressCount}
            loadError={loadError}
            isSampleMode={isSampleMode}
            onSelectGenreForCatalog={handleSelectGenreForCatalog}
            onRetryLoad={loadCatalog}
            onEnableSampleFallback={handleEnableSampleFallback}
          />
        )}

        {activePage === 'home' && (
          <>
            <HeroSection
              t={t}
              language={language}
              featuredGame={featuredGame}
              totalLoaded={isLoading ? loadedProgressCount : mods.length}
              isLoading={isLoading}
              isSampleMode={isSampleMode}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSearchSubmit={handleSearchSubmit}
              searchInputRef={searchInputRef}
              onSelectGame={setSelectedGame}
            />

            {/* Loading State */}
            {isLoading && (
              <section className="border-b border-white/[0.08] bg-[#080A0F] py-14">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
              </section>
            )}

            {/* Real Error State with Retry + Explicit Sample Opt-In */}
            {!isLoading && loadError && (
              <section className="border-b border-white/[0.08] bg-[#080A0F] py-14">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                  <div className="rounded-2xl border border-[#F12B3F]/40 bg-[#0D1017] p-6 sm:p-8">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#F12B3F]" aria-hidden="true" />
                      <div>
                        <h2 className="text-lg font-bold text-white">
                          {t.states.errorTitle}
                        </h2>
                        <p className="mt-1.5 text-sm text-[#9CA3AF]">{loadError}</p>
                        <div className="mt-5 flex flex-wrap gap-3">
                          <button
                            type="button"
                            onClick={loadCatalog}
                            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl bg-[#1769FF] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2E78FF]"
                          >
                            <RefreshCw className="h-4 w-4" aria-hidden="true" />
                            <span>{t.states.errorRetry}</span>
                          </button>

                          <button
                            type="button"
                            onClick={handleEnableSampleFallback}
                            className="inline-flex min-h-[42px] cursor-pointer items-center rounded-xl border border-white/15 bg-[#121722] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#F12B3F]"
                          >
                            {t.states.errorLoadSample}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Empty State */}
            {!isLoading && !loadError && mods.length === 0 && (
              <section className="border-b border-white/[0.08] bg-[#080A0F] py-14">
                <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
                  <div className="rounded-2xl border border-white/[0.08] bg-[#0D1017] p-8">
                    <h2 className="text-lg font-bold text-white">{t.states.emptyTitle}</h2>
                    <p className="mt-2 text-sm text-[#9CA3AF]">{t.states.emptyBody}</p>
                    <button
                      type="button"
                      onClick={loadCatalog}
                      className="mt-5 inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl bg-[#1769FF] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2E78FF]"
                    >
                      <RefreshCw className="h-4 w-4" aria-hidden="true" />
                      <span>{t.states.errorRetry}</span>
                    </button>
                  </div>
                </div>
              </section>
            )}

            {/* Active Search / Filter / Sort Results & Homepage Sections */}
            {!isLoading && !loadError && mods.length > 0 && (
              <>
                <section
                  ref={resultsRef}
                  aria-live="polite"
                  className={`border-b border-white/[0.08] py-10 sm:py-12 ${
                    isFiltering ? 'bg-[#0B0E15]' : 'bg-[#080A0F]'
                  }`}
                >
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                      <div>
                        <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                          {t.search.resultsHeading}
                        </h2>
                        <p className="mt-1 text-sm text-[#9CA3AF] tabular-nums">
                          {filteredGames.length.toLocaleString()} {t.search.showingCount}
                          {activeGenre !== 'all' ? ` · ${activeGenre}` : ''}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <label className="flex items-center gap-2 text-xs text-[#9CA3AF]">
                          <span>{t.search.sortLabel}</span>
                          <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value as SortOption)}
                            className="min-h-[40px] cursor-pointer rounded-xl border border-white/10 bg-[#0D1017] px-3 py-1.5 text-xs font-semibold text-white focus:border-[#1769FF] focus:outline-none"
                          >
                            <option value="newest">{t.search.sortNewest}</option>
                            <option value="popular">{t.search.sortPopular}</option>
                            <option value="rating">{t.search.sortRating}</option>
                          </select>
                        </label>

                        {isFiltering && (
                          <button
                            type="button"
                            onClick={resetFilters}
                            className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-xl border border-[#F12B3F]/50 bg-[#121722] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#F12B3F]"
                          >
                            {t.search.resetFilter}
                          </button>
                        )}
                      </div>
                    </div>

                    {(isFiltering || showExplorer || visibleCount > CATALOG_PAGE_SIZE) && (
                      <>
                        {filteredGames.length > 0 ? (
                          <>
                            <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                              {filteredGames.slice(0, visibleCount).map((game) => (
                                <GameCard
                                  key={game.id}
                                  game={game}
                                  t={t}
                                  onSelect={setSelectedGame}
                                />
                              ))}
                            </div>

                            {visibleCount < filteredGames.length && (
                              <div className="mt-8 flex justify-center">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setVisibleCount((prev) => prev + CATALOG_PAGE_SIZE)
                                  }
                                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-[#0D1017] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#1769FF] hover:bg-[#121722]"
                                >
                                  {t.search.loadMore} ({filteredGames.length - visibleCount})
                                </button>
                              </div>
                            )}
                          </>
                        ) : (
                          <div className="mt-7 rounded-2xl border border-white/[0.08] bg-[#0D1017] p-8 text-center">
                            <h3 className="text-base font-semibold text-white">
                              {t.search.noResultsTitle}
                            </h3>
                            <p className="mt-1.5 text-sm text-[#9CA3AF]">
                              {t.search.noResultsBody}
                            </p>
                            <button
                              type="button"
                              onClick={resetFilters}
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

                {/* Popular Games (Most Downloaded) */}
                <section
                  id="popular"
                  className="border-b border-white/[0.08] bg-[#080A0F] py-12 sm:py-16"
                >
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                      <div>
                        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                          {t.sections.popularTitle}
                        </h2>
                        <p className="mt-1.5 text-sm text-[#9CA3AF]">
                          {t.sections.popularSubtitle}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setSortBy('popular');
                          navigateToPage('catalog');
                        }}
                        className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center self-start rounded-xl border border-white/15 bg-[#0D1017] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#1769FF] sm:self-auto"
                      >
                        {t.sections.viewAllCatalog}
                      </button>
                    </div>

                    <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {popularGames.map((game) => (
                        <GameCard
                          key={game.id}
                          game={game}
                          t={t}
                          onSelect={setSelectedGame}
                        />
                      ))}
                    </div>
                  </div>
                </section>

                {/* New Releases */}
                <section
                  id="new-releases"
                  className="border-b border-white/[0.08] bg-[#080A0F] py-12 sm:py-16"
                >
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div>
                      <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                        {t.sections.newReleasesTitle}
                      </h2>
                      <p className="mt-1.5 text-sm text-[#9CA3AF]">
                        {t.sections.newReleasesSubtitle}
                      </p>
                    </div>

                    <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {newReleaseGames.map((game) => (
                        <GameCard
                          key={game.id}
                          game={game}
                          t={t}
                          onSelect={setSelectedGame}
                          metadataMode="release"
                        />
                      ))}
                    </div>
                  </div>
                </section>

                {/* Real Genres from Loaded Catalog */}
                {genresSummary.length > 0 && (
                  <CategoriesSection
                    t={t}
                    genres={genresSummary}
                    activeGenre={activeGenre}
                    onSelectGenre={handleSelectGenreHome}
                  />
                )}

                {/* Latest Builds & Versions */}
                <RecentlyUpdatedSection
                  t={t}
                  games={recentlyUpdatedGames}
                  onSelectGame={setSelectedGame}
                />
              </>
            )}
          </>
        )}
      </main>

      <Footer
        t={t}
        language={language}
        isSampleMode={isSampleMode}
        onChangeLanguage={setLanguage}
        onOpenInfo={setInfoTopic}
        onNavigatePage={navigateToPage}
        onNavigateHomeSection={navigateToHomeSection}
      />

      <GameDetailModal
        game={selectedGame}
        t={t}
        onClose={() => setSelectedGame(null)}
        onDownloadCountUpdated={handleDownloadCountUpdated}
      />

      <InfoModal
        topic={infoTopic}
        t={t}
        onClose={() => setInfoTopic(null)}
      />
    </div>
  );
}
