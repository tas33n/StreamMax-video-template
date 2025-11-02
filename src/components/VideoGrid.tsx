import VideoCard from './VideoCard';
import AdBanner from './AdBanner';
import type { Video, AdContent } from '../App';

interface VideoGridProps {
  videos: Video[];
  onVideoClick: (video: Video) => void;
  adContent: AdContent[];
}

export default function VideoGrid({ videos, onVideoClick, adContent }: VideoGridProps) {
  // Enhanced ad placement strategy
  const getAdPlacement = (index: number, total: number) => {
    // Strategic ad placement: every 6th position, plus additional placements
    if ((index + 1) % 6 === 0) return 'native';
    if ((index + 1) % 12 === 0) return 'sidebar';
    if ((index + 1) % 18 === 0) return 'banner';
    return null;
  };

  const renderVideoWithAd = (video: Video, index: number, totalVideos: number) => {
    const adType = getAdPlacement(index, totalVideos);
    const adIndex = Math.floor(index / 6) % adContent.length;
    
    return (
      <div key={video.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
        <VideoCard 
          video={video} 
          onClick={() => onVideoClick(video)}
        />
        
        {/* Native Ad Card */}
        {adType === 'native' && (
          <div className="mt-3 md:mt-4">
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
    <div className="container mx-auto px-4 py-6 md:py-8">
      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 md:gap-6">
        {videos.map((video, index) => renderVideoWithAd(video, index, videos.length))}
      </div>
      
      {/* Additional Ad Zones */}
      {videos.length > 0 && (
        <div className="mt-8 md:mt-12 space-y-8">
          {/* Mid-page Banner Ad */}
          <div className="flex justify-center">
            <AdBanner 
              ad={adContent[0]}
              variant="banner"
              size="728x90"
            />
          </div>
          
          {/* Large Ad Placement for Desktop */}
          <div className="hidden lg:block">
            <AdBanner 
              ad={adContent[1]}
              variant="banner"
              size="728x90"
            />
          </div>
        </div>
      )}
      
      {/* Loading State */}
      {videos.length === 0 && (
        <div className="text-center py-16">
          <div className="inline-block w-8 h-8 border-2 border-accent-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="text-text-secondary mt-4">Loading videos...</p>
        </div>
      )}
      
      {/* No Results State */}
      {videos.length === 0 && (
        <div className="text-center py-16">
          <div className="text-4xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-text-primary mb-2">No videos found</h3>
          <p className="text-text-secondary">Try adjusting your search or category filters</p>
        </div>
      )}
    </div>
  );
}