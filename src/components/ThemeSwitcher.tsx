import { useState, useEffect } from 'react';
import { Palette, Sun, Moon, Zap, Heart, Star, Sparkles, Rainbow, Cloud, Flame, Leaf, Diamond } from 'lucide-react';

interface Theme {
  name: string;
  icon: any;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
  };
  gradient: string;
}

const themes: Theme[] = [
  {
    name: 'Purple Dream',
    icon: Sparkles,
    colors: {
      primary: 'purple',
      secondary: 'pink',
      accent: 'blue',
      background: 'from-purple-50 via-pink-50 to-blue-50',
    },
    gradient: 'from-purple-600 via-pink-600 to-blue-600',
  },
  {
    name: 'Ocean Breeze',
    icon: Cloud,
    colors: {
      primary: 'blue',
      secondary: 'cyan',
      accent: 'teal',
      background: 'from-blue-50 via-cyan-50 to-teal-50',
    },
    gradient: 'from-blue-600 via-cyan-600 to-teal-600',
  },
  {
    name: 'Sunset Glow',
    icon: Sun,
    colors: {
      primary: 'orange',
      secondary: 'red',
      accent: 'pink',
      background: 'from-orange-50 via-red-50 to-pink-50',
    },
    gradient: 'from-orange-600 via-red-600 to-pink-600',
  },
  {
    name: 'Forest Green',
    icon: Leaf,
    colors: {
      primary: 'green',
      secondary: 'emerald',
      accent: 'teal',
      background: 'from-green-50 via-emerald-50 to-teal-50',
    },
    gradient: 'from-green-600 via-emerald-600 to-teal-600',
  },
  {
    name: 'Royal Purple',
    icon: Diamond,
    colors: {
      primary: 'indigo',
      secondary: 'purple',
      accent: 'pink',
      background: 'from-indigo-50 via-purple-50 to-pink-50',
    },
    gradient: 'from-indigo-600 via-purple-600 to-pink-600',
  },
  {
    name: 'Fire Flame',
    icon: Flame,
    colors: {
      primary: 'red',
      secondary: 'orange',
      accent: 'yellow',
      background: 'from-red-50 via-orange-50 to-yellow-50',
    },
    gradient: 'from-red-600 via-orange-600 to-yellow-600',
  },
  {
    name: 'Rainbow Magic',
    icon: Rainbow,
    colors: {
      primary: 'purple',
      secondary: 'pink',
      accent: 'blue',
      background: 'from-purple-50 via-pink-50 via-blue-50 to-indigo-50',
    },
    gradient: 'from-purple-600 via-pink-600 via-blue-600 to-indigo-600',
  },
];

export default function ThemeSwitcher() {
  const [currentTheme, setCurrentTheme] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('selectedTheme');
    if (savedTheme) {
      const themeIndex = parseInt(savedTheme);
      setCurrentTheme(themeIndex);
      applyTheme(themes[themeIndex]);
    }
  }, []);

  const applyTheme = (theme: Theme) => {
    setIsAnimating(true);
    
    // Apply theme to body
    document.body.className = `bg-gradient-to-br ${theme.colors.background} text-gray-900 font-sans`;
    
    // Update CSS variables
    const root = document.documentElement;
    root.style.setProperty('--primary-gradient', theme.gradient);
    root.style.setProperty('--primary-color', theme.colors.primary);
    root.style.setProperty('--secondary-color', theme.colors.secondary);
    root.style.setProperty('--accent-color', theme.colors.accent);
    
    // Save to localStorage
    localStorage.setItem('selectedTheme', currentTheme.toString());
    
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handleThemeChange = (index: number) => {
    setCurrentTheme(index);
    applyTheme(themes[index]);
    setIsOpen(false);
  };

  const randomTheme = () => {
    const randomIndex = Math.floor(Math.random() * themes.length);
    handleThemeChange(randomIndex);
  };

  const currentThemeData = themes[currentTheme];
  const CurrentIcon = currentThemeData.icon;

  return (
    <div className="relative">
      {/* Theme Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="btn btn-ghost p-2 rounded-xl relative group"
      >
        <div className={`w-5 h-5 bg-gradient-to-br ${currentThemeData.gradient} rounded-lg flex items-center justify-center ${isAnimating ? 'animate-spin' : 'group-hover:animate-pulse'}`}>
          <CurrentIcon className="h-3 w-3 text-white" />
        </div>
      </button>

      {/* Theme Dropdown */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-80 bg-gradient-to-br from-white to-purple-50 rounded-2xl shadow-2xl border border-purple-200/50 z-50">
            {/* Header */}
            <div className="p-4 border-b border-purple-200/50">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-gray-900 flex items-center">
                  <Palette className="h-5 w-5 mr-2 text-purple-600" />
                  Choose Theme
                </h3>
                <button
                  onClick={randomTheme}
                  className="btn btn-primary text-xs py-1 px-3"
                >
                  <Zap className="h-3 w-3 mr-1" />
                  Random
                </button>
              </div>
            </div>

            {/* Theme Grid */}
            <div className="p-4">
              <div className="grid grid-cols-3 gap-3">
                {themes.map((theme, index) => {
                  const Icon = theme.icon;
                  const isSelected = index === currentTheme;
                  
                  return (
                    <button
                      key={theme.name}
                      onClick={() => handleThemeChange(index)}
                      className={`relative p-4 rounded-xl border-2 transition-all duration-300 hover:scale-105 ${
                        isSelected 
                          ? 'border-purple-500 bg-gradient-to-br from-purple-50 to-pink-50 shadow-lg' 
                          : 'border-purple-200 hover:border-purple-300 bg-white'
                      }`}
                    >
                      {isSelected && (
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                          <Star className="h-3 w-3 text-white" />
                        </div>
                      )}
                      
                      <div className="flex flex-col items-center space-y-2">
                        <div className={`w-10 h-10 bg-gradient-to-br ${theme.gradient} rounded-xl flex items-center justify-center shadow-md`}>
                          <Icon className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-xs font-medium text-gray-700 text-center">
                          {theme.name}
                        </span>
                      </div>
                      
                      {/* Color Preview */}
                      <div className="flex justify-center space-x-1 mt-2">
                        <div className={`w-2 h-2 bg-${theme.colors.primary}-500 rounded-full`}></div>
                        <div className={`w-2 h-2 bg-${theme.colors.secondary}-500 rounded-full`}></div>
                        <div className={`w-2 h-2 bg-${theme.colors.accent}-500 rounded-full`}></div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-purple-200/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center text-xs text-gray-500">
                  <Heart className="h-3 w-3 mr-1 text-red-500" />
                  <span>Current: {currentThemeData.name}</span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="btn btn-outline text-xs py-1"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
