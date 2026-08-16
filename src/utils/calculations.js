export const calculateAttendancePercentage = (present, total) => {
  if (!total || total <= 0) return 0;
  return Number(((present / total) * 100).toFixed(1));
};

export const calculateStreak = (attendanceRecords) => {
  if (!attendanceRecords || attendanceRecords.length === 0) return 0;
  
  // Sort by date descending
  const sorted = [...attendanceRecords].sort((a, b) => new Date(b.date) - new Date(a.date));
  let streak = 0;
  
  for (const record of sorted) {
    if (record.status.toLowerCase() === 'present' || record.status.toLowerCase() === 'late') {
      streak++;
    } else {
      break;
    }
  }
  return streak;
};

export const summarizeAttendance = (records) => {
  if (!records || records.length === 0) {
    return { totalClasses: 0, present: 0, absent: 0, late: 0, percentage: 0 };
  }

  const totalClasses = records.length;
  const present = records.filter(r => r.status.toLowerCase() === 'present').length;
  const absent = records.filter(r => r.status.toLowerCase() === 'absent').length;
  const late = records.filter(r => r.status.toLowerCase() === 'late').length;
  const effectivePresent = present + (late * 0.5); // Count late as half present or full depending on preference
  const percentage = calculateAttendancePercentage(effectivePresent, totalClasses);

  return { totalClasses, present, absent, late, percentage };
};