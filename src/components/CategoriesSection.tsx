import {
  Compass,
  Cpu,
  Dices,
  Flame,
  Gamepad2,
  Gauge,
  Grid2x2,
  Layers,
  Puzzle,
  Shield,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { TranslationBundle } from '../i18n/translations';
import { GenreSummary } from '../types/game';

interface CategoriesSectionProps {
  t: TranslationBundle;
  genres: GenreSummary[];
  activeGenre: string;
  onSelectGenre: (genre: string) => void;
}

const GENRE_ICONS: Record<string, typeof Flame> = {
  action: Flame,
  adventure: Compass,
  arcade: Gamepad2,
  racing: Gauge,
  strategy: Cpu,
  sports: Trophy,
  simulation: Grid2x2,
  puzzle: Puzzle,
  'role-playing': Shield,
  board: Dices,
  card: Layers,
  casual: Sparkles,
};

export function CategoriesSection({
  t,
  genres,
  activeGenre,
  onSelectGenre,
}: CategoriesSectionProps) {
  return (
    <section id="home-categories" className="border-b border-white/[0.08] bg-[#080A0F] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {t.sections.categoriesTitle}
            </h2>
            <p className="mt-1.5 text-sm text-[#9CA3AF]">{t.sections.categoriesSubtitle}</p>
          </div>

          {activeGenre !== 'all' && (
            <button
              type="button"
              onClick={() => onSelectGenre('all')}
              className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center self-start whitespace-nowrap rounded-xl border border-white/15 bg-[#0D1017] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#1769FF] sm:self-auto"
            >
              {t.search.allGenres}
            </button>
          )}
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {genres.map((item) => {
            const Icon = GENRE_ICONS[item.genre.toLowerCase()] ?? Gamepad2;
            const isActive = activeGenre === item.genre;

            return (
              <button
                key={item.genre}
                type="button"
                onClick={() => onSelectGenre(isActive ? 'all' : item.genre)}
                aria-pressed={isActive}
                className={`group flex cursor-pointer items-center justify-between gap-4 rounded-2xl border p-4 text-start transition-all duration-150 sm:p-5 ${
                  isActive
                    ? 'border-[#1769FF] bg-[#121722]'
                    : 'border-white/[0.08] bg-[#0D1017] hover:border-white/20 hover:bg-[#10141F]'
                }`}
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isActive
                        ? 'bg-[#1769FF] text-white'
                        : 'bg-[#121722] text-[#1769FF] group-hover:bg-[#1769FF]/15'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-semibold capitalize text-white">
                      {item.genre}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#9CA3AF] tabular-nums">
                      {item.count.toLocaleString()} {t.sections.gamesLabel}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
