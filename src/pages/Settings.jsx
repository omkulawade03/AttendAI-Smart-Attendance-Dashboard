import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { GlassCard } from '../components/ui/GlassCard';
import { Settings as SettingsIcon, Bell, Shield, Database, RefreshCw, CheckCircle2, Sliders } from 'lucide-react';

export const Settings = () => {
  const { students, subjects, attendanceRecords } = useApp();
  const [notifications, setNotifications] = useState(true);
  const [autoRiskAlerts, setAutoRiskAlerts] = useState(true);
  const [semester, setSemester] = useState('Fall 2026 - 3rd Year Diploma AI/ML');
  const [threshold, setThreshold] = useState('75');
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleResetData = () => {
    if (window.confirm("Are you sure you want to reset local attendance caches and default configurations?")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">System Settings</h1>
          <p className="text-sm text-slate-400">Manage preferences, threshold parameters, and system configurations for AttendAI.</p>
        </div>
      </div>

      {saved && (
        <div className="p-4 rounded-xl bg-success/10 border border-success/20 text-success text-sm flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5"/>
          <span>Settings successfully updated and saved!</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2">
          <form onSubmit={handleSave} className="space-y-6">
            <div className="flex items-center gap-2 text-primary font-bold pb-2 border-b border-white/10">
              <Sliders className="w-5 h-5"/>
              <h2>Academic & Alert Configurations</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Active Semester / Batch</label>
                <input 
                  type="text"
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-2.5 text-slate-100 text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Minimum Attendance Threshold (%)</label>
                <select 
                  value={threshold}
                  onChange={(e) => setThreshold(e.target.value)}
                  className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-2.5 text-slate-100 text-sm focus:outline-none focus:border-primary"
                >
                  <option value="70">70% (Relaxed)</option>
                  <option value="75">75% (Standard Polytechnic)</option>
                  <option value="80">80% (Strict)</option>
                  <option value="85">85% (Elite)</option>
                </select>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div>
                  <h3 className="text-sm font-bold text-white">Push Notifications</h3>
                  <p className="text-xs text-slate-400">Receive alerts for low student attendance percentages.</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={notifications} 
                  onChange={(e) => setNotifications(e.target.checked)}
                  className="w-4 h-4 rounded border-white/10 bg-slate-900 text-primary focus:ring-primary"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <div>
                  <h3 className="text-sm font-bold text-white">Automated Risk Flagging</h3>
                  <p className="text-xs text-slate-400">Automatically classify students into HIGH / MEDIUM / LOW risk.</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={autoRiskAlerts} 
                  onChange={(e) => setAutoRiskAlerts(e.target.checked)}
                  className="w-4 h-4 rounded border-white/10 bg-slate-900 text-primary focus:ring-primary"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold text-sm shadow-glow hover:opacity-95 transition-all"
            >
              Save Configuration
            </button>
          </form>
        </GlassCard>

        <div className="space-y-6">
          <GlassCard className="space-y-4">
            <div className="flex items-center gap-2 text-indigo-300 font-bold">
              <Database className="w-5 h-5"/>
              <h2>System Cache Info</h2>
            </div>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-slate-400">Enrolled Students</span>
                <span className="font-bold text-white">{students.length}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-slate-400">Active Subjects</span>
                <span className="font-bold text-white">{subjects.length}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-slate-400">Stored Records</span>
                <span className="font-bold text-white">{attendanceRecords.length}</span>
              </div>
            </div>
            <button 
              onClick={handleResetData}
              className="w-full py-2.5 rounded-xl bg-danger/20 border border-danger/30 text-danger text-xs font-bold hover:bg-danger/30 transition-colors flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4"/>
              <span>Reset Local Cache</span>
            </button>
          </GlassCard>

          <GlassCard className="space-y-3">
            <div className="flex items-center gap-2 text-success font-bold">
              <Shield className="w-5 h-5"/>
              <h2>System Security</h2>
            </div>
            <p className="text-xs text-slate-400">
              AttendAI runs entirely on a secure local simulation state with role-based simulation for faculty and student modules.
            </p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};