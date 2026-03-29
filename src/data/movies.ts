// =============================================================================
// CINESTREAM PRO - Movie Data with Unsplash Images
// =============================================================================

import { Movie, Genre, Provider } from '../types';
type Quality = '480p' | '720p' | '1080p' | '2160p';
type QualityLinks = Record<Quality, string>;

const posterImages = [
  'https://images.unsplash.com/photo-1489599092520-6b180d2cd4a7?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1509281373149-e957c6296406?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1460881680093-7c8e23ac0621?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1535016120720-40c646be5580?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1512070679279-8988d32161be?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1599566150163-29194dcabd36?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1560109947-543149eceb16?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1533613220915-609f661a6fe1?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1559583109-3e7968136c99?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1504805572947-34fad45aed93?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1565106430482-8f6e74349ca1?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1572177215152-32f247303126?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1513106580091-1d82408b8cd6?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1503095396549-807759245b35?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1560807707-8cc77767d783?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1455399659367-5701df9g1e0d?w=300&h=450&fit=crop',
];

const descriptions = [
  'A gripping tale of suspense and mystery that will keep you on the edge of your seat throughout the entire runtime.',
  'An epic adventure across dimensions where heroes must unite against impossible odds to save the universe.',
  'A thought-provoking drama exploring the human condition through stunning visuals and masterful storytelling.',
  'A heart-pounding thriller that challenges everything you thought you knew about reality and perception.',
  'An emotional journey through time and space, where love transcends the boundaries of the cosmos.',
  'A breathtaking spectacle combining cutting-edge technology with deeply human storytelling.',
  'A dark psychological exploration of obsession, power, and the lengths people go to achieve their dreams.',
  'An action-packed story of redemption, sacrifice, and the courage to stand against overwhelming evil.',
];

const casts = [
  ['John Smith', 'Emily Davis', 'Robert Chen', 'Maria Santos'],
  ['James Wilson', 'Sarah Johnson', 'Michael Brown', 'Lisa Wang'],
  ['David Lee', 'Jessica Miller', 'Thomas Anderson', 'Ana Rodriguez'],
  ['Chris Taylor', 'Amanda White', 'Kevin Harris', 'Priya Patel'],
];

const directors = ['Christopher Nolan', 'James Cameron', 'Denis Villeneuve', 'Ridley Scott', 'Ava DuVernay', 'Ryan Coogler', 'Taika Waititi', 'Greta Gerwig'];
const languages = ['English', 'Spanish', 'French', 'Korean', 'Japanese', 'Hindi', 'German', 'Italian'];
const countries = ['USA', 'UK', 'Canada', 'Australia', 'France', 'South Korea', 'Japan', 'India'];
const providers = ['Netflix', 'Prime Video', 'Disney+', 'HBO Max', 'Apple TV+', 'Hulu', 'Paramount+', 'Peacock'];

interface CatalogEntry {
  title: string;
  year: string;
  rating?: number;
  popularity?: number;
  genre: string;
  genres: string[];
  type: 'movie' | 'series' | 'tv-show';
  duration?: string;
  seasons?: number;
  episodes?: number;
  posterLandscape: string; // 16:9
  posterPortrait: string; // 9:16
  streamLinks: QualityLinks;
  downloadLinks: QualityLinks;
}

const movieData = [
  { title: 'The Dark Knight Returns', genre: 'Action', year: '2024', type: 'movie', duration: '2h 34m' },
  { title: 'Interstellar Dreams', genre: 'Sci-Fi', year: '2024', type: 'movie', duration: '2h 49m' },
  { title: 'Blade Runner 2099', genre: 'Sci-Fi', year: '2024', type: 'series', seasons: 2, episodes: 16 },
  { title: 'The Matrix Awakens', genre: 'Action', year: '2023', type: 'movie', duration: '2h 22m' },
  { title: 'Inception: Limbo', genre: 'Thriller', year: '2024', type: 'movie', duration: '2h 15m' },
  { title: 'Dune: Part III', genre: 'Sci-Fi', year: '2025', type: 'movie', duration: '2h 57m' },
  { title: 'Avatar: New Horizons', genre: 'Sci-Fi', year: '2025', type: 'movie', duration: '3h 12m' },
  { title: 'Spider-Verse Legacy', genre: 'Action', year: '2024', type: 'movie', duration: '2h 6m' },
  { title: 'Black Panther Forever', genre: 'Action', year: '2024', type: 'movie', duration: '2h 41m' },
  { title: 'Guardians United', genre: 'Comedy', year: '2024', type: 'movie', duration: '2h 3m' },
  { title: 'Stranger Things S5', genre: 'Horror', year: '2025', type: 'series', seasons: 5, episodes: 9 },
  { title: 'The Last of Us S2', genre: 'Drama', year: '2025', type: 'series', seasons: 2, episodes: 7 },
  { title: 'Oppenheimer 2', genre: 'Drama', year: '2025', type: 'movie', duration: '3h 5m' },
  { title: 'Barbie Universe', genre: 'Comedy', year: '2024', type: 'movie', duration: '1h 54m' },
  { title: 'Mission Impossible VIII', genre: 'Action', year: '2025', type: 'movie', duration: '2h 38m' },
  { title: 'John Wick 5', genre: 'Action', year: '2025', type: 'movie', duration: '2h 21m' },
  { title: 'Severance S3', genre: 'Thriller', year: '2025', type: 'series', seasons: 3, episodes: 10 },
  { title: 'House of Dragon S3', genre: 'Drama', year: '2025', type: 'series', seasons: 3, episodes: 8 },
  { title: 'The Bear S4', genre: 'Drama', year: '2025', type: 'series', seasons: 4, episodes: 10 },
  { title: 'Fallout S2', genre: 'Sci-Fi', year: '2025', type: 'series', seasons: 2, episodes: 8 },
  { title: 'Deadpool 4', genre: 'Action', year: '2025', type: 'movie', duration: '2h 7m' },
  { title: 'Fantastic Four', genre: 'Action', year: '2025', type: 'movie', duration: '2h 19m' },
  { title: 'The Penguin S2', genre: 'Drama', year: '2025', type: 'series', seasons: 2, episodes: 8 },
  { title: 'Shogun S2', genre: 'Drama', year: '2025', type: 'series', seasons: 2, episodes: 10 },
  { title: 'Presumed Innocent S2', genre: 'Thriller', year: '2025', type: 'series', seasons: 2, episodes: 8 },
  { title: 'The Terror S3', genre: 'Horror', year: '2025', type: 'series', seasons: 3, episodes: 10 },
  { title: 'Andor S3', genre: 'Sci-Fi', year: '2025', type: 'series', seasons: 3, episodes: 12 },
  { title: 'Bosch S10', genre: 'Thriller', year: '2025', type: 'series', seasons: 10, episodes: 8 },
  { title: 'Echo Valley', genre: 'Thriller', year: '2025', type: 'movie', duration: '1h 58m' },
  { title: 'The Gorge', genre: 'Action', year: '2025', type: 'movie', duration: '2h 11m' },
  { title: 'Fear Street: Prom Queen', genre: 'Horror', year: '2025', type: 'movie', duration: '1h 41m' },
  { title: 'Now You See Me 3', genre: 'Thriller', year: '2025', type: 'movie', duration: '2h 14m' },
  { title: 'Glass Onion 2', genre: 'Comedy', year: '2025', type: 'movie', duration: '2h 9m' },
  { title: 'Knives Out 4', genre: 'Comedy', year: '2025', type: 'movie', duration: '2h 17m' },
  { title: 'A Quiet Place III', genre: 'Horror', year: '2025', type: 'movie', duration: '1h 45m' },
  { title: 'Us 2', genre: 'Horror', year: '2025', type: 'movie', duration: '1h 56m' },
  { title: 'Nope 2', genre: 'Horror', year: '2025', type: 'movie', duration: '2h 12m' },
  { title: 'Killers of the Flower Moon 2', genre: 'Drama', year: '2025', type: 'movie', duration: '3h 8m' },
  { title: 'Poor Things Sequel', genre: 'Drama', year: '2025', type: 'movie', duration: '2h 25m' },
  { title: 'Past Lives 2', genre: 'Drama', year: '2025', type: 'movie', duration: '1h 48m' },
  { title: 'Blue Eye Samurai S2', genre: 'Action', year: '2025', type: 'series', seasons: 2, episodes: 8 },
  { title: 'Arcane S3', genre: 'Action', year: '2025', type: 'series', seasons: 3, episodes: 9 },
  { title: 'Cyberpunk Edgerunners 2', genre: 'Sci-Fi', year: '2025', type: 'series', seasons: 2, episodes: 10 },
  { title: 'Solo Leveling S2', genre: 'Action', year: '2025', type: 'series', seasons: 2, episodes: 13 },
  { title: 'Chainsaw Man S3', genre: 'Action', year: '2025', type: 'series', seasons: 3, episodes: 24 },
  { title: 'Vinland Saga S3', genre: 'Drama', year: '2025', type: 'series', seasons: 3, episodes: 24 },
  { title: 'Attack on Titan Movie', genre: 'Action', year: '2025', type: 'movie', duration: '2h 37m' },
  { title: 'Demon Slayer: Infinity', genre: 'Action', year: '2025', type: 'movie', duration: '2h 17m' },
  { title: 'One Piece Live Action S2', genre: 'Action', year: '2025', type: 'series', seasons: 2, episodes: 10 },
  { title: 'Squid Game S3', genre: 'Thriller', year: '2025', type: 'series', seasons: 3, episodes: 7 },
];

const createQualityLinks = (slug: string): QualityLinks => ({
  '480p': `https://player.example.com/embed/${slug}?quality=480p`,
  '720p': `https://player.example.com/embed/${slug}?quality=720p`,
  '1080p': `https://player.example.com/embed/${slug}?quality=1080p`,
  '2160p': `https://player.example.com/embed/${slug}?quality=2160p`,
});

const catalogEntries: CatalogEntry[] = movieData.map((m, i) => {
  const slug = m.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const portrait = posterImages[i % posterImages.length];
  const landscape = `https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1280&h=720&fit=crop&sig=${i + 7}`;
  const qualityLinks = createQualityLinks(slug);
  return {
    title: m.title,
    year: m.year,
    rating: parseFloat((7.4 + (i % 15) * 0.14).toFixed(1)),
    popularity: 500 + i * 37,
    genre: m.genre,
    genres: [m.genre, i % 2 === 0 ? 'Trending' : 'Popular'],
    type: (m.type as 'movie' | 'series') ?? 'movie',
    duration: (m as any).duration,
    seasons: (m as any).seasons,
    episodes: (m as any).episodes,
    posterLandscape: landscape,
    posterPortrait: portrait,
    streamLinks: qualityLinks,
    downloadLinks: qualityLinks,
  };
});

// Add or edit entries here with complete metadata and direct links.
catalogEntries[0] = {
  title: 'The Dark Knight Returns',
  year: '2024',
  rating: 9.1,
  popularity: 9876,
  genre: 'Action',
  genres: ['Action', 'Thriller', 'Trending'],
  type: 'movie',
  duration: '2h 34m',
  posterLandscape: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1280&h=720&fit=crop',
  posterPortrait: 'https://images.unsplash.com/photo-1489599092520-6b180d2cd4a7?w=720&h=1280&fit=crop',
  streamLinks: {
    '480p': 'https://player.example.com/embed/the-dark-knight-returns?quality=480p',
    '720p': 'https://player.example.com/embed/the-dark-knight-returns?quality=720p',
    '1080p': 'https://player.example.com/embed/the-dark-knight-returns?quality=1080p',
    '2160p': 'https://player.example.com/embed/the-dark-knight-returns?quality=2160p',
  },
  downloadLinks: {
    '480p': 'https://download.example.com/the-dark-knight-returns-480p.mp4',
    '720p': 'https://download.example.com/the-dark-knight-returns-720p.mp4',
    '1080p': 'https://download.example.com/the-dark-knight-returns-1080p.mp4',
    '2160p': 'https://download.example.com/the-dark-knight-returns-2160p.mp4',
  },
};

catalogEntries[1] = {
  title: 'Interstellar Dreams',
  year: '2024',
  rating: 8.7,
  popularity: 9022,
  genre: 'Sci-Fi',
  genres: ['Sci-Fi', 'Drama', 'Popular'],
  type: 'movie',
  duration: '2h 49m',
  posterLandscape: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1280&h=720&fit=crop',
  posterPortrait: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=720&h=1280&fit=crop',
  streamLinks: {
    '480p': 'https://player.example.com/embed/interstellar-dreams?quality=480p',
    '720p': 'https://player.example.com/embed/interstellar-dreams?quality=720p',
    '1080p': 'https://player.example.com/embed/interstellar-dreams?quality=1080p',
    '2160p': 'https://player.example.com/embed/interstellar-dreams?quality=2160p',
  },
  downloadLinks: {
    '480p': 'https://download.example.com/interstellar-dreams-480p.mp4',
    '720p': 'https://download.example.com/interstellar-dreams-720p.mp4',
    '1080p': 'https://download.example.com/interstellar-dreams-1080p.mp4',
    '2160p': 'https://download.example.com/interstellar-dreams-2160p.mp4',
  },
};

export const allMovies: Movie[] = catalogEntries.map((entry, i) => ({
  id: i + 1,
  title: entry.title,
  year: entry.year,
  rating: entry.rating ?? parseFloat((7.5 + Math.random() * 2.5).toFixed(1)),
  popularity: entry.popularity ?? 500 + i * 20,
  duration: entry.type === 'movie'
    ? (entry.duration || '2h 00m')
    : `${entry.seasons || 1}S · ${entry.episodes || 10}E`,
  genre: entry.genre,
  genres: entry.genres,
  image: entry.posterPortrait,
  posterLandscape: entry.posterLandscape,
  posterPortrait: entry.posterPortrait,
  badge: i % 4 === 0 ? 'new' : i % 5 === 0 ? 'top' : i % 7 === 0 ? '4k' : i % 11 === 0 ? 'hdr' : 'hd',
  description: descriptions[i % descriptions.length],
  cast: casts[i % casts.length],
  director: directors[i % directors.length],
  type: entry.type,
  seasons: entry.seasons,
  episodes: entry.episodes,
  language: languages[i % languages.length],
  country: countries[i % countries.length],
  provider: providers[i % providers.length],
  streamLinks: entry.streamLinks,
  downloadLinks: entry.downloadLinks,
}));

export const genres: Genre[] = [
  {
    id: 'trending',
    name: 'Trending Now',
    icon: '🔥',
    movies: allMovies.slice(0, 30),
  },
  {
    id: 'action',
    name: 'Action & Adventure',
    icon: '⚡',
    movies: allMovies.filter(m => m.genre === 'Action'),
  },
  {
    id: 'drama',
    name: 'Drama',
    icon: '🎭',
    movies: allMovies.filter(m => m.genre === 'Drama'),
  },
  {
    id: 'comedy',
    name: 'Comedy',
    icon: '😂',
    movies: allMovies.filter(m => m.genre === 'Comedy'),
  },
  {
    id: 'horror',
    name: 'Horror',
    icon: '👻',
    movies: allMovies.filter(m => m.genre === 'Horror'),
  },
  {
    id: 'scifi',
    name: 'Sci-Fi',
    icon: '🚀',
    movies: allMovies.filter(m => m.genre === 'Sci-Fi'),
  },
  {
    id: 'new',
    name: 'New Releases',
    icon: '✨',
    movies: allMovies.filter(m => m.year === '2025'),
  },
  {
    id: 'toprated',
    name: 'Top Rated',
    icon: '⭐',
    movies: [...allMovies].sort((a, b) => b.rating - a.rating).slice(0, 30),
  },
];

export const streamingProviders: Provider[] = [
  {
    id: 'netflix',
    name: 'Netflix',
    logo: 'N',
    color: '#E50914',
    count: 6832,
    description: 'Stream award-winning series, movies, and more',
    category: 'streaming',
  },
  {
    id: 'prime',
    name: 'Prime Video',
    logo: 'P',
    color: '#00A8E0',
    count: 5241,
    description: 'Original series, movies, and live events',
    category: 'streaming',
  },
  {
    id: 'disney',
    name: 'Disney+',
    logo: 'D+',
    color: '#0063E5',
    count: 4128,
    description: 'Disney, Pixar, Marvel, Star Wars & National Geographic',
    category: 'streaming',
  },
  {
    id: 'hbo',
    name: 'HBO Max',
    logo: 'HBO',
    color: '#6B2D8B',
    count: 3891,
    description: 'Premium HBO originals and blockbuster movies',
    category: 'premium',
  },
  {
    id: 'apple',
    name: 'Apple TV+',
    logo: '🍎',
    color: '#555555',
    count: 1893,
    description: 'Original stories from the most creative minds in TV and film',
    category: 'premium',
  },
  {
    id: 'hulu',
    name: 'Hulu',
    logo: 'H',
    color: '#1CE783',
    count: 4532,
    description: 'Live TV, sports, and on-demand entertainment',
    category: 'streaming',
  },
  {
    id: 'paramount',
    name: 'Paramount+',
    logo: 'P+',
    color: '#0064FF',
    count: 3210,
    description: 'Hit shows, exclusive originals, live sports and news',
    category: 'streaming',
  },
  {
    id: 'peacock',
    name: 'Peacock',
    logo: '🦚',
    color: '#F47B2A',
    count: 2891,
    description: 'NBC, Universal, and original content',
    category: 'free',
  },
  {
    id: 'crunchyroll',
    name: 'Crunchyroll',
    logo: 'CR',
    color: '#FF6C00',
    count: 4100,
    description: 'The world\'s largest anime streaming library',
    category: 'streaming',
  },
  {
    id: 'mubi',
    name: 'MUBI',
    logo: 'M',
    color: '#E0274E',
    count: 840,
    description: 'Curated selection of hand-picked films',
    category: 'premium',
  },
  {
    id: 'shudder',
    name: 'Shudder',
    logo: 'S',
    color: '#1B1B1B',
    count: 1200,
    description: 'Exclusive horror, thriller and supernatural content',
    category: 'streaming',
  },
  {
    id: 'discovery',
    name: 'Discovery+',
    logo: 'D',
    color: '#0073CF',
    count: 2670,
    description: 'Real life entertainment and top factual content',
    category: 'streaming',
  },
];

export const heroMovies = allMovies.slice(0, 5).map(m => ({
  ...m,
  backdropImage: m.posterLandscape || [
    'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&h=1080&fit=crop',
  ][allMovies.indexOf(m) % 5],
}));
