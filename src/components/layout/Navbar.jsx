import React from 'react';
import { ShieldCheck, Bell } from 'lucide-react';

export const Navbar = () => {
  return (
    <header className="h-16 border-b border-white/10 bg-slate-900/40 backdrop-blur-md px-6 flex items-center justify-between z-20">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white shadow-glow">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div>
          <span className="text-lg font-black tracking-wider bg-gradient-to-r from-white via-indigo-200 to-indigo-400 bg-clip-text text-transparent">
            AttendAI
          </span>
          <span className="block text-[10px] text-slate-400 uppercase tracking-widest font-semibold">
            AI & ML Diploma System
          </span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden xl:block text-right">
          <span className="text-xs font-semibold text-indigo-300 block">Created & Designed by</span>
          <span className="text-xs font-bold text-white">Om Prashant Kulawade</span>
        </div>

        <button className="relative p-2 rounded-xl bg-slate-900/60 border border-white/10 text-slate-300 hover:text-white transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary animate-pulse" />
        </button>

        <div className="flex items-center gap-3 pl-3 border-l border-white/10">
          <div className="w-9 h-9 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary font-bold text-sm">
            OP
          </div>
          <div className="hidden md:block text-left">
            <h4 className="text-xs font-bold text-white">Om Prashant Kulawade</h4>
            <p className="text-[10px] text-slate-400">Project Owner & Developer</p>
          </div>
        </div>
      </div>
    </header>
  );
};