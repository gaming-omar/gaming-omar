import { HardDrive, RefreshCw, Wifi, WifiOff } from 'lucide-react';
import { TranslationBundle } from '../i18n/translations';
import { ModListItem } from '../types/game';
import { GameCoverArt } from './GameCoverArt';

interface RecentlyUpdatedSectionProps {
  t: TranslationBundle;
  games: ModListItem[];
  onSelectGame: (game: ModListItem) => void;
}

export function RecentlyUpdatedSection({
  t,
  games,
  onSelectGame,
}: RecentlyUpdatedSectionProps) {
  return (
    <section
      id="recently-updated"
      className="border-b border-white/[0.08] bg-[#080A0F] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {t.sections.recentlyUpdatedTitle}
          </h2>
          <p className="mt-1.5 text-sm text-[#9CA3AF]">
            {t.sections.recentlyUpdatedSubtitle}
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {games.map((game) => {
            const categoryLabel =
              game.genre || game.categories?.name || t.scopeBadge;
            const dateLabel = game.created_at ? game.created_at.slice(0, 10) : '';

            return (
              <article
                key={game.id}
                className="group flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-[#0D1017] p-4 transition-colors duration-150 hover:border-white/20 sm:flex-row sm:items-center sm:p-5"
              >
                <button
                  type="button"
                  onClick={() => onSelectGame(game)}
                  className="w-full shrink-0 cursor-pointer overflow-hidden rounded-xl sm:w-36"
                >
                  <GameCoverArt
                    title={game.title}
                    genre={game.genre}
                    imageUrl={game.image_url}
                    fallbackAccent={game.is_featured ? 'red' : 'blue'}
                    aspectClass="aspect-[4/3]"
                  />
                </button>

                <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#9CA3AF]">
                      <span className="font-medium capitalize text-[#D1D5DB]">
                        {categoryLabel}
                      </span>
                      {game.game_version && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 font-semibold text-[#1769FF] tabular-nums">
                            <RefreshCw className="h-3 w-3" aria-hidden="true" />
                            {game.game_version}
                          </span>
                        </>
                      )}
                      {dateLabel && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{dateLabel}</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-1 truncate text-base font-semibold text-white">
                      <button
                        type="button"
                        onClick={() => onSelectGame(game)}
                        className="cursor-pointer text-start transition-colors hover:text-[#1769FF]"
                      >
                        {game.title}
                      </button>
                    </h3>

                    {game.short_desc && (
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#9CA3AF]">
                        {game.short_desc}
                      </p>
                    )}
                  </div>

                  <div className="mt-1 flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#9CA3AF] tabular-nums">
                      {game.file_size && (
                        <span className="inline-flex items-center gap-1">
                          <HardDrive className="h-3 w-3 text-[#1769FF]" aria-hidden="true" />
                          {game.file_size}
                        </span>
                      )}
                      {game.ram_req && <span>RAM {game.ram_req}</span>}
                      {typeof game.is_online === 'boolean' && (
                        <span className="inline-flex items-center gap-1">
                          {game.is_online ? (
                            <Wifi className="h-3 w-3 text-[#1769FF]" aria-hidden="true" />
                          ) : (
                            <WifiOff className="h-3 w-3 text-[#6B7280]" aria-hidden="true" />
                          )}
                          {game.is_online ? t.card.onlineLabel : t.card.offlineLabel}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectGame(game)}
                      className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-xl bg-[#121722] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1769FF]"
                    >
                      {t.card.viewDetails}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
