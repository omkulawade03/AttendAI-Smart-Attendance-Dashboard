import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { GlassCard } from '../components/ui/GlassCard';
import { getStatusBadgeStyles, formatDate } from '../utils/formatters';
import { Search, Calendar, Filter, CheckCircle2 } from 'lucide-react';

export const Attendance = () => {
  const { attendanceRecords } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const filteredRecords = attendanceRecords.filter(record => {
    const matchesSearch = record.subject.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          record.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          record.faculty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || record.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Attendance Records</h1>
          <p className="text-sm text-slate-400">Complete historical log of all attended and missed classes.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search subject or faculty..."
              className="bg-slate-900/60 border border-white/10 rounded-xl px-4 py-2 pl-10 text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-primary"
            />
          </div>
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-900/60 border border-white/10 rounded-xl px-4 py-2 text-slate-100 text-sm focus:outline-none focus:border-primary"
          >
            <option value="ALL">All Status</option>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="Late">Late</option>
          </select>
        </div>
      </div>

      <GlassCard>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="py-3 px-4">Date & Time</th>
                <th className="py-3 px-4">Subject</th>
                <th className="py-3 px-4">Faculty</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {filteredRecords.length > 0 ? (
                filteredRecords.map((record) => (
                  <tr key={record.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4 text-slate-300">
                      <div className="font-medium text-white">{formatDate(record.date)}</div>
                      <span className="text-xs text-slate-400">{record.time}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="font-medium text-white">{record.subject}</div>
                      <span className="text-xs text-slate-400">{record.code}</span>
                    </td>
                    <td className="py-4 px-4 text-slate-300">{record.faculty}</td>
                    <td className="py-4 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${getStatusBadgeStyles(record.status)}`}>
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="py-8 text-center text-slate-400 text-sm">
                    No attendance records found matching your filter.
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