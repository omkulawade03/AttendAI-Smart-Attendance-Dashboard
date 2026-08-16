import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, Users, BookOpen, Calendar, BarChart3, BrainCircuit, Settings as SettingsIcon } from 'lucide-react';

export const Sidebar = () => {
  const navItems = [
    { label: 'Dashboard', path: '/', icon: LayoutDashboard },
    { label: 'Mark Attendance', path: '/mark-attendance', icon: CheckSquare },
    { label: 'Students', path: '/students', icon: Users },
    { label: 'Subjects', path: '/subjects', icon: BookOpen },
    { label: 'Timetable', path: '/timetable', icon: Calendar },
    { label: 'Analytics', path: '/analytics', icon: BarChart3 },
    { label: 'AI Prediction', path: '/prediction', icon: BrainCircuit },
    { label: 'Settings', path: '/settings', icon: SettingsIcon },
  ];

  return (
    <aside className="w-64 border-r border-white/10 bg-slate-900/20 backdrop-blur-md hidden lg:flex flex-col justify-between p-4">
      <nav className="space-y-1.5">
        <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
          Main Navigation
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-glow'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="space-y-3">
        <div className="p-4 rounded-2xl bg-gradient-to-b from-slate-900/80 to-slate-950/80 border border-white/10">
          <span className="text-[10px] font-bold uppercase tracking-wider text-primary block mb-1">
            Created & Designed By
          </span>
          <p className="text-xs font-bold text-white tracking-wide">Om Prashant Kulawade</p>
        </div>
      </div>
    </aside>
  );
};