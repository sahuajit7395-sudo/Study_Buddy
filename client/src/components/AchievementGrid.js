import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { motion } from 'framer-motion';
import { 
  TrophyIcon,
  StarIcon,
  FireIcon,
  UserGroupIcon,
  BookOpenIcon,
  FlagIcon,
  RocketLaunchIcon,
  AcademicCapIcon,
  LockClosedIcon
} from '@heroicons/react/24/outline';

const AchievementGrid = ({ achievements, onAchievementClick }) => {
  const { isDark } = useTheme();

  // Map achievement icons to Heroicons
  const getAchievementIcon = (achievement) => {
    const iconMap = {
      '🎯': FlagIcon,
      '👥': UserGroupIcon,
      '📚': BookOpenIcon,
      '🔥': FireIcon,
      '💯': TrophyIcon,
      '👑': AcademicCapIcon,
      '📖': BookOpenIcon,
      '🏃': RocketLaunchIcon,
      '⭐': StarIcon
    };

    return (
      <div className={`text-4xl ${achievement.unlocked ? '' : 'grayscale'}`}>
        {achievement.icon}
      </div>
    );
  };

  // Get unlock requirements for tooltip
  const getUnlockRequirements = (achievementId) => {
    const requirements = {
      1: "Complete your first study session",
      2: "Join your first study group", 
      3: "Share your first resource",
      4: "Maintain a 7-day study streak",
      5: "Study for 100+ hours total",
      6: "Create your first study group",
      7: "Share 20+ resources",
      8: "Study for 5+ hours in a single day"
    };
    return requirements[achievementId] || "Complete the required action";
  };

  // Get progress towards unlocking
  const getProgressTowardsUnlock = (achievementId, progressData) => {
    if (!progressData) return null;
    
    const progress = {
      1: { current: progressData.totalStudyHours > 0 ? 1 : 0, required: 1, text: "Study session completed" },
      2: { current: progressData.groupsJoined, required: 1, text: "Groups joined" },
      3: { current: progressData.resourcesShared, required: 1, text: "Resources shared" },
      4: { current: progressData.currentStreak, required: 7, text: "Days in streak" },
      5: { current: Math.floor(progressData.totalStudyHours), required: 100, text: "Hours studied" },
      6: { current: progressData.groupsCreated || 0, required: 1, text: "Groups created" },
      7: { current: progressData.resourcesShared, required: 20, text: "Resources shared" },
      8: { current: progressData.maxDailyHours || 0, required: 5, text: "Max daily hours" }
    };
    
    return progress[achievementId] || null;
  };

  return (
    <div className={`p-6 rounded-2xl border ${
      isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
    }`}>
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className={`p-2 rounded-lg ${
          isDark ? 'bg-yellow-900/30' : 'bg-yellow-50'
        }`}>
          <TrophyIcon className={`h-6 w-6 ${
            isDark ? 'text-yellow-400' : 'text-yellow-600'
          }`} />
        </div>
        <div>
          <h3 className={`text-xl font-semibold ${
            isDark ? 'text-gray-100' : 'text-gray-900'
          }`}>
            Achievements
          </h3>
          <p className={`text-sm ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {achievements.filter(a => a.unlocked).length} of {achievements.length} unlocked
          </p>
        </div>
      </div>

      {/* Achievements Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {achievements.map((achievement, index) => {
          const progress = getProgressTowardsUnlock(achievement.id, achievement.progressData);
          const isUnlocked = achievement.unlocked;
          const progressPercentage = progress ? Math.min((progress.current / progress.required) * 100, 100) : 0;

          return (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05,
                y: -5
              }}
              whileTap={{ scale: 0.95 }}
              className={`relative rounded-2xl border transition-all duration-300 cursor-pointer group ${
                isUnlocked
                  ? isDark
                    ? 'border-yellow-500/50 bg-yellow-900/20 hover:border-yellow-400/70 hover:shadow-yellow-500/20'
                    : 'border-yellow-300 bg-yellow-50 hover:border-yellow-400 hover:shadow-yellow-200'
                  : isDark
                    ? 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
                    : 'border-gray-200 bg-gray-50 hover:border-gray-300'
              } ${isUnlocked ? 'hover:shadow-lg' : 'opacity-60'}`}
              onClick={() => onAchievementClick && onAchievementClick(achievement)}
            >
              <div className="p-4">
                {/* Icon */}
                <div className="flex items-center justify-center mb-3">
                  {getAchievementIcon(achievement)}
                </div>

                {/* Content */}
                <div className="text-center">
                  <h4 className={`text-sm font-semibold mb-1 ${
                    isUnlocked
                      ? isDark ? 'text-yellow-200' : 'text-yellow-800'
                      : isDark ? 'text-gray-500' : 'text-gray-400'
                  }`}>
                    {achievement.title}
                  </h4>
                  <p className={`text-xs mb-2 ${
                    isUnlocked
                      ? isDark ? 'text-yellow-300/80' : 'text-yellow-700'
                      : isDark ? 'text-gray-600' : 'text-gray-500'
                  }`}>
                    {achievement.description}
                  </p>

                  {/* Progress Bar for Locked Achievements */}
                  {!isUnlocked && progress && (
                    <div className="mb-2">
                      <div className={`w-full rounded-full h-2 ${
                        isDark ? 'bg-gray-700' : 'bg-gray-200'
                      }`}>
                        <motion.div
                          className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600"
                          initial={{ width: 0 }}
                          animate={{ width: `${progressPercentage}%` }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                        />
                      </div>
                      <p className={`text-xs mt-1 ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        {progress.current}/{progress.required} {progress.text}
                      </p>
                    </div>
                  )}

                  {/* Unlock Date */}
                  {isUnlocked && achievement.unlockedAt && (
                    <p className={`text-xs ${
                      isDark ? 'text-yellow-400/60' : 'text-yellow-600/80'
                    }`}>
                      Unlocked {new Date(achievement.unlockedAt).toLocaleDateString()}
                    </p>
                  )}
                </div>

                {/* Lock Overlay for Locked Achievements */}
                {!isUnlocked && (
                  <div className="absolute inset-0 flex items-center justify-center rounded-2xl">
                    <div className={`p-2 rounded-full ${
                      isDark ? 'bg-gray-700/80' : 'bg-gray-200/80'
                    }`}>
                      <LockClosedIcon className={`w-4 h-4 ${
                        isDark ? 'text-gray-500' : 'text-gray-400'
                      }`} />
                    </div>
                  </div>
                )}

                {/* Shine Effect for Unlocked Achievements */}
                {isUnlocked && (
                  <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  </div>
                )}

                {/* Hover Tooltip */}
                <div className={`absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10 ${
                  isDark 
                    ? 'bg-gray-800 text-gray-100 border border-gray-700' 
                    : 'bg-gray-900 text-white'
                }`}>
                  {isUnlocked ? 'Click to view details' : getUnlockRequirements(achievement.id)}
                  <div className={`absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 ${
                    isDark ? 'border-t-gray-800' : 'border-t-gray-900'
                  }`} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Achievement Stats */}
      <div className={`mt-6 pt-4 border-t ${
        isDark ? 'border-gray-700' : 'border-gray-200'
      }`}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className={`text-2xl font-bold ${
              isDark ? 'text-yellow-400' : 'text-yellow-600'
            }`}>
              {achievements.filter(a => a.unlocked).length}
            </div>
            <div className={`text-xs ${
              isDark ? 'text-gray-400' : 'text-gray-500'
            }`}>
              Unlocked
            </div>
          </div>
          <div className="text-center">
            <div className={`text-2xl font-bold ${
              isDark ? 'text-gray-400' : 'text-gray-500'
            }`}>
              {achievements.filter(a => !a.unlocked).length}
            </div>
            <div className={`text-xs ${
              isDark ? 'text-gray-400' : 'text-gray-500'
            }`}>
              Locked
            </div>
          </div>
          <div className="text-center">
            <div className={`text-2xl font-bold ${
              isDark ? 'text-blue-400' : 'text-blue-600'
            }`}>
              {Math.round((achievements.filter(a => a.unlocked).length / achievements.length) * 100)}%
            </div>
            <div className={`text-xs ${
              isDark ? 'text-gray-400' : 'text-gray-500'
            }`}>
              Complete
            </div>
          </div>
          <div className="text-center">
            <div className={`text-2xl font-bold ${
              isDark ? 'text-green-400' : 'text-green-600'
            }`}>
              {achievements.filter(a => a.unlocked && new Date(a.unlockedAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length}
            </div>
            <div className={`text-xs ${
              isDark ? 'text-gray-400' : 'text-gray-500'
            }`}>
              This Week
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementGrid;
