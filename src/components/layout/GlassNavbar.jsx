import React from 'react';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import { Bell, Sun, Moon, Menu, ShieldCheck, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const GlassNavbar = () => {
  const { user, notifications, setIsMobileDrawerOpen, isMobileDrawerOpen } = useApp();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-30 w-full glass-panel border-b border-white/10 px-4 lg:px-8 py-3.5 flex items-center justify-between backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <button 
          onClick={() => setIsMobileDrawerOpen(!isMobileDrawerOpen)}
          className="lg:hidden p-2 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-slate-200 transition-colors"
          aria-label="Toggle Mobile Menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center shadow-glow">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-200 bg-clip-text text-transparent">
              AttendAI
            </span>
            <span className="hidden sm:inline-block ml-2 text-xs px-2 py-0.5 rounded-full bg-primary/20 text-indigo-300 border border-primary/30">
              Diploma AI & ML
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className="p-2.5 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 hover:text-white border border-white/5 transition-all"
          title="Toggle Theme"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-warning" /> : <Moon className="w-4 h-4 text-indigo-400" />}
        </button>

        {/* Notifications Bell */}
        <Link 
          to="/notifications" 
          className="relative p-2.5 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 hover:text-white border border-white/5 transition-all"
          title="Notifications"
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-danger text-white text-xs flex items-center justify-center font-bold animate-pulse">
              {unreadCount}
            </span>
          )}
        </Link>

        {/* User Profile Badge */}
        <div 
          onClick={() => navigate('/profile')}
          className="flex items-center gap-3 pl-2 border-l border-white/10 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold shadow-md group-hover:scale-105 transition-transform">
            {user?.name ? user.name.charAt(0) : <User className="w-4 h-4" />}
          </div>
          <div className="hidden md:block text-left">
            <div className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
              {user?.name || "Om Kulawade"}
            </div>
            <div className="text-xs text-slate-400 truncate max-w-[150px]">
              {user?.role || "AI & ML Student"}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};