import { useState, useEffect } from 'react';
import { Bell, X, CheckCircle, AlertCircle, Info, AlertTriangle, User, Calendar, MessageSquare, Heart, Star, Zap, TrendingUp } from 'lucide-react';

interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  icon?: any;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export default function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'success',
      title: 'Workspace Created',
      message: 'Your new workspace "Design Team" has been successfully created',
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      read: false,
      icon: CheckCircle,
    },
    {
      id: '2',
      type: 'info',
      title: 'New Team Member',
      message: 'Sarah Wilson has joined your Marketing Team workspace',
      timestamp: new Date(Date.now() - 1000 * 60 * 15),
      read: false,
      icon: User,
    },
    {
      id: '3',
      type: 'warning',
      title: 'Storage Limit',
      message: 'Your workspace is approaching the storage limit (85% used)',
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      read: false,
      icon: AlertTriangle,
      action: {
        label: 'Upgrade Plan',
        onClick: () => console.log('Upgrade plan'),
      },
    },
    {
      id: '4',
      type: 'error',
      title: 'Failed Deployment',
      message: 'Campaign Manager v1.2.1 deployment failed due to configuration error',
      timestamp: new Date(Date.now() - 1000 * 60 * 60),
      read: true,
      icon: AlertCircle,
      action: {
        label: 'Retry',
        onClick: () => console.log('Retry deployment'),
      },
    },
    {
      id: '5',
      type: 'info',
      title: 'System Update',
      message: 'New features have been added to your workspace',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      read: true,
      icon: Info,
    },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(n => ({ ...n, read: true }))
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const getNotificationIcon = (type: string, icon?: any) => {
    if (icon) return icon;
    
    switch (type) {
      case 'success': return CheckCircle;
      case 'error': return AlertCircle;
      case 'warning': return AlertTriangle;
      case 'info': return Info;
      default: return Bell;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'success': return 'from-green-500 to-emerald-500';
      case 'error': return 'from-red-500 to-pink-500';
      case 'warning': return 'from-yellow-500 to-orange-500';
      case 'info': return 'from-blue-500 to-cyan-500';
      default: return 'from-purple-500 to-pink-500';
    }
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  return (
    <>
      {/* Notification Bell */}
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="btn btn-ghost p-2 rounded-xl relative group"
        >
          <Bell className="h-5 w-5 group-hover:animate-pulse" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full flex items-center justify-center font-bold animate-pulse">
              {unreadCount}
            </span>
          )}
        </button>
      </div>

      {/* Notification Dropdown */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-96 bg-gradient-to-br from-white to-purple-50 rounded-2xl shadow-2xl border border-purple-200/50 z-50 max-h-96 overflow-hidden">
            {/* Header */}
            <div className="p-4 border-b border-purple-200/50">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-gray-900">Notifications</h3>
                <div className="flex items-center space-x-2">
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllAsRead}
                      className="text-xs text-purple-600 hover:text-purple-800 font-medium"
                    >
                      Mark all read
                    </button>
                  )}
                  <button
                    onClick={clearAll}
                    className="text-xs text-red-600 hover:text-red-800 font-medium"
                  >
                    Clear all
                  </button>
                </div>
              </div>
            </div>

            {/* Notifications List */}
            <div className="max-h-64 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Bell className="h-8 w-8 text-purple-500" />
                  </div>
                  <p className="text-gray-500 text-sm">No notifications yet</p>
                </div>
              ) : (
                <div className="space-y-1">
                  {notifications.map((notification) => {
                    const Icon = getNotificationIcon(notification.type, notification.icon);
                    const color = getNotificationColor(notification.type);
                    
                    return (
                      <div
                        key={notification.id}
                        className={`p-4 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all duration-200 cursor-pointer border-b border-purple-100/30 ${
                          !notification.read ? 'bg-gradient-to-r from-purple-50/50 to-pink-50/50' : ''
                        }`}
                        onClick={() => markAsRead(notification.id)}
                      >
                        <div className="flex items-start space-x-3">
                          <div className={`w-10 h-10 bg-gradient-to-br ${color} rounded-full flex items-center justify-center flex-shrink-0 ${
                            !notification.read ? 'animate-pulse' : ''
                          }`}>
                            <Icon className="h-5 w-5 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <p className={`font-semibold text-sm ${
                                  !notification.read ? 'text-gray-900' : 'text-gray-600'
                                }`}>
                                  {notification.title}
                                </p>
                                <p className={`text-xs text-gray-500 mt-1 ${
                                  !notification.read ? 'font-medium' : ''
                                }`}>
                                  {formatTimeAgo(notification.timestamp)}
                                </p>
                              </div>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  deleteNotification(notification.id);
                                }}
                                className="text-gray-400 hover:text-red-500 transition-colors"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            </div>
                            <p className={`text-sm ${
                              !notification.read ? 'text-gray-700' : 'text-gray-500'
                            } mt-1`}>
                              {notification.message}
                            </p>
                            {notification.action && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  notification.action.onClick();
                                }}
                                className="mt-2 btn btn-primary text-xs py-1"
                              >
                                {notification.action.label}
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-purple-200/50">
              <button
                onClick={() => setIsOpen(false)}
                className="w-full btn btn-outline text-sm"
              >
                Close
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
