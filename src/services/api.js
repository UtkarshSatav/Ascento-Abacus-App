// ─── Ascento API Service ─────────────────────────────────────────────────────
// Connects the app to the same Express backend as the website.
// Auth: POST /api/auth/login → returns sessionKey
// All subsequent calls include x-session-key header.

import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE = 'https://ascento-abacus.vercel.app/api';

// ─── Session Management ──────────────────────────────────────────────────────

export async function getSessionKey() {
  return AsyncStorage.getItem('ascento_session_key');
}

export async function setSessionKey(key) {
  await AsyncStorage.setItem('ascento_session_key', key);
}

export async function clearSession() {
  await AsyncStorage.multiRemove(['ascento_session_key', 'ascento_user']);
}

export async function getStoredUser() {
  const raw = await AsyncStorage.getItem('ascento_user');
  return raw ? JSON.parse(raw) : null;
}

export async function setStoredUser(user) {
  await AsyncStorage.setItem('ascento_user', JSON.stringify(user));
}

// ─── Base Fetch ──────────────────────────────────────────────────────────────

async function apiFetch(path, options = {}) {
  const sessionKey = await getSessionKey();
  const headers = {
    'Content-Type': 'application/json',
    ...(sessionKey ? { 'x-session-key': sessionKey } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const json = await res.json();

  if (!res.ok) {
    if (res.status === 401) {
      await clearSession();
    }
    throw new Error(json.message || `API Error ${res.status}`);
  }

  return { success: true, data: json.data, message: json.message };
}

// ─── Auth ────────────────────────────────────────────────────────────────────

export async function loginStudent(identifier, password) {
  const res = await apiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ identifier, password, role: 'student' }),
  });
  await setSessionKey(res.data.sessionKey);
  await setStoredUser(res.data.user);
  return res.data;
}

export async function logoutStudent() {
  try {
    await apiFetch('/auth/logout', { method: 'POST' });
  } finally {
    await clearSession();
  }
}

export async function getMe() {
  const res = await apiFetch('/auth/me');
  return res.data;
}

// ─── Dashboard ───────────────────────────────────────────────────────────────

export async function getStudentDashboard() {
  const res = await apiFetch('/student/dashboard');
  return res.data;
}

// ─── Current Class / Enrollment ──────────────────────────────────────────────

export async function getCurrentClass() {
  const res = await apiFetch('/student/current-class');
  return res.data;
}

// ─── Attendance ──────────────────────────────────────────────────────────────

export async function getAttendance(params = {}) {
  const query = new URLSearchParams();
  if (params.page) query.set('page', String(params.page));
  if (params.limit) query.set('limit', String(params.limit));
  if (params.academicYear) query.set('academicYear', params.academicYear);
  const qs = query.toString();
  const res = await apiFetch(`/student/attendance${qs ? `?${qs}` : ''}`);
  return res.data;
}

// ─── Fees ────────────────────────────────────────────────────────────────────

export async function getFees() {
  const res = await apiFetch('/student/fees');
  return res.data;
}

// ─── Exams ───────────────────────────────────────────────────────────────────

export async function getExams() {
  const res = await apiFetch('/student/exams');
  return res.data;
}

// ─── Marks ───────────────────────────────────────────────────────────────────

export async function getMarks() {
  const res = await apiFetch('/student/marks');
  return res.data;
}

// ─── Report Card ─────────────────────────────────────────────────────────────

export async function getReportCard(examId) {
  const qs = examId ? `?examId=${examId}` : '';
  const res = await apiFetch(`/student/report-card${qs}`);
  return res.data;
}

// ─── Timetable ───────────────────────────────────────────────────────────────

export async function getTimetable() {
  const res = await apiFetch('/student/timetable');
  return res.data;
}

// ─── Homework ────────────────────────────────────────────────────────────────

export async function getHomework(params = {}) {
  const query = new URLSearchParams();
  if (params.page) query.set('page', String(params.page));
  if (params.limit) query.set('limit', String(params.limit));
  const qs = query.toString();
  const res = await apiFetch(`/student/homework${qs ? `?${qs}` : ''}`);
  return res.data;
}

// ─── Notifications ───────────────────────────────────────────────────────────

export async function getNotifications() {
  const res = await apiFetch('/notifications');
  return res.data;
}

// ─── Events ──────────────────────────────────────────────────────────────────

export async function getEvents() {
  const res = await apiFetch('/events');
  return res.data;
}

// ─── Change Password ─────────────────────────────────────────────────────────

export async function changePassword(currentPassword, newPassword) {
  const res = await apiFetch('/student/change-password', {
    method: 'POST',
    body: JSON.stringify({ currentPassword, newPassword }),
  });
  return res.data;
}

// ─── Inquiries (Contact Form) ────────────────────────────────────────────────

export async function submitInquiry({ name, phone, age, program, message }) {
  const res = await fetch(`${API_BASE}/admin/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      studentName: name,
      email: 'app-inquiry@ascentoabacus.com',
      phone,
      course: program || 'General',
      source: 'App',
      message: [age ? `Child's Age: ${age}` : '', message || ''].filter(Boolean).join('. ') || 'Inquiry from app',
    }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.error || json.message || 'Failed to submit inquiry');
  return json;
}

// ─── Data Transformers ───────────────────────────────────────────────────────

export function transformStudentProfile(apiUser, enrollment) {
  return {
    name: apiUser.fullName || apiUser.name || 'Student',
    id: apiUser.userId || apiUser._id || '',
    class: enrollment
      ? `${enrollment.classId?.name || ''}${enrollment.sectionId?.name ? ' - ' + enrollment.sectionId.name : ''}`
      : 'Not Enrolled',
    roll: apiUser.rollNumber || '',
    avatar: (apiUser.fullName || 'S').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(),
    email: apiUser.parentEmail || apiUser.email || '',
    phone: apiUser.parentPhone || '',
    dob: apiUser.dateOfBirth
      ? new Date(apiUser.dateOfBirth).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
      : '',
    gender: apiUser.gender || '',
    blood: apiUser.bloodGroup || '',
    address: [apiUser.address, apiUser.city, apiUser.state].filter(Boolean).join(', '),
    parent: apiUser.parentName || '',
    parentPhone: apiUser.parentPhone || '',
    parentEmail: apiUser.parentEmail || '',
    joined: apiUser.createdAt
      ? new Date(apiUser.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
      : '',
    domainName: enrollment?.classId?.domainId?.name || '',
  };
}

export function transformDashboardToKPIs(dashboard) {
  const attendancePct = dashboard.attendance?.monthly ?? 0;
  const pendingFeesTotal = (dashboard.pendingFees || []).reduce((a, f) => a + (f.amount || 0), 0);
  const upcomingExamCount = (dashboard.upcomingExams || []).length;
  const nextExam = dashboard.upcomingExams?.[0];

  return [
    {
      label: 'Attendance',
      value: `${Math.round(attendancePct)}%`,
      sub: attendancePct < 85 ? 'Below 85% target' : 'On target',
      icon: 'calendar',
      color: attendancePct < 85 ? '#f59e0b' : '#10b981',
    },
    {
      label: 'Pending Homework',
      value: String((dashboard.pendingHomework || []).length),
      sub: 'Assignments due',
      icon: 'document-text',
      color: '#6366f1',
    },
    {
      label: 'Pending Fees',
      value: pendingFeesTotal > 0 ? `₹${pendingFeesTotal.toLocaleString('en-IN')}` : '₹0',
      sub: pendingFeesTotal > 0 ? 'Payment due' : 'All clear',
      icon: 'wallet',
      color: pendingFeesTotal > 0 ? '#ef4444' : '#10b981',
    },
    {
      label: 'Upcoming Exams',
      value: String(upcomingExamCount),
      sub: nextExam
        ? `Next: ${new Date(nextExam.examStartDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}`
        : 'None scheduled',
      icon: 'school',
      color: '#10b981',
    },
  ];
}

export function transformFees(apiFees) {
  return (apiFees || []).map(f => ({
    type: f.feeType || 'Fee',
    amount: f.amount || 0,
    due: f.dueDate
      ? new Date(f.dueDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
      : '',
    status: f.paymentStatus === 'paid' ? 'Paid' : 'Pending',
    id: f._id,
  }));
}

export function transformExams(apiExams) {
  return (apiExams || []).map(e => {
    const start = e.examStartDate ? new Date(e.examStartDate) : null;
    const end = e.examEndDate ? new Date(e.examEndDate) : null;
    const now = new Date();
    let status = 'Scheduled';
    if (start && end) {
      if (now > end) status = 'Completed';
      else if (now >= start && now <= end) status = 'Ongoing';
      else status = 'Upcoming';
    }
    return {
      name: e.examName || 'Exam',
      dates: start && end
        ? `${start.toLocaleDateString('en-IN', { day: 'numeric' })}–${end.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}`
        : '',
      duration: e.description || '',
      status,
      subjects: [],
      id: e._id,
    };
  });
}

export function transformMarksToResults(apiMarks) {
  const bySubject = {};
  for (const m of apiMarks || []) {
    const subjectName = m.subjectId?.name || 'Unknown';
    if (!bySubject[subjectName]) {
      bySubject[subjectName] = {
        subject: subjectName,
        marksObtained: m.marksObtained ?? null,
        totalMarks: 50,
        grade: '',
        examName: m.examId?.examName || '',
      };
    }
    bySubject[subjectName].marksObtained = m.marksObtained ?? null;
  }
  for (const r of Object.values(bySubject)) {
    if (r.marksObtained !== null && r.totalMarks > 0) {
      const pct = (r.marksObtained / r.totalMarks) * 100;
      if (pct >= 90) r.grade = 'A+';
      else if (pct >= 80) r.grade = 'A';
      else if (pct >= 70) r.grade = 'B+';
      else if (pct >= 60) r.grade = 'B';
      else if (pct >= 50) r.grade = 'C';
      else r.grade = 'F';
    }
  }
  return Object.values(bySubject);
}

export function transformAttendance(apiAttendance) {
  const records = (apiAttendance || []).map(a => ({
    date: a.date ? new Date(a.date).toISOString().split('T')[0] : '',
    status: a.status || 'absent',
  }));
  const total = records.length;
  const present = records.filter(r => r.status === 'present').length;
  const overall = total > 0 ? Math.round((present / total) * 100) : 0;
  return { overall, bySubject: [], records };
}

export function transformTimetable(apiTable) {
  const dayMap = { Mon: [], Tue: [], Wed: [], Thu: [], Fri: [], Sat: [] };
  const dayLookup = {
    monday: 'Mon', tuesday: 'Tue', wednesday: 'Wed',
    thursday: 'Thu', friday: 'Fri', saturday: 'Sat', sunday: 'Sun',
  };
  for (const dayEntry of apiTable || []) {
    const dayKey = dayLookup[dayEntry.dayOfWeek?.toLowerCase()] || dayEntry.dayOfWeek;
    if (!dayMap[dayKey]) dayMap[dayKey] = [];
    const periods = (dayEntry.periods || []).sort((a, b) => a.periodNumber - b.periodNumber);
    dayMap[dayKey] = periods.map(p => p.subject?.name || '—');
  }
  return dayMap;
}

export function transformNotifications(apiNotifs) {
  return (apiNotifs || []).map(n => {
    const created = n.createdAt ? new Date(n.createdAt) : new Date();
    const diffMs = Date.now() - created.getTime();
    const diffH = Math.floor(diffMs / 3600000);
    const diffD = Math.floor(diffMs / 86400000);
    let time = 'now';
    if (diffD > 0) time = `${diffD}d ago`;
    else if (diffH > 0) time = `${diffH}h ago`;
    else time = `${Math.floor(diffMs / 60000)}m ago`;

    let type = 'Announcement';
    if (n.targetType === 'broadcast') type = 'Announcement';
    else if (n.title?.toLowerCase().includes('reminder')) type = 'Reminder';
    else if (n.title?.toLowerCase().includes('event')) type = 'Event';

    return {
      type,
      title: n.title || '',
      body: n.message || '',
      time,
      read: n.status === 'inactive',
      id: n._id,
    };
  });
}
