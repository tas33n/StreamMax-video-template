import { useState, useEffect } from 'react';
import { Search, Filter, X, ChevronDown, Calendar, Star, Film } from 'lucide-react';
import type { Movie } from '../App';

interface AdvancedSearchProps {
  movies: Movie[];
  onSearch: (filteredMovies: Movie[]) => void;
  onClearFilters: () => void;
}

interface SearchFilters {
  query: string;
  genres: string[];
  yearRange: [number, number];
  ratingRange: [number, number];
  categories: string[];
  runtimeRange: [number, number];
}

export default function AdvancedSearch({ movies, onSearch, onClearFilters }: AdvancedSearchProps) {
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    genres: [],
    yearRange: [1990, 2024],
    ratingRange: [0, 10],
    categories: [],
    runtimeRange: [60, 300] // minutes
  });
  
  const [showFilters, setShowFilters] = useState(false);
  const [availableGenres, setAvailableGenres] = useState<string[]>([]);
  const [availableCategories, setAvailableCategories] = useState<string[]>([]);

  useEffect(() => {
    // Extract unique genres and categories from movies
    const allGenres = Array.from(new Set(movies.flatMap(movie => movie.genre))).sort();
    const allCategories = Array.from(new Set(movies.map(movie => movie.category))).sort();
    
    setAvailableGenres(allGenres);
    setAvailableCategories(allCategories);
  }, [movies]);

  useEffect(() => {
    // Apply filters whenever they change
    applyFilters();
  }, [filters, movies]);

  const applyFilters = () => {
    let filteredMovies = movies.filter(movie => {
      // Text search
      if (filters.query) {
        const query = filters.query.toLowerCase();
        const matchesQuery = 
          movie.title.toLowerCase().includes(query) ||
          movie.description.toLowerCase().includes(query) ||
          movie.director.toLowerCase().includes(query) ||
          movie.cast.some(actor => actor.toLowerCase().includes(query));
        
        if (!matchesQuery) return false;
      }

      // Genre filter
      if (filters.genres.length > 0) {
        const hasMatchingGenre = filters.genres.some(genre => 
          movie.genre.includes(genre)
        );
        if (!hasMatchingGenre) return false;
      }

      // Category filter
      if (filters.categories.length > 0) {
        if (!filters.categories.includes(movie.category)) return false;
      }

      // Year range filter
      const movieYear = movie.year;
      if (movieYear < filters.yearRange[0] || movieYear > filters.yearRange[1]) {
        return false;
      }

      // Rating range filter
      if (movie.rating < filters.ratingRange[0] || movie.rating > filters.ratingRange[1]) {
        return false;
      }

      // Runtime filter (convert runtime to minutes)
      const runtimeMinutes = parseRuntimeToMinutes(movie.runtime);
      if (runtimeMinutes < filters.runtimeRange[0] || runtimeMinutes > filters.runtimeRange[1]) {
        return false;
      }

      return true;
    });

    onSearch(filteredMovies);
  };

  const parseRuntimeToMinutes = (runtime: string): number => {
    if (runtime === 'Unknown') return 120; // default
    const match = runtime.match(/(\d+)h?\s*(\d+)?m?/);
    if (match) {
      const hours = parseInt(match[1] || '0');
      const minutes = parseInt(match[2] || '0');
      return hours * 60 + minutes;
    }
    return 120;
  };

  const handleGenreToggle = (genre: string) => {
    setFilters(prev => ({
      ...prev,
      genres: prev.genres.includes(genre)
        ? prev.genres.filter(g => g !== genre)
        : [...prev.genres, genre]
    }));
  };

  const handleCategoryToggle = (category: string) => {
    setFilters(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category]
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      query: '',
      genres: [],
      yearRange: [1990, 2024],
      ratingRange: [0, 10],
      categories: [],
      runtimeRange: [60, 300]
    });
    setShowFilters(false);
    onClearFilters();
  };

  const hasActiveFilters = filters.genres.length > 0 || filters.categories.length > 0 || 
    filters.query !== '' || filters.yearRange[0] > 1990 || filters.yearRange[1] < 2024 ||
    filters.ratingRange[0] > 0 || filters.ratingRange[1] < 10;

  return (
    <div className="relative">
      {/* Main Search Bar */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-text-tertiary" />
        </div>
        
        <input
          type="text"
          placeholder="Search movies, directors, actors..."
          value={filters.query}
          onChange={(e) => setFilters(prev => ({ ...prev, query: e.target.value }))}
          className="
            w-full pl-12 pr-24 py-4 
            bg-background-surface-1 border border-border-subtle rounded-xl
            text-text-primary placeholder-text-tertiary
            focus:outline-none focus:ring-2 focus:ring-accent-primary focus:border-transparent
            text-base md:text-lg
          "
        />
        
        {/* Filter toggle button */}
        <div className="absolute inset-y-0 right-0 flex items-center space-x-2 pr-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`
              flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors
              ${showFilters 
                ? 'bg-accent-primary text-white' 
                : 'bg-background-surface-2 text-text-secondary hover:bg-background-surface-3'
              }
            `}
          >
            <Filter className="w-4 h-4" />
            <span className="hidden sm:inline text-sm font-medium">Filters</span>
            {hasActiveFilters && (
              <span className="w-2 h-2 bg-white rounded-full"></span>
            )}
          </button>
        </div>
      </div>

      {/* Advanced Filters Panel */}
      {showFilters && (
        <div className="absolute top-full left-0 right-0 mt-4 bg-background-surface-1 border border-border-subtle rounded-xl shadow-card-hover p-6 z-40">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-text-primary">Advanced Filters</h3>
            <button
              onClick={clearAllFilters}
              className="text-text-secondary hover:text-text-primary transition-colors text-sm font-medium"
            >
              Clear All
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Genres */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-3">
                Genres
              </label>
              <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
                {availableGenres.map(genre => (
                  <button
                    key={genre}
                    onClick={() => handleGenreToggle(genre)}
                    className={`
                      px-3 py-1 rounded-full text-sm font-medium transition-colors
                      ${filters.genres.includes(genre)
                        ? 'bg-accent-primary text-white'
                        : 'bg-background-surface-2 text-text-secondary hover:bg-background-surface-3'
                      }
                    `}
                  >
                    {genre}
                  </button>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-3">
                Categories
              </label>
              <div className="flex flex-wrap gap-2">
                {availableCategories.map(category => (
                  <button
                    key={category}
                    onClick={() => handleCategoryToggle(category)}
                    className={`
                      px-3 py-1 rounded-full text-sm font-medium transition-colors capitalize
                      ${filters.categories.includes(category)
                        ? 'bg-accent-secondary text-white'
                        : 'bg-background-surface-2 text-text-secondary hover:bg-background-surface-3'
                      }
                    `}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Year Range */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-3">
                Release Year
              </label>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-text-secondary w-16">From:</span>
                  <input
                    type="range"
                    min="1990"
                    max="2024"
                    value={filters.yearRange[0]}
                    onChange={(e) => setFilters(prev => ({
                      ...prev,
                      yearRange: [parseInt(e.target.value), prev.yearRange[1]]
                    }))}
                    className="flex-1 h-2 bg-background-surface-3 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="text-sm text-text-secondary w-12">{filters.yearRange[0]}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-text-secondary w-16">To:</span>
                  <input
                    type="range"
                    min="1990"
                    max="2024"
                    value={filters.yearRange[1]}
                    onChange={(e) => setFilters(prev => ({
                      ...prev,
                      yearRange: [prev.yearRange[0], parseInt(e.target.value)]
                    }))}
                    className="flex-1 h-2 bg-background-surface-3 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="text-sm text-text-secondary w-12">{filters.yearRange[1]}</span>
                </div>
              </div>
            </div>

            {/* Rating Range */}
            <div>
              <label className="block text-sm font-medium text-text-primary mb-3">
                Rating
              </label>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-text-secondary w-16">Min:</span>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    step="0.1"
                    value={filters.ratingRange[0]}
                    onChange={(e) => setFilters(prev => ({
                      ...prev,
                      ratingRange: [parseFloat(e.target.value), prev.ratingRange[1]]
                    }))}
                    className="flex-1 h-2 bg-background-surface-3 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="text-sm text-text-secondary w-12">{filters.ratingRange[0].toFixed(1)}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-text-secondary w-16">Max:</span>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    step="0.1"
                    value={filters.ratingRange[1]}
                    onChange={(e) => setFilters(prev => ({
                      ...prev,
                      ratingRange: [prev.ratingRange[0], parseFloat(e.target.value)]
                    }))}
                    className="flex-1 h-2 bg-background-surface-3 rounded-lg appearance-none cursor-pointer"
                  />
                  <span className="text-sm text-text-secondary w-12">{filters.ratingRange[1].toFixed(1)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
