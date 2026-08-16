import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { GlassCard } from '../components/ui/GlassCard';
import { Search, UserPlus, AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';

export const Students = () => {
  const { students, addStudent } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRisk, setFilterRisk] = useState('ALL');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newRoll, setNewRoll] = useState('');
  const [newCourse, setNewCourse] = useState('Diploma AI & ML');

  // Override first student display name locally if needed
  const modifiedStudents = students.map((student) => {
    if (student.rollNo === '3242') {
      return { ...student, name: 'Om Kulawade' };
    }
    return student;
  });

  const filteredStudents = modifiedStudents.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          student.rollNo.includes(searchQuery);
    const matchesRisk = filterRisk === 'ALL' || student.risk === filterRisk;
    return matchesSearch && matchesRisk;
  });

  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!newName || !newRoll) return;

    const newStudentObj = {
      id: `std-${Date.now()}`,
      rollNo: newRoll,
      name: newName,
      course: newCourse,
      attendance: '78.5%',
      risk: 'LOW'
    };

    addStudent(newStudentObj);
    setNewName('');
    setNewRoll('');
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Student Management</h1>
          <p className="text-sm text-slate-400">Directory of enrolled students in Diploma Artificial Intelligence & Machine Learning.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold text-sm shadow-glow hover:opacity-95 transition-all flex items-center gap-2 self-start"
        >
          <UserPlus className="w-4 h-4"/>
          <span>Add Student</span>
        </button>
      </div>

      <GlassCard className="flex flex-col md:flex-row items-center justify-between gap-4 py-4">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text"
            placeholder="Search student or roll no..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900/60 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-100 focus:outline-none focus:border-primary"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          {['ALL', 'LOW', 'MEDIUM', 'HIGH'].map((risk) => (
            <button
              key={risk}
              onClick={() => setFilterRisk(risk)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filterRisk === risk 
                  ? 'bg-primary text-slate-950 shadow-glow' 
                  : 'bg-slate-900/60 text-slate-400 hover:text-white border border-white/5'
              }`}
            >
              {risk === 'ALL' ? 'All Risks' : `${risk} Risk`}
            </button>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-slate-950/40 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="py-4 px-6">Roll No</th>
                <th className="py-4 px-6">Student Name</th>
                <th className="py-4 px-6">Course</th>
                <th className="py-4 px-6">Overall Attendance</th>
                <th className="py-4 px-6">Risk Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 px-6 font-mono text-xs font-bold text-primary">{student.rollNo}</td>
                    <td className="py-4 px-6 font-medium text-white">{student.name}</td>
                    <td className="py-4 px-6 text-slate-300 text-xs">{student.course}</td>
                    <td className="py-4 px-6 font-semibold text-slate-200">{student.attendance}</td>
                    <td className="py-4 px-6">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1.5 ${
                        student.risk === 'LOW' ? 'bg-success/20 text-success border border-success/30' :
                        student.risk === 'MEDIUM' ? 'bg-warning/20 text-warning border border-warning/30' :
                        'bg-danger/20 text-danger border border-danger/30'
                      }`}>
                        {student.risk === 'LOW' && <CheckCircle2 className="w-3 h-3" />}
                        {student.risk === 'MEDIUM' && <AlertTriangle className="w-3 h-3" />}
                        {student.risk === 'HIGH' && <ShieldAlert className="w-3 h-3" />}
                        {student.risk}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="py-8 text-center text-slate-400 text-sm">
                    No students found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
};