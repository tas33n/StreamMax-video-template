import { X, Volume2, VolumeX, Maximize, RotateCcw, RotateCw, SkipBack, SkipForward } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface TrailerPlayerProps {
  trailerUrl: string;
  title: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function TrailerPlayer({ trailerUrl, title, isOpen, onClose }: TrailerPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  const playerRef = useRef<HTMLDivElement>(null);
  const controlsTimeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (isOpen) {
      setIsPlaying(true);
      setShowControls(true);
      resetControlsTimeout();
    } else {
      setIsPlaying(false);
      setCurrentTime(0);
      clearTimeout(controlsTimeoutRef.current);
    }
  }, [isOpen]);

  const resetControlsTimeout = () => {
    clearTimeout(controlsTimeoutRef.current);
    setShowControls(true);
    controlsTimeoutRef.current = setTimeout(() => {
      setShowControls(false);
    }, 3000);
  };

  const handleMouseMove = () => {
    setShowControls(true);
    resetControlsTimeout();
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      playerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  const getYouTubeEmbedUrl = (url: string) => {
    // Extract video ID from various YouTube URL formats
    const videoIdMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/);
    const videoId = videoIdMatch ? videoIdMatch[1] : url.split('/').pop();
    
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=${isMuted ? 1 : 0}&controls=1&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3`;
  };

  return (
    <div 
      className="fixed inset-0 bg-background-pure-black/95 backdrop-blur-sm z-50 flex items-center justify-center"
      onClick={handleBackdropClick}
      onMouseMove={handleMouseMove}
    >
      <div 
        ref={playerRef}
        className="relative w-full h-full max-w-6xl mx-auto"
      >
        {/* Video Container */}
        <div className="relative w-full h-full bg-black rounded-lg overflow-hidden">
          {/* YouTube Embed */}
          <iframe
            src={getYouTubeEmbedUrl(trailerUrl)}
            title={`${title} Trailer`}
            className="w-full h-full"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
          
          {/* Custom Controls Overlay */}
          <div className={`
            absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background-pure-black/80 to-transparent 
            transition-opacity duration-300
            ${showControls ? 'opacity-100' : 'opacity-0'}
          `}>
            {/* Controls bar */}
            <div className="p-6">
              {/* Progress bar placeholder (YouTube handles this internally) */}
              <div className="mb-4">
                <div className="w-full h-1 bg-background-surface-3 rounded-full">
                  <div 
                    className="h-full bg-accent-primary rounded-full transition-all duration-200"
                    style={{ width: `${(currentTime / duration) * 100}%` }}
                  />
                </div>
              </div>
              
              {/* Control buttons */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-12 h-12 bg-accent-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-accent-primary/30 transition-colors"
                  >
                    {isPlaying ? (
                      <SkipBack className="w-5 h-5" />
                    ) : (
                      <RotateCcw className="w-5 h-5" />
                    )}
                  </button>
                  
                  <button
                    onClick={toggleFullscreen}
                    className="w-10 h-10 bg-background-surface-1/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-background-surface-1 transition-colors"
                  >
                    <Maximize className="w-5 h-5" />
                  </button>
                  
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="w-10 h-10 bg-background-surface-1/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-background-surface-1 transition-colors"
                  >
                    {isMuted ? (
                      <VolumeX className="w-5 h-5" />
                    ) : (
                      <Volume2 className="w-5 h-5" />
                    )}
                  </button>
                </div>
                
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-12 h-12 bg-accent-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-accent-primary/30 transition-colors"
                  >
                    {isPlaying ? (
                      <SkipForward className="w-5 h-5" />
                    ) : (
                      <RotateCw className="w-5 h-5" />
                    )}
                  </button>
                  
                  <button
                    onClick={onClose}
                    className="w-10 h-10 bg-background-surface-1/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-background-surface-1 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Title overlay */}
          <div className={`
            absolute top-6 left-6 right-6 transition-opacity duration-300
            ${showControls ? 'opacity-100' : 'opacity-0'}
          `}>
            <h2 className="text-white text-xl md:text-2xl font-bold mb-2">
              {title} - Official Trailer
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}
