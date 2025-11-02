import { useState, useEffect } from 'react';
import { Play, Info, Star, TrendingUp, Calendar, Clock, User } from 'lucide-react';
import type { Movie } from '../App';

interface HeroSectionProps {
  movie: Movie;
  onPlay: () => void;
}

export default function HeroSection({ movie, onPlay }: HeroSectionProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative h-[320px] md:h-[480px] lg:h-[560px] bg-background-pure-black overflow-hidden">
      {/* Background with Parallax Effect */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-background-pure-black via-background-pure-black/80 to-transparent z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background-pure-black via-transparent to-background-pure-black/40 z-10"></div>
        
        {/* Animated Background Image */}
        <div className="absolute inset-0 transform scale-110 transition-transform duration-[20s] ease-out hover:scale-105">
          <img 
            src={movie.backdrop}
            alt={movie.title}
            className="w-full h-full object-cover filter brightness-75 contrast-110"
          />
        </div>
        
        {/* Animated Overlay Effects */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-accent-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center z-20">
        <div className="container mx-auto px-4">
          <div className={`max-w-3xl transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            {/* Trending Badge */}
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex items-center space-x-1 px-3 py-1 bg-accent-primary/20 backdrop-blur-sm rounded-full border border-accent-primary/30">
                <TrendingUp className="w-4 h-4 text-accent-primary" />
                <span className="text-sm text-accent-primary font-medium">Trending Now</span>
              </div>
              <div className="flex items-center space-x-1 px-3 py-1 bg-background-surface-1/50 backdrop-blur-sm rounded-full border border-border-subtle">
                <Star className="w-4 h-4 text-yellow-400" />
                <span className="text-sm text-text-secondary font-medium">{movie.rating}/10</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-text-primary mb-4 leading-tight">
              <span className="bg-gradient-to-r from-text-primary to-text-bright bg-clip-text text-transparent">
                {movie.title}
              </span>
            </h1>

            {/* Description */}
            {movie.description && (
              <p className="text-lg md:text-xl text-text-secondary mb-6 line-clamp-3 max-w-2xl leading-relaxed">
                {movie.description}
              </p>
            )}

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-6 mb-8">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-accent-tertiary to-accent-cyan rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-text-primary font-medium">{movie.director}</p>
                  <p className="text-text-tertiary text-sm">Director</p>
                </div>
              </div>
              
              <div className="h-8 w-px bg-border-subtle"></div>
              
              <div className="flex items-center space-x-6 text-sm text-text-secondary">
                <span className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>{movie.year}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{movie.runtime}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Star className="w-4 h-4 fill-current text-yellow-400" />
                  <span>{movie.rating}</span>
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <button 
                onClick={onPlay}
                className="group flex items-center space-x-3 px-8 py-4 bg-accent-primary hover:bg-accent-primary-hover text-white font-semibold rounded-xl shadow-glow-accent-sm hover:shadow-glow-accent transition-all duration-base hover:scale-105 active:scale-[0.98]"
              >
                <Play className="w-6 h-6 group-hover:scale-110 transition-transform" fill="currentColor" />
                <span className="text-lg">Watch Now</span>
              </button>
              
              <button className="flex items-center space-x-2 px-6 py-4 bg-background-surface-1/80 hover:bg-background-surface-2 text-text-primary font-medium rounded-xl border border-border-subtle hover:border-border-moderate transition-all duration-base backdrop-blur-sm">
                <Info className="w-5 h-5" />
                <span>More Info</span>
              </button>
            </div>

            {/* Quality Indicators */}
            <div className="flex items-center space-x-4 mt-6">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-accent-emerald rounded-full animate-pulse"></div>
                <span className="text-sm text-text-secondary">HD Quality</span>
              </div>
              <div className="w-px h-4 bg-border-subtle"></div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-accent-cyan rounded-full"></div>
                <span className="text-sm text-text-secondary">Ad-Free</span>
              </div>
              <div className="w-px h-4 bg-border-subtle"></div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-accent-rose rounded-full"></div>
                <span className="text-sm text-text-secondary">Subtitles Available</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex flex-col items-center space-y-2 text-text-tertiary animate-bounce">
          <span className="text-sm">Discover More</span>
          <div className="w-6 h-10 border-2 border-text-tertiary rounded-full flex justify-center">
            <div className="w-1 h-3 bg-text-tertiary rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
}