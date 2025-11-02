import { useEffect, useRef, useState } from 'react';
import { X, Play, Pause, Volume2, VolumeX, Maximize, SkipForward, Star, Calendar, Clock } from 'lucide-react';
import type { Movie } from '../App';

interface VideoPlayerProps {
  movie: Movie;
  isOpen: boolean;
  onClose: () => void;
}

export default function VideoPlayer({ movie, isOpen, onClose }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [showAdSkip, setShowAdSkip] = useState(false);
  const [adCountdown, setAdCountdown] = useState(5);
  const [showAd, setShowAd] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const [isTrailerMode, setIsTrailerMode] = useState(false);
  const controlsTimeoutRef = useRef<number>();

  // Reset state when opening new movie
  useEffect(() => {
    if (isOpen) {
      setShowAd(true);
      setAdCountdown(5);
      setShowAdSkip(false);
      setVideoError(false);
      setIsPlaying(false);
      setCurrentTime(0);
      setIsTrailerMode(true); // Start in trailer mode
    }
  }, [isOpen, movie.id]);

  useEffect(() => {
    if (isOpen && showAd) {
      const countdown = setInterval(() => {
        setAdCountdown(prev => {
          if (prev <= 1) {
            setShowAdSkip(true);
            clearInterval(countdown);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(countdown);
    }
  }, [isOpen, showAd]);

  useEffect(() => {
    if (isOpen && !showAd && videoRef.current && !isTrailerMode) {
      // Ensure video is loaded before attempting to play
      const video = videoRef.current;
      
      const attemptPlay = () => {
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              setIsPlaying(true);
            })
            .catch((error) => {
              console.error('Playback error:', error);
              // Don't set error immediately, video might still be loading
              if (error.name !== 'NotAllowedError') {
                setTimeout(() => {
                  // Try one more time after a brief delay
                  video.play().catch(() => setVideoError(true));
                }, 500);
              }
            });
        }
      };

      // Load the video first
      video.load();
      
      // Wait for video to be ready
      const handleCanPlay = () => {
        attemptPlay();
      };

      video.addEventListener('canplay', handleCanPlay);
      
      return () => {
        video.removeEventListener('canplay', handleCanPlay);
      };
    }
  }, [isOpen, showAd, isTrailerMode]);

  const handlePlayPause = () => {
    if (!videoRef.current) return;
    
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch((error) => {
            console.error('Playback error:', error);
            setVideoError(true);
          });
      }
    }
  };

  const handleMuteToggle = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    setCurrentTime(videoRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current) return;
    const time = parseFloat(e.target.value);
    videoRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const handleFullscreen = () => {
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    controlsTimeoutRef.current = window.setTimeout(() => {
      if (isPlaying) setShowControls(false);
    }, 3000);
  };

  const handleVideoError = () => {
    setVideoError(true);
    console.error('Movie loading error for:', isTrailerMode ? movie.trailer : 'movie-video');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const skipAd = () => {
    setShowAd(false);
    setShowAdSkip(false);
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 bg-background-pure-black flex items-center justify-center"
      onMouseMove={handleMouseMove}
    >
      {/* Close Button */}
      <button 
        onClick={onClose}
        className={`absolute top-4 right-4 z-50 w-11 h-11 flex items-center justify-center bg-background-surface-2/80 backdrop-blur-sm text-text-primary rounded-full hover:bg-background-surface-3 transition-all duration-fast ${
          showControls || !isPlaying ? 'opacity-100' : 'opacity-0'
        }`}
        aria-label="Close player"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Pre-roll Ad Zone */}
      {showAd ? (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="text-center">
            {/* Ad Label */}
            <div className="absolute top-4 left-4 px-3 py-1.5 bg-background-surface-1 text-text-tertiary text-xs rounded-full">
              Advertisement
            </div>

            {/* Ad Countdown */}
            <div className="absolute top-4 right-20 px-3 py-1.5 bg-background-surface-1 text-text-secondary text-xs font-monospace rounded-full">
              Ad: {adCountdown}s
            </div>

            {/* Ad Placeholder */}
            <div className="text-text-secondary mb-6">
              <div className="text-xl mb-2">Pre-roll Ad Zone</div>
              <div className="text-sm text-text-tertiary">Google AdSense Video Ad Placeholder</div>
            </div>

            {/* Skip Button */}
            {showAdSkip && (
              <button 
                onClick={skipAd}
                className="px-6 h-12 bg-accent-secondary hover:brightness-110 text-white font-medium rounded-sm transition-all duration-fast shadow-glow-accent-sm"
              >
                <div className="flex items-center space-x-2">
                  <SkipForward className="w-5 h-5" />
                  <span>Skip Ad</span>
                </div>
              </button>
            )}
          </div>
        </div>
      ) : (
        <>
          {/* Video Player */}
          <div className="relative w-full h-full max-w-screen-2xl">
            {isTrailerMode && movie.trailerType === 'youtube' ? (
              <iframe
                ref={iframeRef}
                className="w-full h-full"
                src={`${movie.trailer}?autoplay=1&controls=1`}
                title={movie.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video
                ref={videoRef}
                className="w-full h-full object-contain"
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onError={handleVideoError}
                onClick={handlePlayPause}
                playsInline
                preload="auto"
                controls={false}
              >
                <source src={isTrailerMode ? movie.trailer : ''} type={isTrailerMode && movie.trailerType === 'youtube' ? 'text/html' : 'video/mp4'} />
                Your browser does not support the video tag.
              </video>
            )}

            {/* Video Error State */}
            {videoError && (
              <div className="absolute inset-0 flex items-center justify-center bg-background-pure-black">
                <div className="text-center">
                  <div className="text-text-primary text-xl mb-2">Video Unavailable</div>
                  <div className="text-text-secondary text-sm mb-4">
                    Unable to load video content
                  </div>
                  <button 
                    onClick={onClose}
                    className="px-6 h-10 bg-background-surface-2 hover:bg-background-surface-3 text-text-primary rounded-sm transition-colors duration-fast"
                  >
                    Close Player
                  </button>
                </div>
              </div>
            )}

            {/* Play/Pause Overlay */}
            {!isPlaying && !videoError && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-20 h-20 rounded-full bg-accent-primary/90 flex items-center justify-center shadow-glow-accent">
                  <Play className="w-10 h-10 text-white ml-1" fill="currentColor" />
                </div>
              </div>
            )}

            {/* Controls Bar */}
            {!videoError && (
              <div 
                className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background-pure-black via-background-pure-black/80 to-transparent transition-opacity duration-base ${
                  showControls || !isPlaying ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {/* Progress Bar */}
                <div className="px-4 pt-8 pb-2">
                  <input
                    type="range"
                    min="0"
                    max={duration || 0}
                    value={currentTime}
                    onChange={handleSeek}
                    className="w-full h-1 bg-text-tertiary rounded-full appearance-none cursor-pointer accent-accent-primary"
                    style={{
                      background: `linear-gradient(to right, #ef4444 0%, #ef4444 ${(currentTime / duration) * 100}%, #71717a ${(currentTime / duration) * 100}%, #71717a 100%)`
                    }}
                  />
                </div>

                {/* Controls */}
                <div className="flex items-center justify-between px-4 pb-4">
                  <div className="flex items-center space-x-3">
                    {/* Play/Pause */}
                    <button 
                      onClick={handlePlayPause}
                      className="w-12 h-12 flex items-center justify-center text-text-primary hover:bg-background-surface-2 rounded-full transition-colors duration-fast"
                      aria-label={isPlaying ? 'Pause' : 'Play'}
                    >
                      {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" fill="currentColor" />}
                    </button>

                    {/* Volume */}
                    <button 
                      onClick={handleMuteToggle}
                      className="w-12 h-12 flex items-center justify-center text-text-primary hover:bg-background-surface-2 rounded-full transition-colors duration-fast"
                      aria-label={isMuted ? 'Unmute' : 'Mute'}
                    >
                      {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                    </button>

                    {/* Time */}
                    <span className="text-sm font-monospace text-text-secondary">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                  </div>

                  <div className="flex items-center space-x-3">
                    {/* Fullscreen */}
                    <button 
                      onClick={handleFullscreen}
                      className="w-12 h-12 flex items-center justify-center text-text-primary hover:bg-background-surface-2 rounded-full transition-colors duration-fast"
                      aria-label="Fullscreen"
                    >
                      <Maximize className="w-6 h-6" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Movie Info (Top) */}
            {!videoError && !isTrailerMode && (
              <div 
                className={`absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-background-pure-black/80 to-transparent transition-opacity duration-base ${
                  showControls || !isPlaying ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <h2 className="text-lg md:text-xl font-semibold text-text-primary mb-1">{movie.title}</h2>
                <div className="flex items-center space-x-4 text-sm text-text-secondary">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{movie.year}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{movie.runtime}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-current text-yellow-400" />
                    <span>{movie.rating}/10</span>
                  </div>
                </div>
              </div>
            )}

            {/* Trailer Info (Top) */}
            {isTrailerMode && (
              <div 
                className={`absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-background-pure-black/80 to-transparent transition-opacity duration-base ${
                  showControls || !isPlaying ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <h2 className="text-lg md:text-xl font-semibold text-text-primary mb-1">{movie.title}</h2>
                <p className="text-sm text-text-secondary">Official Trailer</p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
