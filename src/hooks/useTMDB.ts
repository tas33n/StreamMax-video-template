// Custom React hook for TMDB API integration
import { useState, useEffect, useCallback } from 'react';
import { tmdbService, configureTMDB, isTMDBConfigured, type TMDBMovie } from '../services/tmdbService';

export interface Movie {
  id: string;
  title: string;
  description: string;
  genre: string[];
  rating: number;
  year: number;
  runtime: string;
  director: string;
  cast: string[];
  poster: string;
  backdrop: string;
  trailer: string;
  trailerType: string;
  views: number;
  category: string;
  popularity: number;
}

export function useTMDBMovies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isConfigured, setIsConfigured] = useState(false);

  useEffect(() => {
    setIsConfigured(isTMDBConfigured());
  }, []);

  const loadMovies = useCallback(async (endpoint: string = '/movie/popular', count: number = 50) => {
    if (!isTMDBConfigured()) {
      setError('TMDB API key not configured. Please provide your TMDB API key.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const movies = await tmdbService.fetchMoviesBatch(endpoint, count);
      setMovies(movies);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load movies from TMDB';
      setError(errorMessage);
      console.error('TMDB loading error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadPopularMovies = useCallback(() => {
    return loadMovies('/movie/popular', 100);
  }, [loadMovies]);

  const loadTrendingMovies = useCallback(() => {
    return loadMovies('/trending/movie/week', 100);
  }, [loadMovies]);

  const loadTopRatedMovies = useCallback(() => {
    return loadMovies('/movie/top_rated', 100);
  }, [loadMovies]);

  const loadUpcomingMovies = useCallback(() => {
    return loadMovies('/movie/upcoming', 100);
  }, [loadMovies]);

  const searchMovies = useCallback(async (query: string): Promise<Movie[]> => {
    if (!isTMDBConfigured()) {
      setError('TMDB API key not configured. Please provide your TMDB API key.');
      return [];
    }

    try {
      const response = await tmdbService.searchMovies(query);
      const genres = await tmdbService.getGenres();
      const genreMap = genres.reduce((acc, genre) => {
        acc[genre.id] = genre.name;
        return acc;
      }, {} as Record<number, string>);

      return response.results.map(movie => 
        tmdbService.transformToMovie(movie, genreMap, [])
      );
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to search movies';
      setError(errorMessage);
      return [];
    }
  }, []);

  const loadMovieDetails = useCallback(async (movieId: number) => {
    if (!isTMDBConfigured()) {
      throw new Error('TMDB API key not configured');
    }

    try {
      const [details, videos, credits] = await Promise.all([
        tmdbService.getMovieDetails(movieId),
        tmdbService.getMovieVideos(movieId),
        tmdbService.getMovieCredits(movieId)
      ]);

      const genres = await tmdbService.getGenres();
      const genreMap = genres.reduce((acc, genre) => {
        acc[genre.id] = genre.name;
        return acc;
      }, {} as Record<number, string>);

      const director = credits.crew.find((person: any) => person.job === 'Director')?.name || 'Unknown';
      const cast = credits.cast.slice(0, 3).map((person: any) => person.name);
      const trailer = videos.find(v => v.site === 'YouTube' && v.type === 'Trailer');
      const trailerUrl = trailer ? `https://www.youtube.com/embed/${trailer.key}` : '';

      return {
        id: movieId.toString(),
        title: details.title,
        description: details.overview || '',
        genre: details.genres.slice(0, 3).map((g: any) => g.name),
        rating: details.vote_average,
        year: parseInt(details.release_date.split('-')[0]) || new Date().getFullYear(),
        runtime: `${Math.floor(details.runtime / 60)}h ${details.runtime % 60}m`,
        director: director,
        cast: cast,
        poster: details.poster_path ? tmdbService.getPosterUrl(details.poster_path, 'w500') || '' : '',
        backdrop: details.backdrop_path ? tmdbService.getBackdropUrl(details.backdrop_path, 'original') || '' : '',
        trailer: trailerUrl,
        trailerType: 'youtube',
        views: Math.floor(details.popularity * 100000),
        category: tmdbService.getCategoryFromGenres(
          details.genres.map((g: any) => g.id), 
          genreMap
        ),
        popularity: details.popularity
      };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load movie details';
      setError(errorMessage);
      throw err;
    }
  }, []);

  return {
    movies,
    loading,
    error,
    isConfigured,
    loadMovies,
    loadPopularMovies,
    loadTrendingMovies,
    loadTopRatedMovies,
    loadUpcomingMovies,
    searchMovies,
    loadMovieDetails,
    setError: setError
  };
}

// Hook for TMDB configuration
export function useTMDBConfig() {
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [isConfigured, setIsConfigured] = useState(false);

  useEffect(() => {
    setIsConfigured(isTMDBConfigured());
  }, []);

  const configureApiKey = useCallback((key: string) => {
    if (key.trim()) {
      configureTMDB(key.trim());
      setApiKey(key.trim());
      setIsConfigured(true);
      setError(null);
    }
  }, []);

  const [error, setError] = useState<string | null>(null);

  const validateApiKey = useCallback(async (key: string): Promise<boolean> => {
    try {
      configureTMDB(key.trim());
      await tmdbService.getGenres();
      return true;
    } catch (err) {
      setError('Invalid TMDB API key or API key request failed');
      return false;
    }
  }, []);

  return {
    apiKey,
    isConfigured,
    error,
    configureApiKey,
    validateApiKey,
    setError
  };
}

// Hook for loading static movies with TMDB fallback
export function useMovies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [source, setSource] = useState<'static' | 'tmdb'>('static');

  const loadMovies = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // First try to load from TMDB if configured
      if (isTMDBConfigured()) {
        try {
          const tmdbMovies = await tmdbService.fetchMoviesBatch('/movie/popular', 100);
          setMovies(tmdbMovies);
          setSource('tmdb');
          setLoading(false);
          return;
        } catch (tmdbError) {
          console.warn('TMDB loading failed, falling back to static data:', tmdbError);
          // Continue to static fallback
        }
      }

      // Fallback to static data
      const response = await fetch('/data/expanded-movies.json');
      if (!response.ok) {
        throw new Error(`Failed to load static movies: ${response.status}`);
      }
      
      const staticMovies = await response.json();
      setMovies(staticMovies);
      setSource('static');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load movies';
      setError(errorMessage);
      console.error('Movies loading error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMovies();
  }, [loadMovies]);

  return {
    movies,
    loading,
    error,
    source,
    reload: loadMovies
  };
}
