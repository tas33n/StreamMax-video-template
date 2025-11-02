import { useState } from 'react';
import { Play, Clock, Eye, User, Share2, Plus, MoreVertical } from 'lucide-react';
import type { Video } from '../App';

interface VideoCardProps {
  video: Video;
  onClick: () => void;
}

export default function VideoCard({ video, onClick }: VideoCardProps) {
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

  const formatViews = (views: string) => {
    if (views.includes('M')) return views;
    if (views.includes('K')) return views;
    return views;
  };

  return (
    <article 
      onClick={onClick}
      className="group cursor-pointer bg-background-surface-1 rounded-xl border border-border-subtle hover:border-border-moderate transition-all duration-base hover:shadow-card-glow hover:scale-[1.02] active:scale-[0.98] overflow-hidden"
    >
      {/* Thumbnail Container */}
      <div className="relative aspect-video overflow-hidden bg-background-surface-2">
        {/* Loading Placeholder */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-background-surface-2 animate-pulse">
            <div className="w-full h-full bg-gradient-to-r from-background-surface-2 via-background-surface-3 to-background-surface-2 animate-shimmer"></div>
          </div>
        )}
        
        {/* Thumbnail Image */}
        {!imageError ? (
          <img 
            src={video.thumbnail}
            alt={video.title}
            className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-base ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            loading="lazy"
            onLoad={handleImageLoad}
            onError={handleImageError}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-background-surface-3">
            <div className="text-center">
              <Play className="w-12 h-12 text-text-tertiary mx-auto mb-2" />
              <p className="text-text-tertiary text-sm">Video Thumbnail</p>
            </div>
          </div>
        )}
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background-pure-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-base">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-accent-primary/90 rounded-full flex items-center justify-center shadow-glow-accent-sm transform scale-75 group-hover:scale-100 transition-transform duration-base">
              <Play className="w-8 h-8 text-white ml-1" fill="currentColor" />
            </div>
          </div>
        </div>
        
        {/* Duration Badge */}
        <div className="absolute bottom-2 right-2 px-2 py-1 bg-background-pure-black/90 text-white text-xs font-monospace rounded-md backdrop-blur-sm">
          {video.duration}
        </div>
        
        {/* Category Badge */}
        <div className="absolute top-2 left-2">
          <span className="px-2 py-1 bg-accent-secondary/90 text-white text-xs font-medium rounded-md backdrop-blur-sm">
            {video.category}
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
                  <span>Watch Later</span>
                </button>
                <button className="w-full text-left px-3 py-2 text-text-secondary hover:text-text-primary hover:bg-background-surface-2 transition-colors flex items-center space-x-2">
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Metadata */}
      <div className="p-4">
        <h3 className="text-base md:text-lg font-semibold text-text-primary line-clamp-2 leading-tight mb-3 group-hover:text-accent-primary transition-colors duration-fast">
          {video.title}
        </h3>
        
        {/* Channel Info */}
        <div className="flex items-center space-x-2 mb-3">
          <div className="w-6 h-6 bg-gradient-to-br from-accent-tertiary to-accent-cyan rounded-full flex items-center justify-center">
            <User className="w-3 h-3 text-white" />
          </div>
          <p className="text-sm text-text-secondary hover:text-text-primary transition-colors cursor-pointer">
            {video.channel}
          </p>
        </div>
        
        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-text-tertiary">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Eye className="w-4 h-4" />
              <span>{formatViews(video.views)} views</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{video.uploadDate}</span>
            </div>
          </div>
        </div>
        
        {/* Description Preview */}
        {video.description && (
          <p className="text-xs text-text-tertiary mt-2 line-clamp-2">
            {video.description}
          </p>
        )}
      </div>
    </article>
  );
}