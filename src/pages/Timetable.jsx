import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { GlassCard } from '../components/ui/GlassCard';
import { Calendar, Clock, MapPin, User } from 'lucide-react';

export const Timetable = () => {
  const { timetable } = useApp();
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const [activeDay, setActiveDay] = useState("Monday");

  const filteredTimetable = timetable.filter(t => t.day.toLowerCase() === activeDay.toLowerCase());

  return (
    <div className="space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Class Timetable</h1>
        <p className="text-sm text-slate-400">Weekly schedule of lectures and practical lab sessions.</p>
      </div>

      {/* Days Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {days.map(day => (
          <button
            key={day}
            onClick={() => setActiveDay(day)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
              activeDay === day 
                ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-glow' 
                : 'glass-panel text-slate-400 hover:text-white'
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredTimetable.length > 0 ? (
          filteredTimetable.map((item, idx) => (
            <GlassCard key={idx} className="flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-primary/20 text-indigo-300 border border-primary/30 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {item.time}
                  </span>
                  <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-accent" />
                    {item.room}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.subject}</h3>
                <p className="text-xs text-slate-300 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-purple-400" />
                  {item.faculty}
                </p>
              </div>
            </GlassCard>
          ))
        ) : (
          <GlassCard className="col-span-full py-12 text-center text-slate-400">
            No classes scheduled for {activeDay}. Enjoy your holiday!
          </GlassCard>
        )}
      </div>
    </div>
  );
};