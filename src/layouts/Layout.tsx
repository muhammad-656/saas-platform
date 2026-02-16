import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import NotificationCenter from '../components/Notifications';
import SearchBar from '../components/SearchBar';
import ThemeSwitcher from '../components/ThemeSwitcher';
import { Bell, Search, Menu, Sparkles, Zap, Heart, Star } from 'lucide-react';
import { useState } from 'react';

export default function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden lg:ml-0">
          {/* Top Navigation */}
          <header className="glass-effect border-b border-purple-200/50 px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              {/* Left side - Search */}
              <div className="flex items-center flex-1 max-w-2xl">
                <div className="w-full">
                  <SearchBar />
                </div>
              </div>

              {/* Right side - Actions */}
              <div className="flex items-center space-x-3 ml-4">
                {/* Quick Actions */}
                <button className="btn btn-ghost p-2 rounded-xl relative group">
                  <Sparkles className="h-5 w-5 group-hover:animate-pulse" />
                  <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    Quick Actions
                  </span>
                </button>

                <button className="btn btn-ghost p-2 rounded-xl relative group">
                  <Zap className="h-5 w-5 group-hover:animate-pulse" />
                  <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    Boost Mode
                  </span>
                </button>

                <button className="btn btn-ghost p-2 rounded-xl relative group">
                  <Heart className="h-5 w-5 group-hover:animate-pulse" />
                  <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    Favorites
                  </span>
                </button>

                {/* Notifications */}
                <NotificationCenter />

                {/* Theme Switcher */}
                <ThemeSwitcher />

                {/* User Menu */}
                <div className="relative">
                  <button className="avatar w-10 h-10 text-lg hover:scale-110 transition-transform">
                    <span className="font-bold">JD</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Breadcrumb */}
            <div className="mt-3 flex items-center space-x-2 text-sm text-purple-600">
              <span className="font-medium">Dashboard</span>
              <span className="text-purple-400">/</span>
              <span className="text-purple-500">Overview</span>
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
            <div className="animate-fadeIn">
              <Outlet />
            </div>
          </main>

          {/* Footer */}
          <footer className="glass-effect border-t border-purple-200/50 px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-xs text-purple-600">
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-500 mr-1" />
                  <span className="font-medium">Premium Plan</span>
                </div>
                <span>•</span>
                <span> 2024 SaaS Platform</span>
                <span>•</span>
                <span>Version 2.0.0</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <button className="text-purple-500 hover:text-purple-700 transition-colors">
                  <span className="text-xs font-medium">Help</span>
                </button>
                <button className="text-purple-500 hover:text-purple-700 transition-colors">
                  <span className="text-xs font-medium">Support</span>
                </button>
                <button className="text-purple-500 hover:text-purple-700 transition-colors">
                  <span className="text-xs font-medium">API Docs</span>
                </button>
              </div>
            </div>
          </footer>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-md z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button className="btn btn-primary w-14 h-14 rounded-full shadow-2xl hover:shadow-purple-500/25 floating">
          <Sparkles className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
}
