import { Download, Star } from 'lucide-react';
import { TranslationBundle } from '../i18n/translations';
import { ModListItem } from '../types/game';
import { GameCoverArt } from './GameCoverArt';

interface GameCardProps {
  game: ModListItem;
  t: TranslationBundle;
  onSelect: (game: ModListItem) => void;
  metadataMode?: 'release' | 'default';
}

export function GameCard({
  game,
  t,
  onSelect,
  metadataMode = 'default',
}: GameCardProps) {
  const categoryLabel =
    game.genre || game.categories?.name || t.scopeBadge;

  const formattedDate = game.created_at ? game.created_at.slice(0, 10) : '';

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D1017] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/20">
      <button
        type="button"
        onClick={() => onSelect(game)}
        className="block w-full cursor-pointer text-start focus-visible:outline-none"
      >
        <GameCoverArt
          title={game.title}
          genre={game.genre}
          imageUrl={game.image_url}
          fallbackAccent={game.is_featured ? 'red' : 'blue'}
          aspectClass="aspect-[4/3]"
        />
      </button>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#9CA3AF]">
            <span className="font-medium capitalize text-[#D1D5DB]">
              {categoryLabel}
            </span>
            {game.game_version && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{game.game_version}</span>
              </>
            )}
            {metadataMode === 'release' && formattedDate ? (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{formattedDate}</span>
              </>
            ) : (
              game.file_size && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{game.file_size}</span>
                </>
              )
            )}
            {game.isSampleFallback && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#F12B3F]">{t.card.sampleTag}</span>
              </>
            )}
          </div>

          <h3 className="mt-1.5 line-clamp-1 text-base font-semibold text-white">
            <button
              type="button"
              onClick={() => onSelect(game)}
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

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-3.5">
          <div className="flex min-w-0 items-center gap-3 text-xs tabular-nums">
            {typeof game.rating_avg === 'number' && game.rating_avg > 0 ? (
              <div className="flex items-center gap-1 font-semibold text-white">
                <Star className="h-3.5 w-3.5 shrink-0 fill-[#1769FF] text-[#1769FF]" aria-hidden="true" />
                <span>{game.rating_avg.toFixed(1)}</span>
              </div>
            ) : (
              <span className="text-[#6B7280]">{t.card.ratingUnavailable}</span>
            )}

            {typeof game.download_count === 'number' && (
              <div className="flex items-center gap-1 text-[#9CA3AF]">
                <Download className="h-3.5 w-3.5 shrink-0 text-[#9CA3AF]" aria-hidden="true" />
                <span>{game.download_count.toLocaleString()}</span>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelect(game)}
            className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-xl bg-[#121722] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#1769FF]"
          >
            {t.card.viewDetails}
          </button>
        </div>
      </div>
    </article>
  );
}
