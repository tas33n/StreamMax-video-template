import { X, Play, Star, Calendar, Clock, User, Share2, Plus, Download } from 'lucide-react';
import type { Movie } from '../App';

interface MovieDetailModalProps {
  movie: Movie | null;
  isOpen: boolean;
  onClose: () => void;
  onPlayTrailer?: () => void;
}

export default function MovieDetailModal({ movie, isOpen, onClose, onPlayTrailer }: MovieDetailModalProps) {
  if (!isOpen || !movie) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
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
      'Action': 'bg-red-500',
      'Adventure': 'bg-green-500',
      'Animation': 'bg-purple-500',
      'Biography': 'bg-blue-500',
      'Comedy': 'bg-yellow-500',
      'Crime': 'bg-gray-500',
      'Drama': 'bg-indigo-500',
      'Fantasy': 'bg-pink-500',
      'History': 'bg-orange-500',
      'Horror': 'bg-red-700',
      'Romance': 'bg-rose-500',
      'Sci-Fi': 'bg-cyan-500',
      'Thriller': 'bg-orange-600',
      'Family': 'bg-emerald-500',
      'blockbuster': 'bg-yellow-600',
      'trending': 'bg-pink-600',
      'popular': 'bg-red-600',
      'classic': 'bg-amber-600'
    };
    return colors[genre] || 'bg-background-surface-3';
  };

  return (
    <div 
      className="fixed inset-0 bg-background-pure-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      <div className="
        bg-background-surface-1 
        rounded-2xl 
        max-w-4xl w-full max-h-[90vh] 
        overflow-hidden
        border border-border-subtle
        shadow-card-hover
        animate-fade-in
      ">
        {/* Header with backdrop image */}
        <div className="relative h-64 md:h-80 overflow-hidden">
          {movie.backdrop ? (
            <img 
              src={movie.backdrop} 
              alt={movie.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-background-surface-2 to-background-surface-3 flex items-center justify-center">
              <div className="text-center">
                <Calendar className="w-16 h-16 text-text-tertiary mx-auto mb-4" />
                <p className="text-text-tertiary text-lg">Movie Backdrop</p>
              </div>
            </div>
          )}
          
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background-surface-1 via-background-surface-1/50 to-transparent" />
          
          {/* Close button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 bg-background-pure-black/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-background-pure-black transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>
          
          {/* Play trailer button */}
          {movie.trailer && (
            <button 
              onClick={onPlayTrailer}
              className="absolute inset-0 flex items-center justify-center group"
            >
              <div className="w-20 h-20 bg-accent-primary/90 rounded-full flex items-center justify-center shadow-glow-accent-md transform scale-75 group-hover:scale-100 transition-transform duration-base backdrop-blur-sm">
                <Play className="w-10 h-10 text-white ml-1" fill="currentColor" />
              </div>
            </button>
          )}
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 max-h-[calc(90vh-320px)] overflow-y-auto">
          {/* Title and basic info */}
          <div className="mb-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <h1 className="text-2xl md:text-3xl font-bold text-text-primary mb-2 md:mb-0">
                {movie.title}
              </h1>
              
              {/* Rating and year */}
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1 px-3 py-1 bg-accent-primary/20 text-accent-primary rounded-lg">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-semibold">{movie.rating.toFixed(1)}</span>
                </div>
                <span className="text-text-secondary font-medium">{movie.year}</span>
              </div>
            </div>
            
            {/* Meta information */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-text-secondary mb-4">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>{movie.runtime}</span>
              </div>
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>{movie.director}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>{formatViews(movie.views)} views</span>
              </div>
            </div>
            
            {/* Genre badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              {movie.genre.map((genre, index) => (
                <span 
                  key={index}
                  className={`px-3 py-1 ${getGenreColor(genre)} text-white text-sm rounded-full font-medium`}
                >
                  {genre}
                </span>
              ))}
              <span className="px-3 py-1 bg-background-surface-3 text-text-tertiary text-sm rounded-full font-medium">
                {movie.category}
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-text-primary mb-3">Synopsis</h3>
            <p className="text-text-secondary leading-relaxed">
              {movie.description}
            </p>
          </div>

          {/* Cast */}
          {movie.cast.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-text-primary mb-3">Cast</h3>
              <div className="flex flex-wrap gap-2">
                {movie.cast.map((actor, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1 bg-background-surface-2 text-text-secondary text-sm rounded-lg"
                  >
                    {actor}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3 pt-6 border-t border-border-subtle">
            <button className="flex items-center space-x-2 px-6 py-3 bg-accent-primary text-white font-medium rounded-lg hover:bg-accent-primary/90 transition-colors">
              <Plus className="w-5 h-5" />
              <span>Add to Watchlist</span>
            </button>
            
            <button className="flex items-center space-x-2 px-6 py-3 bg-background-surface-2 text-text-primary font-medium rounded-lg hover:bg-background-surface-3 transition-colors">
              <Share2 className="w-5 h-5" />
              <span>Share</span>
            </button>
            
            {movie.trailer && (
              <button 
                onClick={onPlayTrailer}
                className="flex items-center space-x-2 px-6 py-3 bg-background-surface-2 text-text-primary font-medium rounded-lg hover:bg-background-surface-3 transition-colors"
              >
                <Download className="w-5 h-5" />
                <span>Download Trailer</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
