import { supabase } from '../lib/supabase';
import { ModDetailItem, ModListItem } from '../types/game';

const PAGE_SIZE = 1000;

const LIST_COLUMNS =
  'id, title, image_url, short_desc, category_id, file_size, game_version, is_online, download_count, rating_avg, rating_count, created_at, ram_req, genre, is_featured, categories(name)';

const VISITOR_STORAGE_KEY = 'gaming_omar_visitor_id';

export function getSafeHttpUrl(rawUrl?: string | null): string | null {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function isInstallerPackageUrl(rawUrl?: string | null): boolean {
  const safe = getSafeHttpUrl(rawUrl);
  if (!safe) return false;
  return /\.(xapk|apks)(\?.*|#.*)?$/i.test(safe);
}

export async function fetchAllPublishedMods(
  onProgress?: (loadedCount: number) => void
): Promise<ModListItem[]> {
  const allRows: ModListItem[] = [];
  let from = 0;

  while (true) {
    const to = from + PAGE_SIZE - 1;
    const { data, error } = await supabase
      .from('mods')
      .select(LIST_COLUMNS)
      .eq('is_published', true)
      .order('created_at', { ascending: false })
      .order('id', { ascending: false })
      .range(from, to);

    if (error) {
      throw new Error(error.message || 'Failed to load games from Supabase.');
    }

    const batch = (data ?? []) as unknown as ModListItem[];
    allRows.push(...batch);
    onProgress?.(allRows.length);

    if (batch.length < PAGE_SIZE) {
      break;
    }

    from += PAGE_SIZE;
  }

  return allRows;
}

export async function fetchModDetailsById(modId: string): Promise<ModDetailItem> {
  const { data, error } = await supabase
    .from('mods')
    .select('*, categories(name)')
    .eq('id', modId)
    .single();

  if (error) {
    throw new Error(error.message || 'Failed to load game details.');
  }

  return data as unknown as ModDetailItem;
}

export function getOrCreateVisitorId(): string {
  try {
    const existing = window.localStorage.getItem(VISITOR_STORAGE_KEY);
    if (existing && existing.trim().length > 0) {
      return existing;
    }
    const generated =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `visitor_${Math.random().toString(36).slice(2)}_${Date.now()}`;
    window.localStorage.setItem(VISITOR_STORAGE_KEY, generated);
    return generated;
  } catch {
    return `visitor_ephemeral_${Date.now()}`;
  }
}

function getTodayUtcKey(modId: string): string {
  const day = new Date().toISOString().slice(0, 10);
  return `gaming_omar_dl_${modId}_${day}`;
}

export function hasCountedDownloadToday(modId: string): boolean {
  try {
    return window.localStorage.getItem(getTodayUtcKey(modId)) === '1';
  } catch {
    return false;
  }
}

function markDownloadCountedToday(modId: string): void {
  try {
    window.localStorage.setItem(getTodayUtcKey(modId), '1');
  } catch {
    // Ignore storage quota issues
  }
}

export interface DownloadCountResult {
  downloadCount: number | null;
  rpcLimitation: string | null;
}

export async function recordModDownloadAndRefreshCount(
  modId: string
): Promise<DownloadCountResult> {
  let rpcLimitation: string | null = null;
  const visitorId = getOrCreateVisitorId();

  if (!hasCountedDownloadToday(modId)) {
    const { error: rpcError } = await supabase.rpc('increment_mod_download', {
      target_mod_id: modId,
      voter_id: visitorId,
    });

    if (rpcError) {
      rpcLimitation = `Download counter RPC unavailable (${rpcError.message}).`;
    } else {
      markDownloadCountedToday(modId);
    }
  }

  const { data: refreshed, error: readError } = await supabase
    .from('mods')
    .select('download_count')
    .eq('id', modId)
    .single();

  if (readError) {
    return {
      downloadCount: null,
      rpcLimitation: rpcLimitation ?? `Could not refresh download count (${readError.message}).`,
    };
  }

  const count =
    typeof refreshed?.download_count === 'number' ? refreshed.download_count : null;

  return {
    downloadCount: count,
    rpcLimitation,
  };
}
