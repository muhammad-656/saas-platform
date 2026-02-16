import { useState, useEffect, useRef } from 'react';
import { Search, X, Clock, TrendingUp, Users, Layers, Settings, FileText, Star, Zap, Target, BarChart3, Globe, Sparkles } from 'lucide-react';

interface SearchResult {
  id: string;
  type: 'workspace' | 'app' | 'member' | 'setting' | 'file';
  title: string;
  description: string;
  url: string;
  icon: any;
  color: string;
  category: string;
  recent?: boolean;
  popular?: boolean;
}

export default function SearchBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'Marketing Team',
    'Campaign Manager',
    'John Doe',
    'Settings',
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  const allSearchResults: SearchResult[] = [
    {
      id: '1',
      type: 'workspace',
      title: 'Marketing Team',
      description: 'Marketing campaigns and content strategy workspace',
      url: '/workspace/1',
      icon: Users,
      color: 'from-purple-500 to-pink-500',
      category: 'Workspaces',
      recent: true,
    },
    {
      id: '2',
      type: 'app',
      title: 'Campaign Manager',
      description: 'Manage marketing campaigns and track performance',
      url: '/workspace/1/app/1',
      icon: Layers,
      color: 'from-blue-500 to-cyan-500',
      category: 'Applications',
      popular: true,
    },
    {
      id: '3',
      type: 'member',
      title: 'John Doe',
      description: 'Workspace owner and administrator',
      url: '/workspace/1/members',
      icon: Users,
      color: 'from-green-500 to-emerald-500',
      category: 'Members',
      recent: true,
    },
    {
      id: '4',
      type: 'setting',
      title: 'Workspace Settings',
      description: 'Configure workspace preferences and integrations',
      url: '/workspace/1/settings',
      icon: Settings,
      color: 'from-orange-500 to-red-500',
      category: 'Settings',
    },
    {
      id: '5',
      type: 'file',
      title: 'Q4 Report',
      description: 'Quarterly performance report and analytics',
      url: '/files/q4-report',
      icon: FileText,
      color: 'from-indigo-500 to-purple-500',
      category: 'Files',
      popular: true,
    },
    {
      id: '6',
      type: 'workspace',
      title: 'Product Development',
      description: 'Product roadmap and feature development workspace',
      url: '/workspace/2',
      icon: Target,
      color: 'from-teal-500 to-green-500',
      category: 'Workspaces',
    },
    {
      id: '7',
      type: 'app',
      title: 'Analytics Dashboard',
      description: 'Real-time analytics and performance metrics',
      url: '/workspace/2/app/1',
      icon: BarChart3,
      color: 'from-yellow-500 to-orange-500',
      category: 'Applications',
      popular: true,
    },
    {
      id: '8',
      type: 'member',
      title: 'Sarah Wilson',
      description: 'Lead designer and UI/UX specialist',
      url: '/workspace/2/members',
      icon: Users,
      color: 'from-pink-500 to-rose-500',
      category: 'Members',
    },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (inputRef.current && !inputRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      setSelectedIndex(0);
      return;
    }

    const filtered = allSearchResults.filter(result =>
      result.title.toLowerCase().includes(query.toLowerCase()) ||
      result.description.toLowerCase().includes(query.toLowerCase()) ||
      result.category.toLowerCase().includes(query.toLowerCase())
    );

    setResults(filtered);
    setSelectedIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + results.length) % results.length);
    } else if (e.key === 'Enter' && results.length > 0) {
      e.preventDefault();
      handleSelectResult(results[selectedIndex]);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setQuery('');
    }
  };

  const handleSelectResult = (result: SearchResult) => {
    console.log('Navigate to:', result.url);
    setQuery('');
    setIsOpen(false);
    
    // Add to recent searches
    if (!recentSearches.includes(result.title)) {
      setRecentSearches(prev => [result.title, ...prev.slice(0, 4)]);
    }
  };

  const handleRecentSearch = (search: string) => {
    setQuery(search);
    inputRef.current?.focus();
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'workspace': return Target;
      case 'app': return Layers;
      case 'member': return Users;
      case 'setting': return Settings;
      case 'file': return FileText;
      default: return Search;
    }
  };

  return (
    <div className="relative" ref={inputRef}>
      {/* Search Input */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-purple-400" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search workspaces, apps, members..."
          className="search-input w-full pl-12 pr-10"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute inset-y-0 right-0 pr-4 flex items-center"
          >
            <X className="h-4 w-4 text-gray-400 hover:text-gray-600" />
          </button>
        )}
      </div>

      {/* Search Dropdown */}
      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" />
          <div className="absolute top-full left-0 right-0 mt-2 bg-gradient-to-br from-white to-purple-50 rounded-2xl shadow-2xl border border-purple-200/50 z-50 max-h-96 overflow-hidden">
            <div className="max-h-96 overflow-y-auto">
              {query.trim() === '' ? (
                // Recent Searches and Quick Actions
                <div className="p-4">
                  {recentSearches.length > 0 && (
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-xs font-bold text-purple-600 uppercase tracking-wider">Recent Searches</h3>
                        <button
                          onClick={clearRecentSearches}
                          className="text-xs text-purple-500 hover:text-purple-700"
                        >
                          Clear
                        </button>
                      </div>
                      <div className="space-y-1">
                        {recentSearches.map((search, index) => (
                          <button
                            key={index}
                            onClick={() => handleRecentSearch(search)}
                            className="w-full flex items-center px-3 py-2 rounded-lg hover:bg-gradient-to-r hover:from-purple-100 hover:to-pink-100 transition-all duration-200 text-left"
                          >
                            <Clock className="h-4 w-4 text-purple-400 mr-3" />
                            <span className="text-sm text-gray-700">{search}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Popular Items */}
                  <div>
                    <h3 className="text-xs font-bold text-purple-600 uppercase tracking-wider mb-3">Popular</h3>
                    <div className="space-y-1">
                      {allSearchResults.filter(r => r.popular).map((result) => {
                        const Icon = result.icon;
                        return (
                          <button
                            key={result.id}
                            onClick={() => handleSelectResult(result)}
                            className="w-full flex items-center px-3 py-2 rounded-lg hover:bg-gradient-to-r hover:from-purple-100 hover:to-pink-100 transition-all duration-200 text-left"
                          >
                            <div className={`w-8 h-8 bg-gradient-to-br ${result.color} rounded-lg flex items-center justify-center mr-3`}>
                              <Icon className="h-4 w-4 text-white" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center">
                                <span className="text-sm font-medium text-gray-900">{result.title}</span>
                                <Star className="h-3 w-3 text-yellow-500 ml-2" />
                              </div>
                              <span className="text-xs text-gray-500">{result.category}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                // Search Results
                <div>
                  {results.length === 0 ? (
                    <div className="p-8 text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Search className="h-8 w-8 text-purple-500" />
                      </div>
                      <p className="text-gray-500 text-sm">No results found for "{query}"</p>
                    </div>
                  ) : (
                    <div className="py-2">
                      {results.map((result, index) => {
                        const Icon = result.icon;
                        const TypeIcon = getTypeIcon(result.type);
                        
                        return (
                          <button
                            key={result.id}
                            onClick={() => handleSelectResult(result)}
                            className={`w-full flex items-center px-4 py-3 hover:bg-gradient-to-r hover:from-purple-100 hover:to-pink-100 transition-all duration-200 text-left ${
                              index === selectedIndex ? 'bg-gradient-to-r from-purple-100 to-pink-100' : ''
                            }`}
                          >
                            <div className={`w-10 h-10 bg-gradient-to-br ${result.color} rounded-xl flex items-center justify-center mr-3`}>
                              <Icon className="h-5 w-5 text-white" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center">
                                <span className="text-sm font-semibold text-gray-900 truncate">
                                  {result.title}
                                </span>
                                {result.recent && (
                                  <Clock className="h-3 w-3 text-purple-500 ml-2 flex-shrink-0" />
                                )}
                                {result.popular && (
                                  <Zap className="h-3 w-3 text-yellow-500 ml-2 flex-shrink-0" />
                                )}
                              </div>
                              <p className="text-xs text-gray-500 truncate">{result.description}</p>
                              <div className="flex items-center mt-1">
                                <TypeIcon className="h-3 w-3 text-gray-400 mr-1" />
                                <span className="text-xs text-gray-400">{result.category}</span>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-purple-200/50 flex items-center justify-between">
              <div className="flex items-center text-xs text-gray-500">
                <Sparkles className="h-3 w-3 mr-1" />
                <span>Press ↑↓ to navigate, Enter to select</span>
              </div>
              <div className="flex items-center space-x-2">
                <Globe className="h-4 w-4 text-purple-500" />
                <span className="text-xs text-purple-600 font-medium">AI Search</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
