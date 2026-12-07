export type Language = 'en' | 'fr' | 'ar';

export type AppPage = 'home' | 'catalog' | 'categories';

export type SortOption = 'newest' | 'popular' | 'rating';

export type OnlineFilter = 'all' | 'online' | 'offline';

export interface ModCategoryRelation {
  name: string;
}

export interface DownloadFileEntry {
  label?: string;
  size?: string;
  url?: string;
}

export interface ModListItem {
  id: string;
  title: string;
  image_url: string | null;
  short_desc: string | null;
  category_id: string | null;
  file_size: string | null;
  game_version: string | null;
  is_online: boolean | null;
  download_count: number | null;
  rating_avg: number | null;
  rating_count: number | null;
  created_at: string;
  ram_req: string | null;
  genre: string | null;
  is_featured: boolean | null;
  categories: ModCategoryRelation | null;
  isSampleFallback?: boolean;
}

export interface ModDetailItem extends ModListItem {
  description: string | null;
  download_type: 'storage' | 'external' | string | null;
  file_url: string | null;
  external_url: string | null;
  youtube_url: string | null;
  gpu_compat: string | null;
  link_drive: string | null;
  link_mega: string | null;
  download_files: DownloadFileEntry[] | null;
  screenshots: string[] | null;
  is_published: boolean | null;
}

export interface GenreSummary {
  genre: string;
  count: number;
  coverImage: string | null;
}
