import { useState, useEffect } from 'react';
import { Search, Menu, Bell, User, Settings, Grid, TrendingUp, Clock } from 'lucide-react';

interface NavigationProps {
  onSearch: (query: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Navigation({ onSearch, searchQuery, setSearchQuery }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearch(value);
  };

  const navItems = [
    { label: 'Browse', icon: Grid, href: '#' },
    { label: 'Trending', icon: TrendingUp, href: '#' },
    { label: 'Watch Later', icon: Clock, href: '#' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-base ${
      isScrolled 
        ? 'bg-background-near-black/95 backdrop-blur-lg border-b border-border-subtle shadow-lg' 
        : 'bg-background-near-black/80 backdrop-blur-sm'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14 md:h-16">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="lg:hidden p-2 text-text-primary hover:text-accent-primary transition-colors duration-fast"
            >
              <Menu className="w-6 h-6" />
            </button>
            
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-accent-primary to-accent-secondary rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-sm"></div>
              </div>
              <span className="text-xl font-bold text-text-primary hidden sm:block">StreamMax</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center space-x-2 text-text-secondary hover:text-text-primary transition-colors duration-fast"
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{item.label}</span>
                </a>
              );
            })}
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-4">
            <form onSubmit={handleSearchSubmit} className="relative">
              <div className={`relative transition-all duration-base ${
                isSearchFocused ? 'scale-105' : ''
              }`}>
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-tertiary" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                  placeholder="Search videos, channels, or topics..."
                  className="w-full h-10 pl-10 pr-4 bg-background-surface-1 border border-border-subtle rounded-full text-text-primary placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-primary focus:border-transparent transition-all duration-fast"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      onSearch('');
                    }}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-tertiary hover:text-text-primary transition-colors"
                  >
                    ×
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-2 md:space-x-4">
            {/* Notifications */}
            <button className="relative p-2 text-text-secondary hover:text-text-primary transition-colors duration-fast">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-accent-primary rounded-full flex items-center justify-center">
                <span className="text-xs text-white font-bold">3</span>
              </span>
            </button>

            {/* Settings */}
            <button className="p-2 text-text-secondary hover:text-text-primary transition-colors duration-fast hidden md:block">
              <Settings className="w-5 h-5" />
            </button>

            {/* Profile */}
            <button className="w-8 h-8 bg-gradient-to-br from-accent-tertiary to-accent-cyan rounded-full flex items-center justify-center hover:shadow-glow-cyan transition-all duration-fast">
              <User className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="lg:hidden border-t border-border-subtle bg-background-near-black/95 backdrop-blur-lg">
            <div className="py-4 space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-center space-x-3 px-4 py-3 text-text-secondary hover:text-text-primary hover:bg-background-surface-1 transition-all duration-fast rounded-lg mx-2"
                    onClick={() => setShowMobileMenu(false)}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </a>
                );
              })}
              <div className="border-t border-border-subtle pt-2 mt-2 mx-2">
                <button className="flex items-center space-x-3 px-4 py-3 text-text-secondary hover:text-text-primary hover:bg-background-surface-1 transition-all duration-fast rounded-lg w-full">
                  <Settings className="w-5 h-5" />
                  <span className="font-medium">Settings</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}