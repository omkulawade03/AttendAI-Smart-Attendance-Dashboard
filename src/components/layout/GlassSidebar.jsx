import React from 'react';
import { NavLink } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { 
  LayoutDashboard, 
  Users, 
  CalendarCheck, 
  BookOpen, 
  Calendar, 
  BarChart3, 
  BrainCircuit, 
  Sparkles, 
  FileText, 
  Bell, 
  UserCheck, 
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export const GlassSidebar = () => {
  const { isSidebarOpen, setIsSidebarOpen, isMobileDrawerOpen, setIsMobileDrawerOpen, user } = useApp();

  const mainNav = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Students', path: '/students', icon: Users },
    { name: 'Attendance', path: '/attendance', icon: CalendarCheck },
    { name: 'Mark Attendance', path: '/mark-attendance', icon: UserCheck },
    { name: 'Subjects', path: '/subjects', icon: BookOpen },
    { name: 'Timetable', path: '/timetable', icon: Calendar },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 },
  ];

  const aiNav = [
    { name: 'AI Prediction', path: '/prediction', icon: BrainCircuit },
    { name: 'AI Insights', path: '/insights', icon: Sparkles },
    { name: 'Reports', path: '/reports', icon: FileText },
  ];

  const accountNav = [
    { name: 'Profile', path: '/profile', icon: UserCheck },
    { name: 'Notifications', path: '/notifications', icon: Bell },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  const renderLinks = (items) => (
    <div className="space-y-1">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={() => setIsMobileDrawerOpen(false)}
            className={({ isActive }) => `
              flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 group
              ${isActive 
                ? 'bg-gradient-to-r from-primary/20 to-secondary/20 text-white border border-primary/30 shadow-glow' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }
            `}
          >
            {({ isActive }) => (
              <>
                <Icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${isActive ? 'text-primary' : 'text-slate-400'}`} />
                {isSidebarOpen && <span className="truncate">{item.name}</span>}
              </>
            )}
          </NavLink>
        );
      })}
    </div>
  );

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileDrawerOpen && (
        <div 
          onClick={() => setIsMobileDrawerOpen(false)} 
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed lg:sticky top-0 left-0 z-50 h-screen glass-panel border-r border-white/10 flex flex-col transition-all duration-300
        ${isSidebarOpen ? 'w-64' : 'w-20'}
        ${isMobileDrawerOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Sidebar Header */}
        <div className="p-4 flex items-center justify-between border-b border-white/10">
          {isSidebarOpen ? (
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-400 bg-clip-text text-transparent">
                AttendAI
              </span>
            </div>
          ) : (
            <span className="font-bold text-lg text-primary mx-auto">AI</span>
          )}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="hidden lg:flex p-1.5 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 transition-colors"
          >
            {isSidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div>
            {isSidebarOpen && <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2 px-3">Main</p>}
            {renderLinks(mainNav)}
          </div>

          <div>
            {isSidebarOpen && <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2 px-3">AI & Analytics</p>}
            {renderLinks(aiNav)}
          </div>

          <div>
            {isSidebarOpen && <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2 px-3">Account</p>}
            {renderLinks(accountNav)}
          </div>
        </div>

        {/* Footer Attribution */}
        {isSidebarOpen && (
          <div className="p-4 border-t border-white/10 bg-slate-900/40 text-xs text-slate-400">
            <p className="font-semibold text-slate-300">Created & Designed by</p>
            <p className="text-indigo-300 font-medium">{user?.name || "Om Prashant Kulawade"}</p>
          </div>
        )}
      </aside>
    </>
  );
};