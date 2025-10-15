import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const studyService = {
  // Keep existing API methods; the mock helper is a named export below.
  // Study Buddy Matching
  getPotentialBuddies: (filters = {}) => {
    return api.get('/study/potential-buddies', { params: filters });
  },

  sendBuddyRequest: (buddyId) => {
    return api.post('/study/buddy-requests', { buddyId });
  },

  acceptBuddyRequest: (requestId) => {
    return api.put(`/study/buddy-requests/${requestId}/accept`);
  },

  rejectBuddyRequest: (requestId) => {
    return api.put(`/study/buddy-requests/${requestId}/reject`);
  },

  getBuddyRequests: () => {
    return api.get('/study/buddy-requests');
  },

  getMyBuddies: () => {
    return api.get('/study/my-buddies');
  },

  removeBuddy: (buddyId) => {
    return api.delete(`/study/buddies/${buddyId}`);
  },

  // Study Groups
  createStudyGroup: (groupData) => {
    return api.post('/study/groups', groupData);
  },

  getStudyGroups: (filters = {}) => {
    return api.get('/study/groups', { params: filters });
  },

  getStudyGroup: (groupId) => {
    return api.get(`/study/groups/${groupId}`);
  },

  joinStudyGroup: (groupId) => {
    return api.post(`/study/groups/${groupId}/join`);
  },

  leaveStudyGroup: (groupId) => {
    return api.post(`/study/groups/${groupId}/leave`);
  },

  updateStudyGroup: (groupId, groupData) => {
    return api.put(`/study/groups/${groupId}`, groupData);
  },

  deleteStudyGroup: (groupId) => {
    return api.delete(`/study/groups/${groupId}`);
  },

  // Study Sessions
  createStudySession: (sessionData) => {
    return api.post('/study/sessions', sessionData);
  },

  getStudySessions: (filters = {}) => {
    return api.get('/study/sessions', { params: filters });
  },

  getStudySession: (sessionId) => {
    return api.get(`/study/sessions/${sessionId}`);
  },

  joinStudySession: (sessionId) => {
    return api.post(`/study/sessions/${sessionId}/join`);
  },

  leaveStudySession: (sessionId) => {
    return api.post(`/study/sessions/${sessionId}/leave`);
  },

  updateStudySession: (sessionId, sessionData) => {
    return api.put(`/study/sessions/${sessionId}`, sessionData);
  },

  deleteStudySession: (sessionId) => {
    return api.delete(`/study/sessions/${sessionId}`);
  },

  // Session Resources
  uploadSessionResource: (sessionId, formData) => {
    return api.post(`/study/sessions/${sessionId}/resources`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  getSessionResources: (sessionId) => {
    return api.get(`/study/sessions/${sessionId}/resources`);
  },

  deleteSessionResource: (sessionId, resourceId) => {
    return api.delete(`/study/sessions/${sessionId}/resources/${resourceId}`);
  },

  // Study Notes
  createStudyNote: (sessionId, noteData) => {
    return api.post(`/study/sessions/${sessionId}/notes`, noteData);
  },

  getStudyNotes: (sessionId) => {
    return api.get(`/study/sessions/${sessionId}/notes`);
  },

  updateStudyNote: (sessionId, noteId, noteData) => {
    return api.put(`/study/sessions/${sessionId}/notes/${noteId}`, noteData);
  },

  deleteStudyNote: (sessionId, noteId) => {
    return api.delete(`/study/sessions/${sessionId}/notes/${noteId}`);
  },

  // Study Statistics
  getStudyStats: (period = 'week') => {
    return api.get(`/study/stats?period=${period}`);
  },

  getStudyHistory: (filters = {}) => {
    return api.get('/study/history', { params: filters });
  },

  // Pomodoro Timer
  startPomodoroSession: (sessionId, duration = 25) => {
    return api.post(`/study/sessions/${sessionId}/pomodoro`, { duration });
  },

  stopPomodoroSession: (sessionId) => {
    return api.post(`/study/sessions/${sessionId}/pomodoro/stop`);
  },

  getPomodoroStats: () => {
    return api.get('/study/pomodoro/stats');
  }
};

// Named mock export for immediate frontend usage
export const getSuggestedBuddies = async () => {
  const subjects = [
    "Mathematics", "Physics", "Chemistry", "Biology", "English",
    "Computer Science", "Economics", "History", "Psychology", "Sociology",
    "Philosophy", "Art & Design", "Programming", "Statistics", "Political Science"
  ];
  const levels = ["Beginner", "Intermediate", "Advanced"];

  const buddies = Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    name: `Student ${i + 1}`,
    subject: subjects[i % subjects.length],
    level: levels[i % levels.length],
    avatar: `https://i.pravatar.cc/150?img=${(i % 70) + 1}`,
  }));

  return buddies;
};



