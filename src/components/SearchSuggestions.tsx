import { Clock, TrendingUp, User, Hash, Star, Calendar } from 'lucide-react';
import type { Movie } from '../App';

interface SearchSuggestionsProps {
  movies: Movie[];
  searchQuery: string;
  onMovieSelect: (movie: Movie) => void;
}

export default function SearchSuggestions({ movies, searchQuery, onMovieSelect }: SearchSuggestionsProps) {
  // Filter movies that match the search query
  const matchingMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    movie.director.toLowerCase().includes(searchQuery.toLowerCase()) ||
    movie.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    movie.genre.some(g => g.toLowerCase().includes(searchQuery.toLowerCase())) ||
    movie.cast.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Get unique directors and genres from matching movies
  const matchingDirectors = Array.from(new Set(
    movies
      .filter(movie => movie.director.toLowerCase().includes(searchQuery.toLowerCase()))
      .map(movie => movie.director)
  ));

  const matchingGenres = Array.from(new Set(
    movies
      .filter(movie => movie.genre.some(g => g.toLowerCase().includes(searchQuery.toLowerCase())))
      .flatMap(movie => movie.genre)
  ));

  // Mock trending searches (in real app, this would come from API)
  const trendingSearches = [
    'Action Movies',
    'Comedy Films',
    'Drama Series',
    'Sci-Fi Movies',
    'Horror Movies',
    'Romance Films',
    'Documentaries',
    'Animation'
  ];

  if (!searchQuery.trim()) return null;

  return (
    <div className="fixed top-16 md:top-20 left-0 right-0 z-40 bg-background-near-black/95 backdrop-blur-lg border-b border-border-subtle">
      <div className="container mx-auto px-4 py-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Video Results */}
          <div>
            <h3 className="text-sm font-semibold text-text-primary mb-3 flex items-center space-x-2">
              <Star className="w-4 h-4" />
              <span>Movies</span>
            </h3>
            <div className="space-y-2">
              {matchingMovies.slice(0, 4).map((movie) => (
                <button
                  key={movie.id}
                  onClick={() => onMovieSelect(movie)}
                  className="w-full text-left p-3 hover:bg-background-surface-1 rounded-lg transition-colors duration-fast group"
                >
                  <div className="flex space-x-3">
                    <div className="w-16 h-20 rounded-md overflow-hidden bg-background-surface-2 flex-shrink-0">
                      <img 
                        src={movie.poster} 
                        alt={movie.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-base"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-text-primary line-clamp-2 group-hover:text-accent-primary transition-colors">
                        {movie.title}
                      </h4>
                      <p className="text-xs text-text-secondary flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{movie.year}</span>
                        <span className="mx-1">•</span>
                        <Star className="w-3 h-3 fill-current text-yellow-400" />
                        <span>{movie.rating}</span>
                      </p>
                    </div>
                  </div>
                </button>
              ))}
              {matchingMovies.length === 0 && (
                <p className="text-xs text-text-tertiary italic">No movies found</p>
              )}
            </div>
          </div>

          {/* Directors */}
          <div>
            <h3 className="text-sm font-semibold text-text-primary mb-3 flex items-center space-x-2">
              <User className="w-4 h-4" />
              <span>Directors</span>
            </h3>
            <div className="space-y-2">
              {matchingDirectors.slice(0, 4).map((director, index) => (
                <button
                  key={index}
                  className="w-full text-left p-2 hover:bg-background-surface-1 rounded-lg transition-colors duration-fast text-sm text-text-secondary hover:text-text-primary"
                >
                  {director}
                </button>
              ))}
              {matchingDirectors.length === 0 && (
                <p className="text-xs text-text-tertiary italic">No directors found</p>
              )}
            </div>
          </div>

          {/* Trending & Categories */}
          <div>
            <h3 className="text-sm font-semibold text-text-primary mb-3 flex items-center space-x-2">
              <TrendingUp className="w-4 h-4" />
              <span>Trending</span>
            </h3>
            <div className="space-y-2">
              {trendingSearches.slice(0, 4).map((trend, index) => (
                <button
                  key={index}
                  className="w-full text-left p-2 hover:bg-background-surface-1 rounded-lg transition-colors duration-fast text-sm text-text-secondary hover:text-text-primary"
                >
                  <div className="flex items-center space-x-2">
                    <Hash className="w-3 h-3" />
                    <span>{trend}</span>
                  </div>
                </button>
              ))}
            </div>

            {matchingGenres.length > 0 && (
              <div className="mt-4">
                <h4 className="text-xs font-medium text-text-secondary mb-2">Genres</h4>
                <div className="flex flex-wrap gap-2">
                  {matchingGenres.map((genre) => (
                    <span
                      key={genre}
                      className="px-2 py-1 bg-background-surface-1 text-text-tertiary text-xs rounded-full border border-border-subtle"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Recent Searches */}
        <div className="mt-6 pt-4 border-t border-border-subtle">
          <h3 className="text-sm font-semibold text-text-primary mb-3 flex items-center space-x-2">
            <Clock className="w-4 h-4" />
            <span>Recent Searches</span>
          </h3>
          <div className="flex flex-wrap gap-2">
            {['Action Movies', 'Comedy Films', 'Drama Series', 'Sci-Fi Movies'].map((search, index) => (
              <button
                key={index}
                className="px-3 py-1 bg-background-surface-1 hover:bg-background-surface-2 text-text-secondary hover:text-text-primary text-sm rounded-full border border-border-subtle transition-colors duration-fast"
              >
                {search}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}