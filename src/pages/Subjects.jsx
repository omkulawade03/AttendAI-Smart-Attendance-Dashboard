import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { GlassCard } from '../components/ui/GlassCard';
import { getRiskBadgeStyles, formatPercentage } from '../utils/formatters';
import { BookOpen, Plus, Trash2, X } from 'lucide-react';

export const Subjects = () => {
  const { subjects, addSubject, deleteSubject } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [faculty, setFaculty] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && code && faculty) {
      addSubject({
        code,
        name,
        faculty,
        totalClasses: 20,
        present: 16,
        absent: 4,
        percentage: 80.0,
        riskLevel: 'LOW'
      });
      setName('');
      setCode('');
      setFaculty('');
      setIsModalOpen(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Subject Modules</h1>
          <p className="text-sm text-slate-400">Curriculum subjects and faculty assignments for AI & ML.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold text-sm shadow-glow hover:opacity-95 transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Subject</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map((sub) => (
          <GlassCard key={sub.id} className="flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-primary/20 text-indigo-300 border border-primary/30">
                  {sub.code}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${getRiskBadgeStyles(sub.riskLevel)}`}>
                  {sub.riskLevel}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mb-1">{sub.name}</h3>
              <p className="text-xs text-slate-400 mb-4">Faculty: {sub.faculty}</p>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Attendance</span>
                  <span className="font-semibold text-white">{formatPercentage(sub.percentage)}</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${sub.percentage >= 75 ? 'bg-success' : 'bg-danger'}`} style={{ width: `${sub.percentage}%` }} />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs">
              <span className="text-slate-400">{sub.present} / {sub.totalClasses} Classes Attended</span>
              <button 
                onClick={() => deleteSubject(sub.id)}
                className="text-danger hover:text-red-400 transition-colors p-1"
                title="Delete Subject"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Add Subject Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md glass-panel rounded-3xl p-6 border border-white/10 relative">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white">Add New Subject</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Subject Name</label>
                <input 
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="e.g. Deep Learning & Neural Networks"
                  className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-2.5 text-slate-100 text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Subject Code</label>
                <input 
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  required
                  placeholder="e.g. AIML306"
                  className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-2.5 text-slate-100 text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Faculty Name</label>
                <input 
                  type="text"
                  value={faculty}
                  onChange={(e) => setFaculty(e.target.value)}
                  required
                  placeholder="e.g. Dr. Rameshwar Shinde"
                  className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-2.5 text-slate-100 text-sm focus:outline-none focus:border-primary"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold text-sm shadow-glow mt-4"
              >
                Save Subject
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};