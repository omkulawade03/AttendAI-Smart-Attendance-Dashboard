import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { GlassCard } from '../components/ui/GlassCard';
import { predictAttendanceTrend, calculateRequiredAttendance } from '../services/attendancePredictionService';
import { BrainCircuit, Sparkles, AlertTriangle, TrendingUp, Calculator } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export const Prediction = () => {
  const { subjects } = useApp();
  const [attended, setAttended] = useState(98);
  const [total, setTotal] = useState(120);

  const currentPct = Number(((attended / total) * 100).toFixed(1));
  const req75 = calculateRequiredAttendance(attended, total, 75);
  const req80 = calculateRequiredAttendance(attended, total, 80);
  const chartData = predictAttendanceTrend(currentPct);

  return (
    <div className="space-y-8 pb-12">
      <div className="glass-panel rounded-3xl p-6 lg:p-8 bg-gradient-to-r from-indigo-950/60 via-purple-950/40 to-slate-900/60 border border-primary/30 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary shadow-glow">
            <BrainCircuit className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-white">AI Attendance Risk Analysis & Forecasting</h1>
        </div>
        <p className="text-sm text-slate-300 max-w-2xl">
          Advanced statistical machine learning simulation evaluating attendance persistence, threshold risks, and end-of-semester trajectories.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-1 space-y-6">
          <div className="flex items-center gap-2 text-primary font-bold">
            <Calculator className="w-5 h-5" />
            <h2>Interactive Attendance Calculator</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Classes Attended</label>
              <input 
                type="number"
                value={attended}
                onChange={(e) => setAttended(Math.max(0, Number(e.target.value)))}
                className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-2.5 text-slate-100 text-sm focus:outline-none focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">Total Classes Conducted</label>
              <input 
                type="number"
                value={total}
                onChange={(e) => setTotal(Math.max(1, Number(e.target.value)))}
                className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-2.5 text-slate-100 text-sm focus:outline-none focus:border-primary"
              />
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Current Percentage:</span>
                <span className={`font-bold ${currentPct >= 75 ? 'text-success' : 'text-danger'}`}>{currentPct}%</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Classes to reach 75%:</span>
                <span className="font-bold text-indigo-300">{req75} classes</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Classes to reach 80%:</span>
                <span className="font-bold text-indigo-300">{req80} classes</span>
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white">Attendance Forecast & Trend</h2>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/20 text-indigo-300 border border-primary/30">
                AI Model v2.4
              </span>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="week" stroke="#94a3b8" fontSize={12} />
                  <YAxis domain={[50, 100]} stroke="#94a3b8" fontSize={12} />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }} />
                  <Line type="monotone" dataKey="attendance" stroke="#06B6D4" strokeWidth={3} dot={{ fill: '#06B6D4', r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-warning/10 border border-warning/20 flex items-start gap-3 mt-4">
            <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
            <div className="text-xs text-slate-300 space-y-1">
              <p className="font-bold text-warning">AI Recommendation</p>
              <p>Maintain consistent attendance above 80% for the upcoming two weeks to build a safety margin in Machine Learning.</p>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};