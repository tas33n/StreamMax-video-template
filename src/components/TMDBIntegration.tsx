import { useState } from 'react';
import { configureTMDB } from '../services/tmdbService';

interface TMDBIntegrationProps {
  onDataSourceChange: (useTMDB: boolean) => void;
  isUsingTMDB: boolean;
}

const TMDBIntegration: React.FC<TMDBIntegrationProps> = ({ 
  onDataSourceChange, 
  isUsingTMDB 
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<string>('');

  const handleToggleDataSource = async () => {
    setIsLoading(true);
    setMessage('');
    
    try {
      if (isUsingTMDB) {
        // Switch back to local data
        onDataSourceChange(false);
        setMessage('Switched to local movie database');
      } else {
        // Switch to TMDB live data
        configureTMDB('42fcfc7411347ac30138bfd66d89262d');
        onDataSourceChange(true);
        setMessage('Successfully connected to TMDB live data');
      }
    } catch (error) {
      setMessage('Error connecting to TMDB API');
      console.error('TMDB API Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-lg shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <div>
            <h3 className="font-semibold text-lg">TMDB Integration</h3>
            <p className="text-blue-100 text-sm">
              {isUsingTMDB ? 'Using live TMDB data' : 'Using local movie database'}
            </p>
          </div>
        </div>
        
        <button
          onClick={handleToggleDataSource}
          disabled={isLoading}
          className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
            isLoading
              ? 'bg-gray-400 cursor-not-allowed'
              : isUsingTMDB
              ? 'bg-red-500 hover:bg-red-600 text-white'
              : 'bg-green-500 hover:bg-green-600 text-white'
          }`}
        >
          {isLoading ? (
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Loading...</span>
            </div>
          ) : (
            isUsingTMDB ? 'Switch to Local' : 'Go Live with TMDB'
          )}
        </button>
      </div>
      
      {message && (
        <div className="mt-3 p-2 bg-blue-700 bg-opacity-50 rounded text-sm">
          {message}
        </div>
      )}
      
      <div className="mt-3 text-xs text-blue-100">
        <p>• Local: 100+ curated movies with authentic TMDB-style data</p>
        <p>• TMDB Live: Real-time movie data from The Movie Database API</p>
      </div>
    </div>
  );
};

export default TMDBIntegration;
