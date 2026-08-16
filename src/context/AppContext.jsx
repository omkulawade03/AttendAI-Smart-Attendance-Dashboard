import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  initialUser, 
  initialSubjects, 
  initialAttendanceRecords, 
  initialStudents, 
  initialTimetable, 
  initialNotifications, 
  initialSettings 
} from '../data/demoData';
import { getStorageItem, setStorageItem } from '../utils/storage';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(() => getStorageItem('attendai_user', initialUser));
  const [subjects, setSubjects] = useState(() => getStorageItem('attendai_subjects', initialSubjects));
  const [attendanceRecords, setAttendanceRecords] = useState(() => getStorageItem('attendai_records', initialAttendanceRecords));
  const [students, setStudents] = useState(() => getStorageItem('attendai_students', initialStudents));
  const [timetable, setTimetable] = useState(() => getStorageItem('attendai_timetable', initialTimetable));
  const [notifications, setNotifications] = useState(() => getStorageItem('attendai_notifications', initialNotifications));
  const [settings, setSettings] = useState(() => getStorageItem('attendai_settings', initialSettings));
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  // Sync with LocalStorage on state change
  useEffect(() => { setStorageItem('attendai_user', user); }, [user]);
  useEffect(() => { setStorageItem('attendai_subjects', subjects); }, [subjects]);
  useEffect(() => { setStorageItem('attendai_records', attendanceRecords); }, [attendanceRecords]);
  useEffect(() => { setStorageItem('attendai_students', students); }, [students]);
  useEffect(() => { setStorageItem('attendai_timetable', timetable); }, [timetable]);
  useEffect(() => { setStorageItem('attendai_notifications', notifications); }, [notifications]);
  useEffect(() => { setStorageItem('attendai_settings', settings); }, [settings]);

  // Actions
  const markAttendanceRecord = (newRecord) => {
    setAttendanceRecords(prev => [newRecord, ...prev]);
    // Optionally update subject counts
    setSubjects(prev => prev.map(sub => {
      if (sub.name.toLowerCase() === newRecord.subject.toLowerCase()) {
        const total = sub.totalClasses + 1;
        const present = newRecord.status.toLowerCase() === 'present' ? sub.present + 1 : sub.present;
        const absent = newRecord.status.toLowerCase() === 'absent' ? sub.absent + 1 : sub.absent;
        const percentage = Number(((present / total) * 100).toFixed(1));
        const riskLevel = percentage < 75 ? 'HIGH' : percentage < 80 ? 'MEDIUM' : 'LOW';
        return { ...sub, totalClasses: total, present, absent, percentage, riskLevel };
      }
      return sub;
    }));
  };

  const addSubject = (subject) => {
    setSubjects(prev => [...prev, { id: `sub-${Date.now()}`, ...subject }]);
  };

  const updateSubject = (id, updatedData) => {
    setSubjects(prev => prev.map(sub => sub.id === id ? { ...sub, ...updatedData } : sub));
  };

  const deleteSubject = (id) => {
    setSubjects(prev => prev.filter(sub => sub.id !== id));
  };

  const markNotificationAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const updateSettings = (newSettings) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  return (
    <AppContext.Provider value={{
      user,
      setUser,
      subjects,
      attendanceRecords,
      students,
      timetable,
      notifications,
      settings,
      isSidebarOpen,
      setIsSidebarOpen,
      isMobileDrawerOpen,
      setIsMobileDrawerOpen,
      markAttendanceRecord,
      addSubject,
      updateSubject,
      deleteSubject,
      markNotificationAsRead,
      clearAllNotifications,
      updateSettings
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);