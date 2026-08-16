export const initialUser = {
  name: "Om Prashant Kulawade",
  email: "om.kulawade@attendai.edu",
  role: "Diploma Student — Artificial Intelligence & Machine Learning",
  avatar: null,
  course: "Diploma in Artificial Intelligence & Machine Learning",
  year: "3rd Year (V Semester)",
  studentId: "AIML-2026-042",
  rollNumber: "3242",
  institution: "Government Polytechnic / Technical Institute"
};

export const initialSubjects = [
  { id: "sub-1", code: "AIML301", name: "Artificial Intelligence", faculty: "Dr. A. K. Sharma", totalClasses: 28, present: 26, absent: 2, percentage: 92.8, riskLevel: "LOW" },
  { id: "sub-2", code: "AIML302", name: "Machine Learning", faculty: "Prof. Sneha Patil", totalClasses: 25, present: 17, absent: 8, percentage: 68.0, riskLevel: "HIGH" },
  { id: "sub-3", code: "AIML303", name: "Database Management Systems", faculty: "Dr. Rajesh Kumar", totalClasses: 26, present: 21, absent: 5, percentage: 80.8, riskLevel: "LOW" },
  { id: "sub-4", code: "AIML304", name: "Web Development & UI/UX", faculty: "Prof. Priya Deshmukh", totalClasses: 23, present: 18, absent: 5, percentage: 78.3, riskLevel: "MEDIUM" },
  { id: "sub-5", code: "AIML305", name: "Computer Networks & Security", faculty: "Dr. V. N. Kulkarni", totalClasses: 22, present: 16, absent: 6, percentage: 72.7, riskLevel: "MEDIUM" },
];

export const initialAttendanceRecords = [
  { id: "att-1", date: "2026-08-14", subject: "Artificial Intelligence", code: "AIML301", status: "Present", faculty: "Dr. A. K. Sharma", time: "10:00 AM" },
  { id: "att-2", date: "2026-08-14", subject: "Machine Learning", code: "AIML302", status: "Absent", faculty: "Prof. Sneha Patil", time: "11:30 AM" },
  { id: "att-3", date: "2026-08-13", subject: "Database Management Systems", code: "AIML303", status: "Present", faculty: "Dr. Rajesh Kumar", time: "09:00 AM" },
  { id: "att-4", date: "2026-08-13", subject: "Web Development & UI/UX", code: "AIML304", status: "Present", faculty: "Prof. Priya Deshmukh", time: "02:00 PM" },
  { id: "att-5", date: "2026-08-12", subject: "Computer Networks & Security", code: "AIML305", status: "Late", faculty: "Dr. V. N. Kulkarni", time: "10:30 AM" },
  { id: "att-6", date: "2026-08-12", subject: "Artificial Intelligence", code: "AIML301", status: "Present", faculty: "Dr. A. K. Sharma", time: "01:00 PM" },
  { id: "att-7", date: "2026-08-11", subject: "Machine Learning", code: "AIML302", status: "Absent", faculty: "Prof. Sneha Patil", time: "11:30 AM" },
  { id: "att-8", date: "2026-08-11", subject: "Database Management Systems", code: "AIML303", status: "Present", faculty: "Dr. Rajesh Kumar", time: "03:00 PM" }
];

export const initialStudents = [
  { id: "std-1", rollNo: "3242", name: "Om Kulawade", course: "Diploma AI & ML", year: "3rd Year", attendance: "81.7%", risk: "LOW" },
  { id: "std-2", rollNo: "3243", name: "Ananya Deshmukh", course: "Diploma AI & ML", year: "3rd Year", attendance: "89.2%", risk: "LOW" },
  { id: "std-3", rollNo: "3244", name: "Rohan Joshi", course: "Diploma AI & ML", year: "3rd Year", attendance: "67.4%", risk: "HIGH" },
  { id: "std-4", rollNo: "3245", name: "Tanvi Kulkarni", course: "Diploma AI & ML", year: "3rd Year", attendance: "74.0%", risk: "MEDIUM" },
  { id: "std-5", rollNo: "3246", name: "Aditya Shinde", course: "Diploma AI & ML", year: "3rd Year", attendance: "93.5%", risk: "LOW" },
  { id: "std-6", rollNo: "3247", name: "Neha More", course: "Diploma AI & ML", year: "3rd Year", attendance: "65.0%", risk: "HIGH" }
];

export const initialTimetable = [
  { day: "Monday", time: "09:00 AM - 10:30 AM", subject: "Database Management Systems", room: "Lab 3", faculty: "Dr. Rajesh Kumar" },
  { day: "Monday", time: "10:45 AM - 12:15 PM", subject: "Artificial Intelligence", room: "Room 204", faculty: "Dr. A. K. Sharma" },
  { day: "Tuesday", time: "10:00 AM - 11:30 AM", subject: "Machine Learning", room: "AI Lab 1", faculty: "Prof. Sneha Patil" },
  { day: "Tuesday", time: "01:00 PM - 02:30 PM", subject: "Web Development & UI/UX", room: "Computer Lab 2", faculty: "Prof. Priya Deshmukh" },
  { day: "Wednesday", time: "09:00 AM - 10:30 AM", subject: "Computer Networks & Security", room: "Room 105", faculty: "Dr. V. N. Kulkarni" },
  { day: "Wednesday", time: "11:00 AM - 12:30 PM", subject: "Artificial Intelligence", room: "Room 204", faculty: "Dr. A. K. Sharma" },
  { day: "Thursday", time: "10:00 AM - 11:30 AM", subject: "Machine Learning", room: "AI Lab 1", faculty: "Prof. Sneha Patil" },
  { day: "Thursday", time: "02:00 PM - 03:30 PM", subject: "Database Management Systems", room: "Lab 3", faculty: "Dr. Rajesh Kumar" },
  { day: "Friday", time: "09:00 AM - 10:30 AM", subject: "Web Development & UI/UX", room: "Computer Lab 2", faculty: "Prof. Priya Deshmukh" },
  { day: "Friday", time: "11:00 AM - 12:30 PM", subject: "Computer Networks & Security", room: "Room 105", faculty: "Dr. V. N. Kulkarni" }
];

export const initialNotifications = [
  { id: "notif-1", title: "Attendance Warning", message: "Your Machine Learning attendance is 68.0%, which is below the 75% required threshold.", type: "warning", time: "2 hours ago", read: false },
  { id: "notif-2", title: "Attendance Improved", message: "Your overall attendance increased by 2.4% this week. Keep up the good work!", type: "success", time: "1 day ago", read: true },
  { id: "notif-3", title: "Timetable Reminder", message: "Artificial Intelligence class starts tomorrow at 10:45 AM in Room 204.", type: "info", time: "2 days ago", read: true }
];

export const initialSettings = {
  theme: "dark",
  attendanceThreshold: 75,
  dailyReminder: true,
  attendanceWarnings: true,
  reportNotifications: true
};