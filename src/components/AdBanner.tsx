import { ExternalLink } from 'lucide-react';
import type { AdContent } from '../App';

interface AdBannerProps {
  ad: AdContent;
  variant: 'banner' | 'native' | 'sidebar';
  size: '728x90' | '300x250' | '160x600';
}

export default function AdBanner({ ad, variant, size }: AdBannerProps) {
  const sizeClasses = {
    'banner': 'h-24 md:h-20',
    'native': 'h-48',
    'sidebar': 'h-64'
  };

  const variantStyles = {
    banner: 'bg-background-surface-1 border border-border-subtle rounded-lg p-4',
    native: 'bg-background-surface-1 border border-border-subtle rounded-lg overflow-hidden',
    sidebar: 'bg-background-surface-1 border border-border-subtle rounded-lg p-3'
  };

  const handleAdClick = () => {
    // In a real implementation, this would track the click and redirect
    console.log('Ad clicked:', ad.id);
  };

  if (variant === 'banner') {
    return (
      <div 
        className={`${variantStyles[variant]} ${sizeClasses[variant]} cursor-pointer hover:bg-background-surface-2 transition-all duration-base group`}
        onClick={handleAdClick}
      >
        <div className="flex items-center h-full">
          {/* Ad Image */}
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden bg-background-surface-2 flex-shrink-0">
            <img 
              src={ad.image} 
              alt={ad.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          
          {/* Ad Content */}
          <div className="flex-1 ml-3 md:ml-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-text-tertiary font-medium">{ad.sponsor}</span>
              <span className="text-xs text-text-tertiary bg-border-subtle px-2 py-1 rounded-full">Ad</span>
            </div>
            <h3 className="text-sm md:text-base font-semibold text-text-primary mb-1 group-hover:text-accent-primary transition-colors">
              {ad.title}
            </h3>
            <p className="text-xs md:text-sm text-text-secondary line-clamp-2">
              {ad.description}
            </p>
          </div>
          
          {/* CTA Button */}
          <div className="ml-3 md:ml-4 flex-shrink-0">
            <button className="px-3 md:px-4 py-2 bg-accent-primary hover:bg-accent-primary-hover text-white text-xs md:text-sm font-medium rounded-md transition-colors duration-fast shadow-glow-accent-sm">
              {ad.cta}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'native') {
    return (
      <div 
        className={`${variantStyles[variant]} ${sizeClasses[variant]} cursor-pointer hover:bg-background-surface-2 transition-all duration-base group relative`}
        onClick={handleAdClick}
      >
        {/* Sponsored Label */}
        <div className="absolute top-2 right-2 z-10">
          <span className="text-xs text-text-tertiary bg-background-near-black/80 px-2 py-1 rounded-full backdrop-blur-sm">Ad</span>
        </div>
        
        {/* Image */}
        <div className="h-2/3 w-full">
          <img 
            src={ad.image} 
            alt={ad.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-base"
            loading="lazy"
          />
        </div>
        
        {/* Content */}
        <div className="p-3">
          <div className="text-xs text-text-tertiary mb-1">{ad.sponsor}</div>
          <h3 className="text-sm font-semibold text-text-primary mb-2 line-clamp-2 group-hover:text-accent-primary transition-colors">
            {ad.title}
          </h3>
          <p className="text-xs text-text-secondary line-clamp-2 mb-3">
            {ad.description}
          </p>
          <button className="text-xs text-accent-secondary hover:text-accent-secondary-hover font-medium transition-colors flex items-center space-x-1">
            <span>{ad.cta}</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      </div>
    );
  }

  if (variant === 'sidebar') {
    return (
      <div 
        className={`${variantStyles[variant]} ${sizeClasses[variant]} cursor-pointer hover:bg-background-surface-2 transition-all duration-base group text-center`}
        onClick={handleAdClick}
      >
        {/* Sponsored Label */}
        <div className="mb-2">
          <span className="text-xs text-text-tertiary bg-border-subtle px-2 py-1 rounded-full">Ad</span>
        </div>
        
        {/* Image */}
        <div className="w-full h-20 mb-3 rounded-md overflow-hidden bg-background-surface-2">
          <img 
            src={ad.image} 
            alt={ad.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-base"
            loading="lazy"
          />
        </div>
        
        <h3 className="text-sm font-semibold text-text-primary mb-2 group-hover:text-accent-primary transition-colors">
          {ad.title}
        </h3>
        <p className="text-xs text-text-secondary mb-3 line-clamp-3">
          {ad.description}
        </p>
        <button className="w-full py-2 bg-accent-primary hover:bg-accent-primary-hover text-white text-xs font-medium rounded-md transition-colors duration-fast">
          {ad.cta}
        </button>
      </div>
    );
  }

  return null;
}