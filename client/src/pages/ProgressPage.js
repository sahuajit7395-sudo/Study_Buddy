import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { progressService } from '../services/progressService';
import ProgressCard from '../components/ProgressCard';
import AchievementBadge from '../components/AchievementBadge';
import AchievementGrid from '../components/AchievementGrid';
import ActivityTimeline from '../components/ActivityTimeline';
import StudyHoursChart from '../components/StudyHoursChart';
import SubjectTimeChart from '../components/SubjectTimeChart';
import WeeklyGoalTracker from '../components/WeeklyGoalTracker';
import LoadingSpinner from '../components/LoadingSpinner';
import { 
  ChartBarIcon, 
  TrophyIcon, 
  ClockIcon,
  UsersIcon,
  BookOpenIcon,
  FireIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const ProgressPage = () => {
  const { isDark } = useTheme();
  const [progressData, setProgressData] = useState(null);
  const [studyHoursData, setStudyHoursData] = useState([]);
  const [subjectTimeData, setSubjectTimeData] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [weeklyGoals, setWeeklyGoals] = useState({});
  const [loading, setLoading] = useState(true);
  const [chartType, setChartType] = useState('line');

  useEffect(() => {
    loadProgressData();
  }, []);

  const loadProgressData = async () => {
    try {
      setLoading(true);
      const [
        progress,
        studyHours,
        subjectTime,
        achievementsData,
        activity,
        goals
      ] = await Promise.all([
        progressService.getProgressData(),
        progressService.getStudyHoursData(),
        progressService.getSubjectTimeData(),
        progressService.getAchievementsWithProgress(),
        progressService.getRecentActivity(),
        progressService.getWeeklyGoals()
      ]);

      setProgressData(progress);
      setStudyHoursData(studyHours);
      setSubjectTimeData(subjectTime);
      setAchievements(achievementsData);
      setRecentActivity(activity);
      setWeeklyGoals(goals);
    } catch (error) {
      console.error('Error loading progress data:', error);
      toast.error('Failed to load progress data');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateWeeklyGoal = async (newGoal) => {
    try {
      await progressService.updateWeeklyGoal(newGoal);
      setWeeklyGoals(prev => ({ ...prev, weeklyGoal: newGoal }));
      toast.success('Weekly goal updated!');
    } catch (error) {
      console.error('Error updating weekly goal:', error);
      toast.error('Failed to update weekly goal');
    }
  };

  const handleAddStudySession = async (sessionData) => {
    try {
      await progressService.addStudySession(sessionData);
      await loadProgressData(); // Reload all data
      toast.success('Study session added!');
    } catch (error) {
      console.error('Error adding study session:', error);
      toast.error('Failed to add study session');
    }
  };

  const handleAchievementClick = (achievement) => {
    if (achievement.unlocked) {
      toast.success(`Achievement unlocked: ${achievement.title}!`, {
        duration: 3000,
        icon: '🏆',
      });
    } else {
      const requirements = {
        6: "Create your first study group",
        7: "Share 20+ resources", 
        8: "Study for 5+ hours in a single day",
        9: "Study after 10 PM",
        10: "Study before 6 AM",
        11: "Study on both weekend days",
        12: "Study 5+ different subjects"
      };
      toast.info(`Keep going! ${requirements[achievement.id] || 'Complete the required action'}`, {
        duration: 4000,
        icon: '🔒',
      });
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex justify-center items-center h-64">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  if (!progressData) {
    return (
      <div className="p-6">
        <div className={`text-center py-12 ${
          isDark ? 'text-gray-400' : 'text-gray-500'
        }`}>
          <ChartBarIcon className="h-16 w-16 mx-auto mb-4 opacity-50" />
          <h2 className="text-2xl font-bold mb-4">No Progress Data</h2>
          <p>Start studying to see your progress here!</p>
        </div>
      </div>
    );
  }

  const unlockedAchievements = achievements.filter(a => a.unlocked);
  const lockedAchievements = achievements.filter(a => !a.unlocked);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className={`text-2xl md:text-3xl font-extrabold tracking-tight ${
            isDark ? 'text-gray-100' : 'text-gray-900'
          }`}>
            Your Progress
          </h1>
          <p className={`mt-2 ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Track your study journey and celebrate your achievements
          </p>
        </div>
      </div>

      {/* Progress Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ProgressCard
          title="Total Study Hours"
          value={`${progressData.totalStudyHours.toFixed(1)}h`}
          subtitle="All time"
          icon={<ClockIcon className="h-6 w-6" />}
          color="blue"
          trend="up"
        />
        <ProgressCard
          title="Groups Joined"
          value={progressData.groupsJoined}
          subtitle="Study groups"
          icon={<UsersIcon className="h-6 w-6" />}
          color="green"
        />
        <ProgressCard
          title="Resources Shared"
          value={progressData.resourcesShared}
          subtitle="Community contributions"
          icon={<BookOpenIcon className="h-6 w-6" />}
          color="purple"
        />
        <ProgressCard
          title="Current Streak"
          value={`${progressData.currentStreak} days`}
          subtitle="Study streak"
          icon={<FireIcon className="h-6 w-6" />}
          color="orange"
          trend="up"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Study Hours Chart */}
        <StudyHoursChart 
          data={studyHoursData} 
          type={chartType}
          isLoading={loading}
        />
        
        {/* Subject Time Chart */}
        <SubjectTimeChart 
          data={subjectTimeData}
          isLoading={loading}
        />
      </div>

      {/* Weekly Goal and Achievements Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Goal Tracker */}
        <WeeklyGoalTracker
          weeklyGoal={weeklyGoals.weeklyGoal}
          weeklyProgress={weeklyGoals.weeklyProgress}
          onUpdateGoal={handleUpdateWeeklyGoal}
          isLoading={loading}
        />

        {/* Quick Achievements Preview */}
        <div className={`p-6 rounded-2xl border ${
          isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
        }`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-2 rounded-lg ${
              isDark ? 'bg-yellow-900/30' : 'bg-yellow-50'
            }`}>
              <TrophyIcon className={`h-5 w-5 ${
                isDark ? 'text-yellow-400' : 'text-yellow-600'
              }`} />
            </div>
            <div>
              <h3 className={`text-lg font-semibold ${
                isDark ? 'text-gray-100' : 'text-gray-900'
              }`}>
                Recent Achievements
              </h3>
              <p className={`text-sm ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {unlockedAchievements.length} of {achievements.length} unlocked
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {achievements.slice(0, 4).map((achievement) => (
              <AchievementBadge
                key={achievement.id}
                achievement={achievement}
                onClick={() => handleAchievementClick(achievement)}
              />
            ))}
          </div>

          {achievements.length > 4 && (
            <div className={`mt-4 text-center ${
              isDark ? 'text-gray-400' : 'text-gray-500'
            }`}>
              <p className="text-sm">
                +{achievements.length - 4} more achievements
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Full Achievements Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className={`text-xl font-semibold ${
            isDark ? 'text-gray-100' : 'text-gray-900'
          }`}>
            All Achievements
          </h2>
          <Link
            to="/achievements"
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              isDark
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            <TrophyIcon className="h-4 w-4" />
            View All Achievements
          </Link>
        </div>
        <AchievementGrid 
          achievements={achievements}
          onAchievementClick={handleAchievementClick}
        />
      </div>

      {/* Recent Activity */}
      <div className={`p-6 rounded-2xl border ${
        isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
      }`}>
        <div className="flex items-center gap-3 mb-4">
          <div className={`p-2 rounded-lg ${
            isDark ? 'bg-indigo-900/30' : 'bg-indigo-50'
          }`}>
            <ChartBarIcon className={`h-5 w-5 ${
              isDark ? 'text-indigo-400' : 'text-indigo-600'
            }`} />
          </div>
          <div>
            <h3 className={`text-lg font-semibold ${
              isDark ? 'text-gray-100' : 'text-gray-900'
            }`}>
              Recent Activity
            </h3>
            <p className={`text-sm ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Your latest study activities
            </p>
          </div>
        </div>

        <ActivityTimeline 
          activities={recentActivity.slice(0, 8)}
          isLoading={loading}
        />
      </div>

      {/* Chart Type Toggle */}
      <div className="flex justify-center">
        <div className={`flex rounded-lg p-1 ${
          isDark ? 'bg-gray-700' : 'bg-gray-100'
        }`}>
          <button
            onClick={() => setChartType('line')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              chartType === 'line'
                ? isDark
                  ? 'bg-gray-600 text-white'
                  : 'bg-white text-gray-900 shadow-sm'
                : isDark
                  ? 'text-gray-400 hover:text-gray-200'
                  : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Line Chart
          </button>
          <button
            onClick={() => setChartType('bar')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
              chartType === 'bar'
                ? isDark
                  ? 'bg-gray-600 text-white'
                  : 'bg-white text-gray-900 shadow-sm'
                : isDark
                  ? 'text-gray-400 hover:text-gray-200'
                  : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Bar Chart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProgressPage;





