import { GenreSummary, ModListItem, OnlineFilter, SortOption } from '../types/game';

export function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function filterAndRankMods(
  mods: ModListItem[],
  searchQuery: string,
  activeGenre: string,
  sortBy: SortOption,
  onlineFilter: OnlineFilter = 'all'
): ModListItem[] {
  const normalizedQuery = normalizeSearchText(searchQuery);
  const queryWords = normalizedQuery ? normalizedQuery.split(' ').filter(Boolean) : [];

  const preFiltered = mods.filter((mod) => {
    if (activeGenre !== 'all') {
      if ((mod.genre ?? '').trim().toLowerCase() !== activeGenre.toLowerCase()) {
        return false;
      }
    }
    if (onlineFilter === 'online' && mod.is_online !== true) {
      return false;
    }
    if (onlineFilter === 'offline' && mod.is_online !== false) {
      return false;
    }
    return true;
  });

  if (queryWords.length === 0) {
    if (sortBy === 'popular') {
      return [...preFiltered].sort(
        (a, b) => (b.download_count ?? 0) - (a.download_count ?? 0)
      );
    }
    if (sortBy === 'rating') {
      return [...preFiltered].sort(
        (a, b) => (b.rating_avg ?? 0) - (a.rating_avg ?? 0)
      );
    }
    return preFiltered;
  }

  const ranked: { mod: ModListItem; tier: number; idx: number }[] = [];

  for (let idx = 0; idx < preFiltered.length; idx++) {
    const mod = preFiltered[idx];
    const normalizedTitle = normalizeSearchText(mod.title ?? '');

    let tier: number | null = null;

    if (normalizedTitle === normalizedQuery) {
      tier = 0;
    } else if (normalizedTitle.startsWith(normalizedQuery)) {
      tier = 1;
    } else if (normalizedTitle.includes(normalizedQuery)) {
      tier = 2;
    } else if (queryWords.every((word) => normalizedTitle.includes(word))) {
      tier = 3;
    } else {
      const normalizedMeta = normalizeSearchText(
        `${mod.genre ?? ''} ${mod.categories?.name ?? ''}`
      );
      if (
        normalizedMeta.length > 0 &&
        queryWords.every((word) => normalizedMeta.includes(word))
      ) {
        tier = 4;
      }
    }

    if (tier !== null) {
      ranked.push({ mod, tier, idx });
    }
  }

  ranked.sort((a, b) => {
    if (a.tier !== b.tier) return a.tier - b.tier;
    if (sortBy === 'popular') {
      const diff = (b.mod.download_count ?? 0) - (a.mod.download_count ?? 0);
      if (diff !== 0) return diff;
    } else if (sortBy === 'rating') {
      const diff = (b.mod.rating_avg ?? 0) - (a.mod.rating_avg ?? 0);
      if (diff !== 0) return diff;
    }
    return a.idx - b.idx;
  });

  return ranked.map((entry) => entry.mod);
}

export function buildGenreSummaries(mods: ModListItem[]): GenreSummary[] {
  const map = new Map<
    string,
    { count: number; coverImage: string | null; bestScore: number }
  >();

  for (const mod of mods) {
    const g = (mod.genre ?? '').trim().toLowerCase();
    if (!g) continue;

    const existing = map.get(g) ?? { count: 0, coverImage: null, bestScore: -1 };
    const hasImg = Boolean(mod.image_url && mod.image_url.trim().length > 0);
    const score = hasImg
      ? (mod.is_featured ? 100000 : 0) + (mod.download_count ?? 0)
      : -1;

    map.set(g, {
      count: existing.count + 1,
      coverImage:
        hasImg && (existing.coverImage === null || score > existing.bestScore)
          ? mod.image_url
          : existing.coverImage,
      bestScore: Math.max(existing.bestScore, score),
    });
  }

  return Array.from(map.entries())
    .map(([genre, info]) => ({
      genre,
      count: info.count,
      coverImage: info.coverImage,
    }))
    .sort((a, b) => b.count - a.count);
}
