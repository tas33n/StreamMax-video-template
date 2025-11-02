import TMDB_CONFIG from '../config/tmdb';

// TMDB API Integration Service
// This service provides real-time movie data fetching from The Movie Database

export interface TMDBMovie {
  id: number;
  title: string;
  overview: string;
  genre_ids: number[];
  release_date: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  popularity: number;
  video: boolean;
  adult: boolean;
  original_language: string;
  original_title: string;
  vote_count: number;
}

export interface TMDBVideo {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official: boolean;
  published_at: string;
}

export interface TMDBGenre {
  id: number;
  name: string;
}

export interface TMDBResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

class TMDBService {
  private baseUrl = TMDB_CONFIG.BASE_URL;
  private imageBaseUrl = TMDB_CONFIG.IMAGE_BASE_URL;
  private apiKey: string | null = null;

  constructor(apiKey?: string) {
    this.apiKey = apiKey || TMDB_CONFIG.API_KEY;
  }

  setApiKey(apiKey: string) {
    this.apiKey = apiKey;
  }

  private async fetchWithErrorHandling(endpoint: string): Promise<any> {
    if (!this.apiKey) {
      throw new Error('TMDB API key not set. Please provide your API key.');
    }

    const url = `${this.baseUrl}${endpoint}&api_key=${this.apiKey}`;
    
    try {
      const response = await fetch(url);
      
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('Invalid TMDB API key. Please check your API key.');
        }
        throw new Error(`TMDB API request failed: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('TMDB API Error:', error);
      throw error;
    }
  }

  // Get popular movies
  async getPopularMovies(page: number = 1): Promise<TMDBResponse<TMDBMovie>> {
    return this.fetchWithErrorHandling(`/movie/popular?page=${page}`);
  }

  // Get trending movies
  async getTrendingMovies(page: number = 1): Promise<TMDBResponse<TMDBMovie>> {
    return this.fetchWithErrorHandling(`/trending/movie/week?page=${page}`);
  }

  // Get top rated movies
  async getTopRatedMovies(page: number = 1): Promise<TMDBResponse<TMDBMovie>> {
    return this.fetchWithErrorHandling(`/movie/top_rated?page=${page}`);
  }

  // Get upcoming movies
  async getUpcomingMovies(page: number = 1): Promise<TMDBResponse<TMDBMovie>> {
    return this.fetchWithErrorHandling(`/movie/upcoming?page=${page}`);
  }

  // Search movies
  async searchMovies(query: string, page: number = 1): Promise<TMDBResponse<TMDBMovie>> {
    return this.fetchWithErrorHandling(`/search/movie?query=${encodeURIComponent(query)}&page=${page}`);
  }

  // Get movie details
  async getMovieDetails(movieId: number): Promise<any> {
    return this.fetchWithErrorHandling(`/movie/${movieId}`);
  }

  // Get movie videos (trailers)
  async getMovieVideos(movieId: number): Promise<TMDBVideo[]> {
    const response = await this.fetchWithErrorHandling(`/movie/${movieId}/videos`);
    return response.results || [];
  }

  // Get movie cast
  async getMovieCredits(movieId: number): Promise<any> {
    return this.fetchWithErrorHandling(`/movie/${movieId}/credits`);
  }

  // Get genres
  async getGenres(): Promise<TMDBGenre[]> {
    const response = await this.fetchWithErrorHandling('/genre/movie/list');
    return response.genres || [];
  }

  // Convert TMDB movie to our Movie interface
  transformToMovie(tmdbMovie: TMDBMovie, genreMap: Record<number, string>, videos: TMDBVideo[]): any {
    const trailer = videos.find(v => v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser'));
    const trailerUrl = trailer ? `https://www.youtube.com/embed/${trailer.key}` : '';
    
    return {
      id: tmdbMovie.id.toString(),
      title: tmdbMovie.title,
      description: tmdbMovie.overview || '',
      genre: tmdbMovie.genre_ids.map(id => genreMap[id] || 'Unknown').slice(0, 3),
      rating: tmdbMovie.vote_average,
      year: parseInt(tmdbMovie.release_date.split('-')[0]) || new Date().getFullYear(),
      runtime: 'Unknown', // Will be populated if we fetch details
      director: 'Unknown', // Will be populated if we fetch credits
      cast: [], // Will be populated if we fetch credits
      poster: tmdbMovie.poster_path ? `${this.imageBaseUrl}/w500${tmdbMovie.poster_path}` : '',
      backdrop: tmdbMovie.backdrop_path ? `${this.imageBaseUrl}/original${tmdbMovie.backdrop_path}` : '',
      trailer: trailerUrl,
      trailerType: trailer ? 'youtube' : 'none',
      views: Math.floor(tmdbMovie.popularity * 100000), // Convert popularity to view count
      category: this.getCategoryFromGenres(tmdbMovie.genre_ids, genreMap),
      popularity: tmdbMovie.popularity
    };
  }

  public getCategoryFromGenres(genreIds: number[], genreMap: Record<number, string>): string {
    const genres = genreIds.map(id => genreMap[id] || 'Unknown');
    
    if (genres.includes('Action')) return 'action';
    if (genres.includes('Animation')) return 'animation';
    if (genres.includes('Drama')) return 'drama';
    if (genres.includes('Comedy')) return 'comedy';
    if (genres.includes('Horror')) return 'horror';
    if (genres.includes('Sci-Fi')) return 'sci-fi';
    if (genres.includes('Thriller')) return 'thriller';
    if (genres.includes('Romance')) return 'romance';
    if (genres.includes('Fantasy')) return 'fantasy';
    
    return 'other';
  }

  // Get high-quality poster URL
  getPosterUrl(posterPath: string | null, size: string = 'w500'): string | null {
    if (!posterPath) return null;
    return `${this.imageBaseUrl}/${size}${posterPath}`;
  }

  // Get high-quality backdrop URL
  getBackdropUrl(backdropPath: string | null, size: string = 'original'): string | null {
    if (!backdropPath) return null;
    return `${this.imageBaseUrl}/${size}${backdropPath}`;
  }

  // Batch fetch movies with detailed information
  async fetchMoviesBatch(endpoint: string, count: number = 50): Promise<any[]> {
    const movies: any[] = [];
    const genres = await this.getGenres();
    const genreMap = genres.reduce((acc, genre) => {
      acc[genre.id] = genre.name;
      return acc;
    }, {} as Record<number, string>);

    let page = 1;
    while (movies.length < count) {
      const response = await this.fetchWithErrorHandling(`${endpoint}?page=${page}`);
      
      for (const movie of response.results) {
        try {
          // Fetch detailed information for each movie
          const [details, videos] = await Promise.all([
            this.getMovieDetails(movie.id),
            this.getMovieVideos(movie.id)
          ]);

          // Get credits for director and cast
          const credits = await this.getMovieCredits(movie.id);
          const director = credits.crew.find((person: any) => person.job === 'Director')?.name || 'Unknown';
          const cast = credits.cast.slice(0, 3).map((person: any) => person.name);

          // Enhance the movie data with details
          const enhancedMovie = {
            id: movie.id.toString(),
            title: details.title || movie.title,
            description: details.overview || movie.overview || '',
            genre: movie.genre_ids.slice(0, 3).map((id: number) => genreMap[id] || 'Unknown'),
            rating: movie.vote_average,
            year: parseInt((details.release_date || movie.release_date).split('-')[0]) || new Date().getFullYear(),
            runtime: details.runtime ? `${Math.floor(details.runtime / 60)}h ${details.runtime % 60}m` : 'Unknown',
            director: director,
            cast: cast,
            poster: movie.poster_path ? this.getPosterUrl(movie.poster_path, 'w500') : '',
            backdrop: movie.backdrop_path ? this.getBackdropUrl(movie.backdrop_path, 'original') : '',
            trailer: videos.find(v => v.site === 'YouTube' && v.type === 'Trailer') 
              ? `https://www.youtube.com/embed/${videos.find(v => v.site === 'YouTube' && v.type === 'Trailer')?.key}` 
              : '',
            trailerType: 'youtube',
            views: Math.floor(movie.popularity * 100000),
            category: this.getCategoryFromGenres(movie.genre_ids, genreMap),
            popularity: movie.popularity
          };

          movies.push(enhancedMovie);
          
          // Break if we have enough movies
          if (movies.length >= count) break;
          
        } catch (error) {
          console.warn(`Failed to fetch details for movie ${movie.id}:`, error);
          // Continue with basic data if detailed fetch fails
          movies.push(this.transformToMovie(movie, genreMap, []));
          if (movies.length >= count) break;
        }
      }
      
      page++;
      if (page > 20) break; // Prevent excessive API calls
    }

    return movies.slice(0, count);
  }

  // Check if API key is available
  isConfigured(): boolean {
    return !!this.apiKey;
  }
}

// Create singleton instance
export const tmdbService = new TMDBService();

// Export convenience functions
export const configureTMDB = (apiKey: string) => {
  tmdbService.setApiKey(apiKey);
  // Also update the TMDB configuration
  TMDB_CONFIG.API_KEY = apiKey;
};

export const isTMDBConfigured = () => {
  return tmdbService.isConfigured();
};

// Error types for better error handling
export class TMDBError extends Error {
  constructor(message: string, public code?: string) {
    super(message);
    this.name = 'TMDBError';
  }
}
