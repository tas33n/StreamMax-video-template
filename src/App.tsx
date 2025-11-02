import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import CategoryFilters from './components/CategoryFilters';
import MovieGrid from './components/MovieGrid';
import VideoPlayer from './components/VideoPlayer';
import AdBanner from './components/AdBanner';
import TMDBIntegration from './components/TMDBIntegration';
import SearchSuggestions from './components/SearchSuggestions';
import MovieDetailModal from './components/MovieDetailModal';
import TrailerPlayer from './components/TrailerPlayer';
import AdvancedSearch from './components/AdvancedSearch';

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

export interface AdContent {
  id: string;
  title: string;
  description: string;
  image: string;
  cta: string;
  sponsor: string;
}

// Legacy video interface for backward compatibility
export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  videoUrl: string;
  duration: string;
  views: string;
  uploadDate: string;
  channel: string;
  category: string;
  description: string;
}

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredMovies, setFilteredMovies] = useState<Movie[]>([]);
  const [isUsingTMDB, setIsUsingTMDB] = useState(false);
  const [isLoadingMovies, setIsLoadingMovies] = useState(false);
  
  // Modal states
  const [isMovieDetailOpen, setIsMovieDetailOpen] = useState(false);
  const [isTrailerPlayerOpen, setIsTrailerPlayerOpen] = useState(false);
  const [selectedMovieForDetail, setSelectedMovieForDetail] = useState<Movie | null>(null);

  // Ad content for different placement zones
  const adContent: AdContent[] = [
    {
      id: 'ad1',
      title: 'CinemaPlus Premium',
      description: 'Stream movies in 4K quality',
      image: '/images/futuristic_sci_fi_city_neon_thumbnail.jpg',
      cta: 'Start Free Trial',
      sponsor: 'CinemaPlus'
    },
    {
      id: 'ad2', 
      title: 'Movie Collectors Edition',
      description: 'Exclusive collector DVDs and Blu-rays',
      image: '/images/anime_animated_short_film_thumbnail_samurai_blue_kickstarter.jpg',
      cta: 'Shop Now',
      sponsor: 'MovieStore'
    },
    {
      id: 'ad3',
      title: 'Film Festival Pass',
      description: 'Access to exclusive film festivals worldwide',
      image: '/images/majestic_mountain_landscape_nature_documentary_thumbnail.jpg',
      cta: 'Get Pass',
      sponsor: 'FestFlix'
    }
  ];

  useEffect(() => {
    fetch('/data/expanded-movies.json')
      .then(res => res.json())
      .then(data => {
        setMovies(data);
        setFilteredMovies(data);
      })
      .catch(err => console.error('Failed to load movies:', err));
  }, []);

  // Update filtered movies when category or search changes
  useEffect(() => {
    let filtered = movies;
    
    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(movie => movie.category === selectedCategory);
    }
    
    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(movie => 
        movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        movie.director.toLowerCase().includes(searchQuery.toLowerCase()) ||
        movie.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        movie.genre.some(g => g.toLowerCase().includes(searchQuery.toLowerCase())) ||
        movie.cast.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    setFilteredMovies(filtered);
  }, [movies, selectedCategory, searchQuery]);

  // Get unique categories from movies
  const categories = ['All', ...Array.from(new Set(movies.map(movie => movie.category)))];

  // Movie interaction handlers
  const handleMovieClick = (movie: Movie) => {
    setSelectedMovie(movie);
    setIsPlayerOpen(true);
  };

  const handleMovieDetailClick = (movie: Movie) => {
    setSelectedMovieForDetail(movie);
    setIsMovieDetailOpen(true);
  };

  const handlePlayTrailer = (movie: Movie) => {
    setSelectedMovieForDetail(movie);
    setIsMovieDetailOpen(false);
    setIsTrailerPlayerOpen(true);
  };

  const closeMovieDetail = () => {
    setIsMovieDetailOpen(false);
    setSelectedMovieForDetail(null);
  };

  const closeTrailerPlayer = () => {
    setIsTrailerPlayerOpen(false);
    setSelectedMovieForDetail(null);
  };

  const handleClosePlayer = () => {
    setIsPlayerOpen(false);
    setTimeout(() => setSelectedMovie(null), 400);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    
    if (!query.trim()) {
      if (selectedCategory === 'All') {
        setFilteredMovies(movies);
      } else {
        setFilteredMovies(movies.filter(movie => movie.category === selectedCategory));
      }
      return;
    }

    const searchResults = movies.filter(movie => {
      const searchLower = query.toLowerCase();
      return (
        movie.title.toLowerCase().includes(searchLower) ||
        movie.description.toLowerCase().includes(searchLower) ||
        movie.director.toLowerCase().includes(searchLower) ||
        movie.cast.some(actor => actor.toLowerCase().includes(searchLower))
      );
    });
    
    setFilteredMovies(searchResults);
  };

  // Advanced search handlers
  const handleAdvancedSearch = (filteredResults: Movie[]) => {
    setFilteredMovies(filteredResults);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    // Reset to default category filtering
    if (selectedCategory === 'All') {
      setFilteredMovies(movies);
    } else {
      setFilteredMovies(movies.filter(movie => movie.category === selectedCategory));
    }
  };

  const handleDataSourceChange = async (useTMDB: boolean) => {
    setIsLoadingMovies(true);
    setIsUsingTMDB(useTMDB);
    
    try {
      if (useTMDB) {
        // Load from TMDB API
        const { tmdbService } = await import('./services/tmdbService');
        const tmdbMovies = await tmdbService.fetchMoviesBatch('/movie/popular', 100);
        setMovies(tmdbMovies);
        setFilteredMovies(tmdbMovies);
      } else {
        // Load from local data
        const response = await fetch('/data/expanded-movies.json');
        const localMovies = await response.json();
        setMovies(localMovies);
        setFilteredMovies(localMovies);
      }
    } catch (error) {
      console.error('Error loading movies:', error);
      // Fallback to local data on error
      const response = await fetch('/data/expanded-movies.json');
      const localMovies = await response.json();
      setMovies(localMovies);
      setFilteredMovies(localMovies);
      setIsUsingTMDB(false);
    } finally {
      setIsLoadingMovies(false);
    }
  };

  return (
    <div className="min-h-screen bg-background-pure-black font-primary overflow-x-hidden">
      <Navigation 
        onSearch={handleSearch}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      
      {/* TMDB Integration Banner */}
      <div className="container mx-auto px-4 py-4">
        <TMDBIntegration 
          onDataSourceChange={handleDataSourceChange}
          isUsingTMDB={isUsingTMDB}
        />
      </div>
      
      <main className="pt-14 md:pt-16 lg:pt-20">
        {/* Advanced Search Bar */}
        <div className="container mx-auto px-4 py-6">
          <AdvancedSearch 
            movies={movies}
            onSearch={handleAdvancedSearch}
            onClearFilters={handleClearFilters}
          />
        </div>

        {/* Search Suggestions Overlay */}
        {searchQuery.trim() && (
          <SearchSuggestions 
            movies={filteredMovies}
            searchQuery={searchQuery}
            onMovieSelect={handleMovieDetailClick}
          />
        )}

        {/* Hero Section - Only show when not searching */}
        {!searchQuery.trim() && movies.length > 0 && (
          <HeroSection 
            movie={movies[0]} 
            onPlay={() => handleMovieClick(movies[0])}
          />
        )}

        {/* Category Filters */}
        {!searchQuery.trim() && (
          <CategoryFilters 
            categories={categories}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />
        )}

        {/* Main Content Area */}
        <div className="relative">
          {/* Header Ad Banner */}
          <div className="sticky top-16 md:top-20 z-40 bg-background-near-black/90 backdrop-blur-sm border-b border-border-subtle">
            <div className="container mx-auto px-4 py-3">
              <AdBanner 
                ad={adContent[0]}
                variant="banner"
                size="728x90"
              />
            </div>
          </div>

          {/* Movie Grid with Integrated Ad Placement */}
          <MovieGrid 
            movies={filteredMovies}
            onMovieClick={handleMovieDetailClick}
            onPlayTrailer={handlePlayTrailer}
            adContent={adContent}
          />
        </div>
      </main>

      {/* Video Player Modal */}
      {selectedMovie && (
        <VideoPlayer 
          movie={selectedMovie}
          isOpen={isPlayerOpen}
          onClose={handleClosePlayer}
        />
      )}

      {/* Movie Detail Modal */}
      <MovieDetailModal 
        movie={selectedMovieForDetail}
        isOpen={isMovieDetailOpen}
        onClose={closeMovieDetail}
        onPlayTrailer={() => selectedMovieForDetail && handlePlayTrailer(selectedMovieForDetail)}
      />

      {/* Trailer Player */}
      {selectedMovieForDetail && (
        <TrailerPlayer 
          trailerUrl={selectedMovieForDetail.trailer}
          title={selectedMovieForDetail.title}
          isOpen={isTrailerPlayerOpen}
          onClose={closeTrailerPlayer}
        />
      )}

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-primary/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-secondary/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-accent-tertiary/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>
    </div>
  );
}

export default App;