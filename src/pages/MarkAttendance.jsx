import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { GlassCard } from '../components/ui/GlassCard';
import { CheckCircle2, XCircle, Clock, Save, Search, AlertCircle } from 'lucide-react';

export const MarkAttendance = () => {
  const { students, subjects, markAttendanceRecord } = useApp();
  const [selectedSubject, setSelectedSubject] = useState(subjects[0]?.name || 'Artificial Intelligence');
  const [attendanceState, setAttendanceState] = useState(() => {
    const initial = {};
    students.forEach(s => { initial[s.id] = 'Present'; });
    return initial;
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleStatusChange = (studentId, status) => {
    setAttendanceState(prev => ({ ...prev, [studentId]: status }));
  };

  const markAll = (status) => {
    const updated = {};
    students.forEach(s => { updated[s.id] = status; });
    setAttendanceState(updated);
  };

  const handleSave = () => {
    const today = new Date().toISOString().split('T')[0];
    students.forEach(student => {
      const status = attendanceState[student.id] || 'Present';
      markAttendanceRecord({
        id: `att-${Date.now()}-${student.id}`,
        date: today,
        subject: selectedSubject,
        code: subjects.find(s => s.name === selectedSubject)?.code || 'AIML301',
        status,
        faculty: 'Faculty Member',
        time: '10:00 AM'
      });
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.rollNo.includes(searchTerm)
  );

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Mark Class Attendance</h1>
          <p className="text-sm text-slate-400">Faculty attendance recording portal for AI & ML diploma batches.</p>
        </div>
        <div className="flex items-center gap-3">
          <select 
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="bg-slate-900/60 border border-white/10 rounded-xl px-4 py-2.5 text-slate-100 text-sm focus:outline-none focus:border-primary"
          >
            {subjects.map(sub => (
              <option key={sub.id} value={sub.name}>{sub.name} ({sub.code})</option>
            ))}
          </select>
          <button 
            onClick={handleSave}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-success to-emerald-600 text-white font-semibold text-sm shadow-glow hover:opacity-95 transition-all flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Attendance</span>
          </button>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-xl bg-success/10 border border-success/20 text-success text-sm flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" />
          <span>Attendance successfully recorded and synced to student profiles!</span>
        </div>
      )}

      <GlassCard>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by roll no or name..."
              className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-2 pl-10 text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => markAll('Present')}
              className="px-3 py-1.5 rounded-lg bg-success/20 text-success text-xs font-semibold hover:bg-success/30 transition-colors border border-success/30"
            >
              Mark All Present
            </button>
            <button 
              onClick={() => markAll('Absent')}
              className="px-3 py-1.5 rounded-lg bg-danger/20 text-danger text-xs font-semibold hover:bg-danger/30 transition-colors border border-danger/30"
            >
              Mark All Absent
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="py-3 px-4">Roll No</th>
                <th className="py-3 px-4">Student Name</th>
                <th className="py-3 px-4">Course</th>
                <th className="py-3 px-4 text-center">Attendance Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {filteredStudents.map((student) => {
                const status = attendanceState[student.id] || 'Present';
                return (
                  <tr key={student.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4 font-mono font-bold text-indigo-300">{student.rollNo}</td>
                    <td className="py-4 px-4 font-medium text-white">{student.name}</td>
                    <td className="py-4 px-4 text-slate-400">{student.course}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-center gap-2">
                        {['Present', 'Absent', 'Late'].map((st) => {
                          const active = status === st;
                          return (
                            <button
                              key={st}
                              onClick={() => handleStatusChange(student.id, st)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                                active 
                                  ? st === 'Present' ? 'bg-success text-white border-success shadow-md' 
                                    : st === 'Absent' ? 'bg-danger text-white border-danger shadow-md' 
                                    : 'bg-warning text-white border-warning shadow-md'
                                  : 'bg-slate-900/40 text-slate-400 border-white/10 hover:bg-slate-800'
                              }`}
                            >
                              {st}
                            </button>
                          );
                        })}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
};