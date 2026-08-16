import React from 'react';
import { useApp } from '../context/AppContext';
import { GlassCard } from '../components/ui/GlassCard';
import { summarizeAttendance } from '../utils/calculations';
import { getRiskBadgeStyles, formatPercentage } from '../utils/formatters';
import { 
  BookOpen, 
  CheckCircle2, 
  XCircle, 
  Percent, 
  TrendingUp, 
  BrainCircuit, 
  ArrowRight,
  AlertTriangle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export const Dashboard = () => {
  const { user, subjects, attendanceRecords } = useApp();
  const summary = summarizeAttendance(attendanceRecords);

  const weeklyData = [
    { day: 'Mon', present: 2, absent: 0 },
    { day: 'Tue', present: 1, absent: 1 },
    { day: 'Wed', present: 2, absent: 0 },
    { day: 'Thu', present: 1, absent: 1 },
    { day: 'Fri', present: 2, absent: 0 },
    { day: 'Sat', present: 0, absent: 0 },
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-panel rounded-3xl p-6 lg:p-8 bg-gradient-to-r from-primary/10 via-purple-600/10 to-accent/10 border border-white/10 relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
        <div className="space-y-1 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-indigo-300 text-xs font-semibold border border-primary/30 mb-2">
            <BrainCircuit className="w-3.5 h-3.5" />
            <span>AI Analytics Active</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
            Good Evening, {user?.name ? user.name.split(' ')[0] : 'Om'} 👋
          </h1>
          <p className="text-sm text-slate-300">
            Here is your real-time attendance overview and AI predictive analysis.
          </p>
        </div>
        <div className="flex items-center gap-3 relative z-10">
          <Link 
            to="/mark-attendance"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold text-sm shadow-glow hover:opacity-95 transition-all flex items-center gap-2"
          >
            <span>Mark Attendance</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <GlassCard className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Total Classes</p>
            <h3 className="text-2xl font-bold text-white mt-1">{summary.totalClasses}</h3>
            <span className="text-xs text-indigo-400 flex items-center gap-1 mt-0.5">
              <TrendingUp className="w-3 h-3" /> Semester Track
            </span>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-success/10 border border-success/20 flex items-center justify-center text-success">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Present</p>
            <h3 className="text-2xl font-bold text-white mt-1">{summary.present}</h3>
            <span className="text-xs text-success flex items-center gap-1 mt-0.5">
              Classes attended
            </span>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-danger/10 border border-danger/20 flex items-center justify-center text-danger">
            <XCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Absent</p>
            <h3 className="text-2xl font-bold text-white mt-1">{summary.absent}</h3>
            <span className="text-xs text-danger flex items-center gap-1 mt-0.5">
              Classes missed
            </span>
          </div>
        </GlassCard>

        <GlassCard className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
            <Percent className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Attendance %</p>
            <h3 className="text-2xl font-bold text-white mt-1">{formatPercentage(summary.percentage)}</h3>
            <span className={`text-xs flex items-center gap-1 mt-0.5 ${summary.percentage >= 75 ? 'text-success' : 'text-danger'}`}>
              {summary.percentage >= 75 ? 'Safe Standing' : 'Below 75% Threshold'}
            </span>
          </div>
        </GlassCard>
      </div>

      {/* Charts & AI Insight Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Chart */}
        <GlassCard className="lg:col-span-2 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-white">Weekly Attendance Overview</h2>
              <p className="text-xs text-slate-400">Present vs Absent classes during the week</p>
            </div>
            <Link to="/analytics" className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1">
              <span>Detailed Analytics</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }} 
                />
                <Bar dataKey="present" fill="#22C55E" radius={[6, 6, 0, 0]} name="Present" />
                <Bar dataKey="absent" fill="#EF4444" radius={[6, 6, 0, 0]} name="Absent" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* AI Risk Prediction Card */}
        <GlassCard className="flex flex-col justify-between bg-gradient-to-br from-indigo-950/40 via-slate-900/60 to-purple-950/40 border-primary/30">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                  <BrainCircuit className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-white text-sm">AI Risk Prediction</h3>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-warning/20 text-warning border border-warning/30">
                MEDIUM RISK
              </span>
            </div>

            <div className="space-y-4 my-6">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-400">Machine Learning (AIML302)</span>
                  <span className="text-danger font-bold">68.0%</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-danger h-full rounded-full" style={{ width: '68%' }} />
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-warning/10 border border-warning/20 text-xs text-warning space-y-1.5">
                <div className="font-semibold flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>AI Recommendation</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  Attend the next 4 consecutive classes in Machine Learning to cross the mandatory 75% threshold.
                </p>
              </div>
            </div>
          </div>

          <Link 
            to="/prediction"
            className="w-full py-2.5 px-4 rounded-xl bg-primary/20 hover:bg-primary/30 text-indigo-300 font-semibold text-xs border border-primary/30 transition-all flex items-center justify-center gap-2 mt-4"
          >
            <span>Open AI Prediction Hub</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </GlassCard>
      </div>

      {/* Subject-Wise Attendance Table */}
      <GlassCard>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-bold text-white">Subject-Wise Attendance</h2>
            <p className="text-xs text-slate-400">Detailed breakdown per course module</p>
          </div>
          <Link to="/subjects" className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1">
            <span>View All Subjects</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="py-3 px-4">Subject Code & Name</th>
                <th className="py-3 px-4">Faculty</th>
                <th className="py-3 px-4">Classes</th>
                <th className="py-3 px-4">Percentage</th>
                <th className="py-3 px-4">Risk Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {subjects.map((sub) => (
                <tr key={sub.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-4 px-4 font-medium text-white">
                    <div>{sub.name}</div>
                    <span className="text-xs text-slate-400 font-normal">{sub.code}</span>
                  </td>
                  <td className="py-4 px-4 text-slate-300">{sub.faculty}</td>
                  <td className="py-4 px-4 text-slate-300">{sub.present} / {sub.totalClasses}</td>
                  <td className="py-4 px-4 font-semibold text-white">{formatPercentage(sub.percentage)}</td>
                  <td className="py-4 px-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${getRiskBadgeStyles(sub.riskLevel)}`}>
                      {sub.riskLevel}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
};