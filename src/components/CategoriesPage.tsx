import { AlertTriangle, ArrowLeft, ArrowRight, Loader2, RefreshCw } from 'lucide-react';
import { TranslationBundle } from '../i18n/translations';
import { GenreSummary, Language } from '../types/game';
import { GameCoverArt } from './GameCoverArt';

interface CategoriesPageProps {
  t: TranslationBundle;
  language: Language;
  genres: GenreSummary[];
  isLoading: boolean;
  loadedProgressCount: number;
  loadError: string | null;
  isSampleMode: boolean;
  onSelectGenreForCatalog: (genre: string) => void;
  onRetryLoad: () => void;
  onEnableSampleFallback: () => void;
}

export function CategoriesPage({
  t,
  language,
  genres,
  isLoading,
  loadedProgressCount,
  loadError,
  isSampleMode,
  onSelectGenreForCatalog,
  onRetryLoad,
  onEnableSampleFallback,
}: CategoriesPageProps) {
  const isRtl = language === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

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
              {t.pages.categoriesTitle}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9CA3AF]">
              {t.pages.categoriesSubtitle}
            </p>
          </div>

          {!isLoading && !loadError && (
            <div className="shrink-0 text-sm font-semibold text-white tabular-nums">
              {genres.length.toLocaleString()} {t.pages.genresCountLabel}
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

            <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={idx}
                  className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D1017]"
                >
                  <div className="aspect-[4/3] animate-pulse bg-[#121722]" />
                  <div className="space-y-2.5 p-5">
                    <div className="h-5 w-1/2 animate-pulse rounded bg-[#121722]" />
                    <div className="h-3 w-1/3 animate-pulse rounded bg-[#121722]" />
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

        {/* Empty State */}
        {!isLoading && !loadError && genres.length === 0 && (
          <div className="py-12">
            <div className="mx-auto max-w-2xl rounded-2xl border border-white/[0.08] bg-[#0D1017] p-8 text-center">
              <h2 className="text-lg font-bold text-white">{t.pages.noGenresTitle}</h2>
              <p className="mt-2 text-sm text-[#9CA3AF]">{t.pages.noGenresBody}</p>
            </div>
          </div>
        )}

        {/* Genres Grid */}
        {!isLoading && !loadError && genres.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {genres.map((item, idx) => (
              <button
                key={item.genre}
                type="button"
                onClick={() => onSelectGenreForCatalog(item.genre)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D1017] text-start transition-all duration-150 hover:-translate-y-0.5 hover:border-[#1769FF]"
              >
                <div className="relative w-full overflow-hidden">
                  <GameCoverArt
                    title={item.genre}
                    genre={item.genre}
                    imageUrl={item.coverImage}
                    fallbackAccent={idx % 2 === 0 ? 'blue' : 'red'}
                    aspectClass="aspect-[4/3]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A0F]/85 via-[#080A0F]/25 to-transparent"
                    aria-hidden="true"
                  />
                </div>

                <div className="flex w-full flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <h2 className="truncate text-lg font-bold capitalize text-white">
                      {item.genre}
                    </h2>
                    <p className="mt-1 text-xs text-[#9CA3AF] tabular-nums">
                      {item.count.toLocaleString()} {t.sections.gamesLabel}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 text-xs font-semibold text-[#1769FF] group-hover:text-[#2E78FF]">
                    <span>{t.pages.browseGenreAction}</span>
                    <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
