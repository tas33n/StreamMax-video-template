import MovieCard from './MovieCard';
import AdBanner from './AdBanner';
import type { Movie, AdContent } from '../App';

interface MovieGridProps {
  movies: Movie[];
  onMovieClick: (movie: Movie) => void;
  onPlayTrailer?: (movie: Movie) => void;
  adContent: AdContent[];
}

export default function MovieGrid({ movies, onMovieClick, onPlayTrailer, adContent }: MovieGridProps) {
  // Enhanced ad placement strategy for movies
  const getAdPlacement = (index: number, total: number) => {
    // Strategic ad placement: every 6th position, plus additional placements
    if ((index + 1) % 6 === 0) return 'native';
    if ((index + 1) % 12 === 0) return 'sidebar';
    if ((index + 1) % 18 === 0) return 'banner';
    return null;
  };

  const renderMovieWithAd = (movie: Movie, index: number, totalMovies: number) => {
    const adType = getAdPlacement(index, totalMovies);
    const adIndex = Math.floor(index / 6) % adContent.length;
    
    return (
      <div key={movie.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
        <MovieCard 
          movie={movie} 
          onClick={() => onMovieClick(movie)}
          onPlayTrailer={onPlayTrailer ? () => onPlayTrailer(movie) : undefined}
        />
        
        {/* Native Ad Card */}
        {adType === 'native' && (
          <div className="mt-4 md:mt-6">
            <AdBanner 
              ad={adContent[adIndex]}
              variant="native"
              size="300x250"
            />
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="container mx-auto px-3 py-6 md:px-4 md:py-8">
      {/* Enhanced Grid Layout for Mobile-First Design */}
      <div className="
        grid 
        grid-cols-1 
        xs:grid-cols-1 
        sm:grid-cols-2 
        md:grid-cols-3 
        lg:grid-cols-4 
        xl:grid-cols-4 
        2xl:grid-cols-5 
        gap-3 md:gap-4 lg:gap-6
      ">
        {movies.map((movie, index) => renderMovieWithAd(movie, index, movies.length))}
      </div>
      
      {/* Additional Ad Zones for Large Screens */}
      {movies.length > 0 && (
        <div className="mt-8 md:mt-12 space-y-8">
          {/* Mid-page Banner Ad */}
          <div className="flex justify-center px-4">
            <AdBanner 
              ad={adContent[0]}
              variant="banner"
              size="728x90"
            />
          </div>
          
          {/* Large Ad Placement for Desktop */}
          <div className="hidden lg:block">
            <div className="flex justify-center px-4">
              <AdBanner 
                ad={adContent[1]}
                variant="banner"
                size="728x90"
              />
            </div>
          </div>
        </div>
      )}
      
      {/* Loading State */}
      {movies.length === 0 && (
        <div className="text-center py-16">
          <div className="inline-block w-8 h-8 border-2 border-accent-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="text-text-secondary mt-4">Loading movies...</p>
        </div>
      )}
      
      {/* No Results State */}
      {movies.length === 0 && (
        <div className="text-center py-16">
          <div className="text-4xl mb-4">🎬</div>
          <h3 className="text-xl font-semibold text-text-primary mb-2">No movies found</h3>
          <p className="text-text-secondary">Try adjusting your search or category filters</p>
        </div>
      )}
    </div>
  );
}