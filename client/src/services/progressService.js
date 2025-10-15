// Mock Progress Service
// In a real app, this would make API calls to your backend

const STORAGE_KEY = 'study-buddy-progress';
const ACHIEVEMENTS_KEY = 'study-buddy-achievements';
const GOALS_KEY = 'study-buddy-goals';

// Mock initial data
const initialProgress = {
  totalStudyHours: 127.5,
  groupsJoined: 3,
  groupsCreated: 0,
  resourcesShared: 8,
  currentStreak: 12,
  weeklyGoal: 20,
  weeklyProgress: 15.5,
  maxDailyHours: 4.5,
  subjectsStudied: 4,
  nightStudySessions: 0,
  earlyMorningSessions: 0,
  weekendStudyDays: 0,
  achievements: [
    {
      id: 1,
      title: "First Steps",
      description: "Complete your first study session",
      icon: "🎯",
      unlocked: true,
      unlockedAt: "2024-01-15T10:00:00Z",
      category: "beginner",
      points: 10
    },
    {
      id: 2,
      title: "Social Learner",
      description: "Join your first study group",
      icon: "👥",
      unlocked: true,
      unlockedAt: "2024-01-20T14:30:00Z",
      category: "social",
      points: 15
    },
    {
      id: 3,
      title: "Knowledge Sharer",
      description: "Share your first resource",
      icon: "📚",
      unlocked: true,
      unlockedAt: "2024-01-25T09:15:00Z",
      category: "contribution",
      points: 20
    },
    {
      id: 4,
      title: "Streak Master",
      description: "Maintain a 7-day study streak",
      icon: "🔥",
      unlocked: true,
      unlockedAt: "2024-02-01T16:45:00Z",
      category: "consistency",
      points: 50
    },
    {
      id: 5,
      title: "Century Club",
      description: "Study for 100+ hours total",
      icon: "💯",
      unlocked: true,
      unlockedAt: "2024-02-10T11:20:00Z",
      category: "milestone",
      points: 100
    },
    {
      id: 6,
      title: "Group Leader",
      description: "Create your first study group",
      icon: "👑",
      unlocked: false,
      unlockedAt: null,
      category: "leadership",
      points: 75
    },
    {
      id: 7,
      title: "Resource King",
      description: "Share 20+ resources",
      icon: "📖",
      unlocked: false,
      unlockedAt: null,
      category: "contribution",
      points: 80
    },
    {
      id: 8,
      title: "Marathon Runner",
      description: "Study for 5+ hours in a single day",
      icon: "🏃",
      unlocked: false,
      unlockedAt: null,
      category: "endurance",
      points: 60
    },
    {
      id: 9,
      title: "Night Owl",
      description: "Study after 10 PM",
      icon: "🦉",
      unlocked: false,
      unlockedAt: null,
      category: "special",
      points: 25
    },
    {
      id: 10,
      title: "Early Bird",
      description: "Study before 6 AM",
      icon: "🐦",
      unlocked: false,
      unlockedAt: null,
      category: "special",
      points: 25
    },
    {
      id: 11,
      title: "Weekend Warrior",
      description: "Study on both weekend days",
      icon: "⚔️",
      unlocked: false,
      unlockedAt: null,
      category: "consistency",
      points: 30
    },
    {
      id: 12,
      title: "Subject Master",
      description: "Study 5+ different subjects",
      icon: "🎓",
      unlocked: false,
      unlockedAt: null,
      category: "diversity",
      points: 40
    }
  ],
  studyHoursData: [
    { date: '2024-01-15', hours: 2.5, subject: 'Mathematics' },
    { date: '2024-01-16', hours: 3.0, subject: 'Physics' },
    { date: '2024-01-17', hours: 1.5, subject: 'Chemistry' },
    { date: '2024-01-18', hours: 4.0, subject: 'Mathematics' },
    { date: '2024-01-19', hours: 2.0, subject: 'Computer Science' },
    { date: '2024-01-20', hours: 3.5, subject: 'Physics' },
    { date: '2024-01-21', hours: 2.0, subject: 'Mathematics' },
    { date: '2024-01-22', hours: 1.5, subject: 'Chemistry' },
    { date: '2024-01-23', hours: 3.0, subject: 'Computer Science' },
    { date: '2024-01-24', hours: 2.5, subject: 'Mathematics' },
    { date: '2024-01-25', hours: 4.5, subject: 'Physics' },
    { date: '2024-01-26', hours: 2.0, subject: 'Chemistry' },
    { date: '2024-01-27', hours: 3.5, subject: 'Mathematics' },
    { date: '2024-01-28', hours: 2.5, subject: 'Computer Science' },
    { date: '2024-01-29', hours: 1.5, subject: 'Physics' },
    { date: '2024-01-30', hours: 3.0, subject: 'Mathematics' },
    { date: '2024-01-31', hours: 2.0, subject: 'Chemistry' },
    { date: '2024-02-01', hours: 4.0, subject: 'Computer Science' },
    { date: '2024-02-02', hours: 3.5, subject: 'Mathematics' },
    { date: '2024-02-03', hours: 2.5, subject: 'Physics' },
    { date: '2024-02-04', hours: 1.5, subject: 'Chemistry' },
    { date: '2024-02-05', hours: 3.0, subject: 'Mathematics' },
    { date: '2024-02-06', hours: 2.0, subject: 'Computer Science' },
    { date: '2024-02-07', hours: 4.5, subject: 'Physics' },
    { date: '2024-02-08', hours: 3.0, subject: 'Mathematics' },
    { date: '2024-02-09', hours: 2.5, subject: 'Chemistry' },
    { date: '2024-02-10', hours: 1.5, subject: 'Computer Science' },
    { date: '2024-02-11', hours: 3.5, subject: 'Mathematics' },
    { date: '2024-02-12', hours: 2.0, subject: 'Physics' },
    { date: '2024-02-13', hours: 4.0, subject: 'Mathematics' }
  ],
  subjectTimeData: [
    { subject: 'Mathematics', hours: 45.5, color: '#3B82F6' },
    { subject: 'Physics', hours: 32.0, color: '#EF4444' },
    { subject: 'Computer Science', hours: 28.5, color: '#10B981' },
    { subject: 'Chemistry', hours: 21.5, color: '#F59E0B' }
  ],
  recentActivity: [
    {
      id: 1,
      type: 'study',
      title: 'Completed Calculus Practice',
      description: 'Studied for 2.5 hours on Mathematics',
      timestamp: '2024-02-13T16:30:00Z',
      icon: '📚'
    },
    {
      id: 2,
      type: 'group',
      title: 'Joined Physics Study Group',
      description: 'Joined "Physics Problem Solvers" group',
      timestamp: '2024-02-12T14:20:00Z',
      icon: '👥'
    },
    {
      id: 3,
      type: 'resource',
      title: 'Shared Resource',
      description: 'Shared "Data Structures Cheat Sheet"',
      timestamp: '2024-02-11T11:45:00Z',
      icon: '📖'
    },
    {
      id: 4,
      type: 'achievement',
      title: 'Unlocked Achievement',
      description: 'Earned "Century Club" badge',
      timestamp: '2024-02-10T11:20:00Z',
      icon: '🏆'
    },
    {
      id: 5,
      type: 'study',
      title: 'Physics Problem Solving',
      description: 'Studied for 4.0 hours on Physics',
      timestamp: '2024-02-09T19:15:00Z',
      icon: '📚'
    },
    {
      id: 6,
      type: 'group',
      title: 'Group Chat Activity',
      description: 'Participated in Mathematics group discussion',
      timestamp: '2024-02-08T15:30:00Z',
      icon: '💬'
    },
    {
      id: 7,
      type: 'resource',
      title: 'Saved Resource',
      description: 'Saved "Organic Chemistry Guide"',
      timestamp: '2024-02-07T09:20:00Z',
      icon: '🔖'
    },
    {
      id: 8,
      type: 'study',
      title: 'Computer Science Coding',
      description: 'Studied for 3.0 hours on Computer Science',
      timestamp: '2024-02-06T13:45:00Z',
      icon: '📚'
    }
  ]
};

// Initialize localStorage with mock data if empty
const initializeStorage = () => {
  if (!localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProgress));
  }
  if (!localStorage.getItem(ACHIEVEMENTS_KEY)) {
    localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(initialProgress.achievements));
  }
  if (!localStorage.getItem(GOALS_KEY)) {
    localStorage.setItem(GOALS_KEY, JSON.stringify({
      weeklyGoal: initialProgress.weeklyGoal,
      weeklyProgress: initialProgress.weeklyProgress
    }));
  }
};

// Helper functions
const getProgress = () => {
  initializeStorage();
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
};

const saveProgress = (progress) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
};

const getAchievements = () => {
  initializeStorage();
  return JSON.parse(localStorage.getItem(ACHIEVEMENTS_KEY) || '[]');
};

const saveAchievements = (achievements) => {
  localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(achievements));
};

const getGoals = () => {
  initializeStorage();
  return JSON.parse(localStorage.getItem(GOALS_KEY) || '{}');
};

const saveGoals = (goals) => {
  localStorage.setItem(GOALS_KEY, JSON.stringify(goals));
};

// Service functions
export const progressService = {
  // Get all progress data
  async getProgressData() {
    await new Promise(resolve => setTimeout(resolve, 300)); // Simulate API delay
    return getProgress();
  },

  // Get study hours data for charts
  async getStudyHoursData() {
    await new Promise(resolve => setTimeout(resolve, 200));
    const progress = getProgress();
    return progress.studyHoursData || [];
  },

  // Get subject time data for pie chart
  async getSubjectTimeData() {
    await new Promise(resolve => setTimeout(resolve, 200));
    const progress = getProgress();
    return progress.subjectTimeData || [];
  },

  // Get achievements
  async getAchievements() {
    await new Promise(resolve => setTimeout(resolve, 200));
    return getAchievements();
  },

  // Get achievements with progress data
  async getAchievementsWithProgress() {
    await new Promise(resolve => setTimeout(resolve, 200));
    const achievements = getAchievements();
    const progress = getProgress();
    
    // Add progress data to each achievement
    return achievements.map(achievement => ({
      ...achievement,
      progressData: progress
    }));
  },

  // Get recent activity
  async getRecentActivity() {
    await new Promise(resolve => setTimeout(resolve, 200));
    const progress = getProgress();
    return progress.recentActivity || [];
  },

  // Get weekly goals
  async getWeeklyGoals() {
    await new Promise(resolve => setTimeout(resolve, 200));
    return getGoals();
  },

  // Update weekly goal
  async updateWeeklyGoal(newGoal) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const goals = getGoals();
    goals.weeklyGoal = newGoal;
    saveGoals(goals);
    
    // Update main progress data
    const progress = getProgress();
    progress.weeklyGoal = newGoal;
    saveProgress(progress);
    
    return { success: true, weeklyGoal: newGoal };
  },

  // Add study session
  async addStudySession(sessionData) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const progress = getProgress();
    
    // Update total hours
    progress.totalStudyHours += sessionData.hours;
    
    // Update weekly progress
    progress.weeklyProgress += sessionData.hours;
    
    // Add to study hours data
    const newEntry = {
      date: new Date().toISOString().split('T')[0],
      hours: sessionData.hours,
      subject: sessionData.subject
    };
    progress.studyHoursData.push(newEntry);
    
    // Update subject time data
    const subjectIndex = progress.subjectTimeData.findIndex(s => s.subject === sessionData.subject);
    if (subjectIndex !== -1) {
      progress.subjectTimeData[subjectIndex].hours += sessionData.hours;
    } else {
      progress.subjectTimeData.push({
        subject: sessionData.subject,
        hours: sessionData.hours,
        color: `#${Math.floor(Math.random()*16777215).toString(16)}`
      });
    }
    
    // Add to recent activity
    progress.recentActivity.unshift({
      id: Date.now(),
      type: 'study',
      title: `Studied ${sessionData.subject}`,
      description: `Studied for ${sessionData.hours} hours on ${sessionData.subject}`,
      timestamp: new Date().toISOString(),
      icon: '📚'
    });
    
    // Keep only last 20 activities
    progress.recentActivity = progress.recentActivity.slice(0, 20);
    
    saveProgress(progress);
    return { success: true };
  },

  // Check and unlock achievements
  async checkAchievements() {
    await new Promise(resolve => setTimeout(resolve, 200));
    const progress = getProgress();
    const achievements = getAchievements();
    const unlockedAchievements = [];
    
    // Check various achievement conditions
    achievements.forEach(achievement => {
      if (!achievement.unlocked) {
        let shouldUnlock = false;
        
        switch (achievement.id) {
          case 6: // Group Leader
            shouldUnlock = progress.groupsCreated >= 1;
            break;
          case 7: // Resource King
            shouldUnlock = progress.resourcesShared >= 20;
            break;
          case 8: // Marathon Runner
            shouldUnlock = progress.maxDailyHours >= 5;
            break;
          case 9: // Night Owl
            shouldUnlock = progress.nightStudySessions >= 1;
            break;
          case 10: // Early Bird
            shouldUnlock = progress.earlyMorningSessions >= 1;
            break;
          case 11: // Weekend Warrior
            shouldUnlock = progress.weekendStudyDays >= 2;
            break;
          case 12: // Subject Master
            shouldUnlock = progress.subjectsStudied >= 5;
            break;
        }
        
        if (shouldUnlock) {
          achievement.unlocked = true;
          achievement.unlockedAt = new Date().toISOString();
          unlockedAchievements.push(achievement);
        }
      }
    });
    
    if (unlockedAchievements.length > 0) {
      saveAchievements(achievements);
      
      // Add to recent activity
      unlockedAchievements.forEach(achievement => {
        progress.recentActivity.unshift({
          id: Date.now() + Math.random(),
          type: 'achievement',
          title: 'Unlocked Achievement',
          description: `Earned "${achievement.title}" badge`,
          timestamp: new Date().toISOString(),
          icon: '🏆'
        });
      });
      
      saveProgress(progress);
    }
    
    return { unlockedAchievements, allAchievements: achievements };
  },

  // Get progress statistics
  async getProgressStats() {
    await new Promise(resolve => setTimeout(resolve, 200));
    const progress = getProgress();
    
    const stats = {
      totalStudyHours: progress.totalStudyHours,
      groupsJoined: progress.groupsJoined,
      resourcesShared: progress.resourcesShared,
      currentStreak: progress.currentStreak,
      weeklyGoal: progress.weeklyGoal,
      weeklyProgress: progress.weeklyProgress,
      weeklyProgressPercentage: Math.min((progress.weeklyProgress / progress.weeklyGoal) * 100, 100),
      averageDailyHours: progress.studyHoursData.length > 0 
        ? progress.studyHoursData.reduce((sum, entry) => sum + entry.hours, 0) / progress.studyHoursData.length 
        : 0,
      totalStudyDays: new Set(progress.studyHoursData.map(entry => entry.date)).size,
      mostStudiedSubject: progress.subjectTimeData.length > 0 
        ? progress.subjectTimeData.reduce((max, subject) => subject.hours > max.hours ? subject : max)
        : null
    };
    
    return stats;
  }
};
