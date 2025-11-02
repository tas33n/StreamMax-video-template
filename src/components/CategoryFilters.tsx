import { useState, useRef, useEffect } from 'react';
import { Filter, ChevronLeft, ChevronRight } from 'lucide-react';

interface CategoryFiltersProps {
  categories: string[];
  selected: string;
  onSelect: (category: string) => void;
}

export default function CategoryFilters({ categories, selected, onSelect }: CategoryFiltersProps) {
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  const checkScrollPosition = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -200, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 200, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    checkScrollPosition();
    const handleResize = () => checkScrollPosition();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: string } = {
      'All': '🎬',
      'Animation': '🎨',
      'Wildlife': '🦁',
      'Sci-Fi': '🚀',
      'Nature': '🌿',
      'Travel': '✈️',
      'Food': '🍳',
      'Science': '🔬',
      'Technology': '💻',
      'Fitness': '💪',
      'Abstract': '🎭',
      'Architecture': '🏗️'
    };
    return icons[category] || '📺';
  };

  return (
    <div className="sticky top-14 md:top-16 z-40 bg-background-near-black/95 backdrop-blur-lg border-b border-border-subtle">
      <div className="container mx-auto px-4 py-3 md:py-4">
        {/* Filter Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-text-secondary" />
            <h2 className="text-sm font-medium text-text-secondary">Categories</h2>
          </div>
          
          {/* Active Filter Indicator */}
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-accent-primary rounded-full animate-pulse"></div>
            <span className="text-xs text-text-tertiary">
              {selected === 'All' ? 'All Content' : selected}
            </span>
          </div>
        </div>

        {/* Scrollable Category Container */}
        <div className="relative group">
          {/* Left Arrow */}
          {showLeftArrow && (
            <button
              onClick={scrollLeft}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-background-near-black/90 backdrop-blur-sm border border-border-subtle rounded-full flex items-center justify-center text-text-primary hover:text-accent-primary transition-colors opacity-0 group-hover:opacity-100"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}

          {/* Right Arrow */}
          {showRightArrow && (
            <button
              onClick={scrollRight}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-background-near-black/90 backdrop-blur-sm border border-border-subtle rounded-full flex items-center justify-center text-text-primary hover:text-accent-primary transition-colors opacity-0 group-hover:opacity-100"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          )}

          {/* Categories Scroll Container */}
          <div 
            ref={scrollRef}
            onScroll={checkScrollPosition}
            className="flex items-center space-x-3 overflow-x-auto scrollbar-hide scroll-smooth py-2 px-2"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {categories.map((category, index) => (
              <button
                key={category}
                onClick={() => onSelect(category)}
                className={`
                  group relative flex items-center space-x-2 px-4 py-2.5 rounded-full font-medium text-sm whitespace-nowrap
                  transition-all duration-base transform hover:scale-105 active:scale-95
                  ${selected === category 
                    ? 'bg-gradient-to-r from-accent-primary to-accent-primary-hover text-white shadow-glow-accent-sm border-2 border-accent-primary' 
                    : 'bg-background-surface-1 text-text-secondary border border-border-subtle hover:bg-background-surface-2 hover:text-text-primary hover:border-border-moderate hover:shadow-md'
                  }
                `}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {/* Category Icon */}
                <span className="text-base group-hover:scale-110 transition-transform duration-fast">
                  {getCategoryIcon(category)}
                </span>
                
                {/* Category Name */}
                <span className="relative z-10">{category}</span>
                
                {/* Active State Indicator */}
                {selected === category && (
                  <div className="absolute inset-0 bg-gradient-to-r from-accent-primary to-accent-primary-hover rounded-full opacity-20 animate-pulse"></div>
                )}
                
                {/* Hover Effect */}
                {selected !== category && (
                  <div className="absolute inset-0 bg-gradient-to-r from-accent-primary/10 to-accent-secondary/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-base"></div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-border-subtle">
          <div className="flex items-center space-x-4 text-xs text-text-tertiary">
            <span>• {categories.length - 1} categories</span>
            <span>• Updated hourly</span>
          </div>
          
          {/* Quick Actions */}
          <div className="flex items-center space-x-2">
            <button className="text-xs text-accent-secondary hover:text-accent-secondary-hover transition-colors">
              Clear All
            </button>
            <div className="w-px h-4 bg-border-subtle"></div>
            <button className="text-xs text-accent-secondary hover:text-accent-secondary-hover transition-colors">
              Customize
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}