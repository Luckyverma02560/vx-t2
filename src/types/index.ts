// =============================================================================
// CINESTREAM PRO - Type Definitions
// =============================================================================

export interface Movie {
  id: number;
  title: string;
  year: string;
  rating: number;
  popularity: number;
  duration: string;
  genre: string;
  genres: string[];
  image: string;
  posterLandscape?: string;
  posterPortrait?: string;
  badge?: 'new' | 'top' | '4k' | 'hdr' | 'hd';
  description?: string;
  cast?: string[];
  director?: string;
  type?: 'movie' | 'series' | 'tv-show';
  seasons?: number;
  episodes?: number;
  language?: string;
  country?: string;
  provider?: string;
  streamLinks?: Record<'480p' | '720p' | '1080p' | '2160p', string>;
  downloadLinks?: Record<'480p' | '720p' | '1080p' | '2160p', string>;
}

export interface Genre {
  id: string;
  name: string;
  icon: string;
  movies: Movie[];
}

export interface Provider {
  id: string;
  name: string;
  logo: string;
  color: string;
  count: number;
  description: string;
  category: 'streaming' | 'premium' | 'free';
}

export interface NavLink {
  name: string;
  href: string;
  active?: boolean;
  icon?: string;
}

export interface FooterColumn {
  title: string;
  links: { name: string; href: string }[];
}

export interface SocialLink {
  name: string;
  icon: React.ReactNode;
  href: string;
}

export interface FilterState {
  type: string;
  genre: string;
  year: string;
  language: string;
  rating: string;
  sort: string;
}
