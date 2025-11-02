import { useState } from 'react';
import { Play, Clock, Star, Calendar, User, Share2, Plus, MoreVertical, Film } from 'lucide-react';
import type { Movie } from '../App';

interface MovieCardProps {
  movie: Movie;
  onClick: () => void;
  onPlayTrailer?: () => void;
}

export default function MovieCard({ movie, onClick, onPlayTrailer }: MovieCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [showActions, setShowActions] = useState(false);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  const formatViews = (views: number) => {
    if (views >= 1000000) {
      return `${(views / 1000000).toFixed(1)}M`;
    }
    if (views >= 1000) {
      return `${(views / 1000).toFixed(0)}K`;
    }
    return views.toString();
  };

  const getGenreColor = (genre: string) => {
    const colors = {
      'Action': 'bg-red-500/90',
      'Adventure': 'bg-green-500/90',
      'Animation': 'bg-purple-500/90',
      'Biography': 'bg-blue-500/90',
      'Comedy': 'bg-yellow-500/90',
      'Crime': 'bg-gray-500/90',
      'Drama': 'bg-indigo-500/90',
      'Fantasy': 'bg-pink-500/90',
      'History': 'bg-orange-500/90',
      'Horror': 'bg-red-700/90',
      'Romance': 'bg-rose-500/90',
      'Sci-Fi': 'bg-cyan-500/90',
      'Thriller': 'bg-orange-600/90',
      'Family': 'bg-emerald-500/90',
      'blockbuster': 'bg-yellow-600/90',
      'trending': 'bg-pink-600/90',
      'popular': 'bg-red-600/90',
      'classic': 'bg-amber-600/90'
    };
    return colors[genre] || 'bg-background-surface-3/90';
  };

  return (
    <article 
      onClick={onClick}
      className="
        group cursor-pointer 
        bg-background-surface-1 
        rounded-xl 
        border border-border-subtle 
        hover:border-border-moderate 
        transition-all duration-base 
        hover:shadow-card-glow 
        hover:scale-[1.02] 
        active:scale-[0.98] 
        overflow-hidden 
        w-full
      "
    >
      {/* Movie Poster Container with Fixed Aspect Ratio */}
      <div className="relative aspect-[2/3] overflow-hidden bg-background-surface-2">
        {/* Loading Placeholder */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-background-surface-2 animate-pulse">
            <div className="w-full h-full bg-gradient-to-r from-background-surface-2 via-background-surface-3 to-background-surface-2 animate-shimmer"></div>
          </div>
        )}
        
        {/* Movie Poster Image */}
        {!imageError ? (
          <img 
            src={movie.poster}
            alt={movie.title}
            className={`
              w-full h-full object-cover 
              group-hover:scale-105 transition-transform duration-base 
              ${imageLoaded ? 'opacity-100' : 'opacity-0'}
            `}
            loading="lazy"
            onLoad={handleImageLoad}
            onError={handleImageError}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-background-surface-3">
            <div className="text-center p-4">
              <Film className="w-12 h-12 text-text-tertiary mx-auto mb-2" />
              <p className="text-text-tertiary text-sm leading-tight">Movie Poster</p>
            </div>
          </div>
        )}
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background-pure-black/80 via-background-pure-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-base">
          <div className="absolute inset-0 flex items-center justify-center">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                if (onPlayTrailer) {
                  onPlayTrailer();
                } else {
                  onClick();
                }
              }}
              className="w-16 h-16 bg-accent-primary/90 rounded-full flex items-center justify-center shadow-glow-accent-sm transform scale-75 group-hover:scale-100 transition-transform duration-base"
            >
              <Play className="w-8 h-8 text-white ml-1" fill="currentColor" />
            </button>
          </div>
        </div>
        
        {/* Rating Badge */}
        <div className="absolute bottom-2 left-2 flex items-center space-x-1 px-2 py-1 bg-background-pure-black/90 text-white text-xs font-medium rounded-md backdrop-blur-sm">
          <Star className="w-3 h-3 fill-current text-yellow-400" />
          <span>{movie.rating.toFixed(1)}</span>
        </div>
        
        {/* Category Badge */}
        <div className="absolute top-2 left-2">
          <span className={`px-2 py-1 ${getGenreColor(movie.category)} text-white text-xs font-medium rounded-md backdrop-blur-sm`}>
            {movie.category}
          </span>
        </div>
        
        {/* Actions Menu */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-base">
          <div className="relative">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowActions(!showActions);
              }}
              className="w-8 h-8 bg-background-pure-black/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-background-pure-black transition-colors"
            >
              <MoreVertical className="w-4 h-4" />
            </button>
            
            {/* Actions Dropdown */}
            {showActions && (
              <div className="absolute top-full mt-2 right-0 w-40 bg-background-surface-1 border border-border-subtle rounded-lg shadow-card-hover py-2 z-10">
                <button className="w-full text-left px-3 py-2 text-text-secondary hover:text-text-primary hover:bg-background-surface-2 transition-colors flex items-center space-x-2">
                  <Plus className="w-4 h-4" />
                  <span className="text-sm">Watchlist</span>
                </button>
                <button className="w-full text-left px-3 py-2 text-text-secondary hover:text-text-primary hover:bg-background-surface-2 transition-colors flex items-center space-x-2">
                  <Share2 className="w-4 h-4" />
                  <span className="text-sm">Share</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Movie Information */}
      <div className="p-3 md:p-4">
        {/* Movie Title - Fixed Text Overflow */}
        <h3 className="
          text-sm md:text-base font-semibold text-text-primary 
          line-clamp-2 leading-tight mb-2 md:mb-3 
          group-hover:text-accent-primary transition-colors duration-fast
          min-h-[2.5rem] md:min-h-[3rem]
        ">
          {movie.title}
        </h3>
        
        {/* Director */}
        <div className="flex items-center space-x-2 mb-2">
          <div className="w-5 h-5 bg-gradient-to-br from-accent-secondary to-accent-primary rounded-full flex items-center justify-center">
            <User className="w-2.5 h-2.5 text-white" />
          </div>
          <p className="text-xs md:text-sm text-text-secondary truncate">
            {movie.director}
          </p>
        </div>
        
        {/* Movie Meta Information */}
        <div className="flex items-center justify-between text-xs text-text-tertiary mb-3">
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              <Calendar className="w-3 h-3" />
              <span>{movie.year}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span className="hidden sm:inline">{movie.runtime}</span>
              <span className="sm:hidden">{movie.runtime.split('h')[0]}h</span>
            </div>
          </div>
          <div className="text-xs">
            {formatViews(movie.views)}
          </div>
        </div>
        
        {/* Genre Tags - Fixed Layout */}
        <div className="flex flex-wrap gap-1 mb-3">
          {movie.genre.slice(0, 2).map((genre, index) => (
            <span 
              key={index}
              className="px-2 py-0.5 bg-background-surface-2 text-text-tertiary text-xs rounded-full"
            >
              {genre}
            </span>
          ))}
          {movie.genre.length > 2 && (
            <span className="px-2 py-0.5 bg-background-surface-2 text-text-tertiary text-xs rounded-full">
              +{movie.genre.length - 2}
            </span>
          )}
        </div>
        
        {/* Cast Information - Hidden on small screens */}
        {movie.cast.length > 0 && (
          <p className="text-xs text-text-tertiary line-clamp-1 mb-2 hidden md:block">
            Cast: {movie.cast.slice(0, 2).join(', ')}
            {movie.cast.length > 2 && ` +${movie.cast.length - 2} more`}
          </p>
        )}
        
        {/* Movie Description - Truncated */}
        <p className="text-xs text-text-tertiary line-clamp-2 leading-relaxed">
          {movie.description}
        </p>
      </div>
    </article>
  );
}