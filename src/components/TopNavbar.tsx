import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, Menu, Moon, Sun, User, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';

export const TopNavbar = ({ onMenuClick }: { onMenuClick?: () => void }) => {
  const { user, logout } = useAuth();
  const { notifications } = useData();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const unreadCount = notifications.filter(n => !n.read && n.userId === user?.id).length;

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  // Close menus when clicking outside
  const navRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-4 sm:px-6 z-10">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="p-2 -ml-2 text-gray-500 hover:text-gray-700 md:hidden"
        >
          <Menu size={20} />
        </button>
        
        <div className="relative hidden sm:block">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={16} className="text-gray-400" />
          </div>
          <input 
            type="text" 
            placeholder="Search..." 
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 sm:text-sm transition duration-150 ease-in-out"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4" ref={navRef}>
        <button onClick={toggleTheme} className="p-2 text-gray-400 hover:text-gray-500 relative transition-colors">
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <div className="relative">
          <button 
            className="p-2 text-gray-400 hover:text-gray-500 relative transition-colors"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
            }}
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white animate-pulse" />
            )}
          </button>
          
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5 focus:outline-none origin-top-right transition-all animate-fade-in">
              <div className="px-4 py-2 border-b text-sm font-medium text-gray-700">Notifications</div>
              <div className="max-h-64 overflow-y-auto">
                {notifications.filter(n => n.userId === user?.id).length > 0 ? (
                  notifications.filter(n => n.userId === user?.id).slice(0, 5).map(notification => (
                    <div key={notification.id} className="px-4 py-3 hover:bg-gray-50 border-b border-gray-100 last:border-0 cursor-pointer">
                      <p className="text-sm text-gray-800">{notification.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{notification.date}</p>
                    </div>
                  ))
                ) : (
                  <div className="px-4 py-3 text-sm text-gray-500">No new notifications</div>
                )}
              </div>
              <div 
                className="px-4 py-2 text-center text-sm text-blue-600 hover:bg-gray-50 cursor-pointer border-t"
                onClick={() => {
                  navigate(`/${user?.role === 'Admin' ? 'admin' : 'employee'}/notifications`);
                  setShowNotifications(false);
                }}
              >
                View all
              </div>
            </div>
          )}
        </div>
        
        <div className="relative flex items-center gap-3 border-l pl-4">
          <div 
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
          >
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-sm font-medium text-gray-900">{user?.name}</span>
              <span className="text-xs text-gray-500">{user?.role}</span>
            </div>
            <img 
              className="h-8 w-8 rounded-full bg-gray-200 border border-gray-200 object-cover" 
              src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name}&background=random`} 
              alt="Profile" 
            />
          </div>

          {showProfileMenu && (
            <div className="absolute right-0 top-10 mt-2 w-48 bg-white rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5 focus:outline-none origin-top-right transition-all animate-fade-in">
              <div 
                className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2 cursor-pointer"
                onClick={() => {
                  navigate(`/${user?.role === 'Admin' ? 'admin' : 'employee'}/profile`);
                  setShowProfileMenu(false);
                }}
              >
                <User size={16} /> Profile
              </div>
              <div 
                className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2 cursor-pointer"
                onClick={() => {
                  navigate('/settings');
                  setShowProfileMenu(false);
                }}
              >
                <Settings size={16} /> Settings
              </div>
              <div className="border-t my-1"></div>
              <div 
                className="px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 cursor-pointer"
                onClick={() => {
                  logout();
                  setShowProfileMenu(false);
                }}
              >
                <LogOut size={16} /> Logout
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
