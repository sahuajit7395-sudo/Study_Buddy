import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { progressService } from '../services/progressService';
import LoadingSpinner from '../components/LoadingSpinner';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  TrophyIcon,
  StarIcon,
  FireIcon,
  UserGroupIcon,
  BookOpenIcon,
  FlagIcon,
  RocketLaunchIcon,
  AcademicCapIcon,
  LockClosedIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
  CheckCircleIcon,
  ArrowLeftIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const AchievementsPage = () => {
  const { isDark } = useTheme();
  const [achievements, setAchievements] = useState([]);
  const [filteredAchievements, setFilteredAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAchievement, setSelectedAchievement] = useState(null);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [searchTerm, setSearchTerm] = useState('');

  // Safe default values
  const safeAchievements = achievements || [];
  const safeFilteredAchievements = filteredAchievements || [];

  const categories = [
    { id: 'all', name: 'All', icon: TrophyIcon },
    { id: 'unlocked', name: 'Unlocked', icon: CheckCircleIcon },
    { id: 'locked', name: 'Locked', icon: LockClosedIcon },
    { id: 'beginner', name: 'Beginner', icon: FlagIcon },
    { id: 'social', name: 'Social', icon: UserGroupIcon },
    { id: 'contribution', name: 'Contribution', icon: BookOpenIcon },
    { id: 'consistency', name: 'Consistency', icon: FireIcon },
    { id: 'milestone', name: 'Milestone', icon: StarIcon },
    { id: 'leadership', name: 'Leadership', icon: AcademicCapIcon },
    { id: 'special', name: 'Special', icon: RocketLaunchIcon }
  ];

  const sortOptions = [
    { id: 'default', name: 'Default Order' },
    { id: 'points', name: 'Points (High to Low)' },
    { id: 'points-low', name: 'Points (Low to High)' },
    { id: 'unlocked', name: 'Unlocked First' },
    { id: 'locked', name: 'Locked First' },
    { id: 'alphabetical', name: 'Alphabetical' }
  ];

  useEffect(() => {
    loadAchievements();
  }, []);

  useEffect(() => {
    filterAndSortAchievements();
  }, [achievements, filter, sortBy, searchTerm]); // eslint-disable-line react-hooks/exhaustive-deps

  const loadAchievements = async () => {
    try {
      setLoading(true);
      const data = await progressService.getAchievementsWithProgress();
      // Ensure data is always an array
      setAchievements(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error loading achievements:', error);
      toast.error('Failed to load achievements');
      // Set empty array on error
      setAchievements([]);
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortAchievements = () => {
    if (!Array.isArray(safeAchievements)) {
      setFilteredAchievements([]);
      return;
    }

    let filtered = [...safeAchievements];

    // Apply search filter with safe property access
    if (searchTerm) {
      filtered = filtered.filter(achievement => {
        const title = achievement?.title || '';
        const description = achievement?.description || '';
        return title.toLowerCase().includes(searchTerm.toLowerCase()) ||
               description.toLowerCase().includes(searchTerm.toLowerCase());
      });
    }

    // Apply category filter with safe property access
    if (filter !== 'all') {
      if (filter === 'unlocked') {
        filtered = filtered.filter(achievement => achievement?.unlocked === true);
      } else if (filter === 'locked') {
        filtered = filtered.filter(achievement => achievement?.unlocked !== true);
      } else {
        filtered = filtered.filter(achievement => achievement?.category === filter);
      }
    }

    // Apply sorting with safe property access
    switch (sortBy) {
      case 'points':
        filtered.sort((a, b) => (b?.points || 0) - (a?.points || 0));
        break;
      case 'points-low':
        filtered.sort((a, b) => (a?.points || 0) - (b?.points || 0));
        break;
      case 'unlocked':
        filtered.sort((a, b) => {
          const aUnlocked = a?.unlocked === true;
          const bUnlocked = b?.unlocked === true;
          if (aUnlocked && !bUnlocked) return -1;
          if (!aUnlocked && bUnlocked) return 1;
          return 0;
        });
        break;
      case 'locked':
        filtered.sort((a, b) => {
          const aUnlocked = a?.unlocked === true;
          const bUnlocked = b?.unlocked === true;
          if (!aUnlocked && bUnlocked) return -1;
          if (aUnlocked && !bUnlocked) return 1;
          return 0;
        });
        break;
      case 'alphabetical':
        filtered.sort((a, b) => {
          const aTitle = a?.title || '';
          const bTitle = b?.title || '';
          return aTitle.localeCompare(bTitle);
        });
        break;
      default:
        // Keep original order
        break;
    }

    setFilteredAchievements(filtered);
  };

  const handleAchievementClick = (achievement) => {
    if (achievement) {
      setSelectedAchievement(achievement);
    }
  };

  const closeModal = () => {
    setSelectedAchievement(null);
  };

  const getUnlockRequirements = (achievementId) => {
    const requirements = {
      1: "Complete your first study session",
      2: "Join your first study group", 
      3: "Share your first resource",
      4: "Maintain a 7-day study streak",
      5: "Study for 100+ hours total",
      6: "Create your first study group",
      7: "Share 20+ resources",
      8: "Study for 5+ hours in a single day",
      9: "Study after 10 PM",
      10: "Study before 6 AM",
      11: "Study on both weekend days",
      12: "Study 5+ different subjects"
    };
    return requirements[achievementId] || "Complete the required action";
  };

  const getProgressTowardsUnlock = (achievementId, progressData) => {
    if (!progressData) return null;
    
    const progress = {
      1: { current: (progressData?.totalStudyHours || 0) > 0 ? 1 : 0, required: 1, text: "Study session completed" },
      2: { current: progressData?.groupsJoined || 0, required: 1, text: "Groups joined" },
      3: { current: progressData?.resourcesShared || 0, required: 1, text: "Resources shared" },
      4: { current: progressData?.currentStreak || 0, required: 7, text: "Days in streak" },
      5: { current: Math.floor(progressData?.totalStudyHours || 0), required: 100, text: "Hours studied" },
      6: { current: progressData?.groupsCreated || 0, required: 1, text: "Groups created" },
      7: { current: progressData?.resourcesShared || 0, required: 20, text: "Resources shared" },
      8: { current: progressData?.maxDailyHours || 0, required: 5, text: "Max daily hours" },
      9: { current: progressData?.nightStudySessions || 0, required: 1, text: "Night sessions" },
      10: { current: progressData?.earlyMorningSessions || 0, required: 1, text: "Early sessions" },
      11: { current: progressData?.weekendStudyDays || 0, required: 2, text: "Weekend days" },
      12: { current: progressData?.subjectsStudied || 0, required: 5, text: "Subjects studied" }
    };
    
    return progress[achievementId] || null;
  };

  const getCategoryColor = (category) => {
    const colors = {
      beginner: isDark ? 'text-blue-400' : 'text-blue-600',
      social: isDark ? 'text-green-400' : 'text-green-600',
      contribution: isDark ? 'text-purple-400' : 'text-purple-600',
      consistency: isDark ? 'text-orange-400' : 'text-orange-600',
      milestone: isDark ? 'text-yellow-400' : 'text-yellow-600',
      leadership: isDark ? 'text-indigo-400' : 'text-indigo-600',
      special: isDark ? 'text-pink-400' : 'text-pink-600',
      diversity: isDark ? 'text-cyan-400' : 'text-cyan-600',
      endurance: isDark ? 'text-red-400' : 'text-red-600'
    };
    return colors[category] || (isDark ? 'text-gray-400' : 'text-gray-600');
  };

  const getCategoryBgColor = (category) => {
    const colors = {
      beginner: isDark ? 'bg-blue-900/30' : 'bg-blue-50',
      social: isDark ? 'bg-green-900/30' : 'bg-green-50',
      contribution: isDark ? 'bg-purple-900/30' : 'bg-purple-50',
      consistency: isDark ? 'bg-orange-900/30' : 'bg-orange-50',
      milestone: isDark ? 'bg-yellow-900/30' : 'bg-yellow-50',
      leadership: isDark ? 'bg-indigo-900/30' : 'bg-indigo-50',
      special: isDark ? 'bg-pink-900/30' : 'bg-pink-50',
      diversity: isDark ? 'bg-cyan-900/30' : 'bg-cyan-50',
      endurance: isDark ? 'bg-red-900/30' : 'bg-red-50'
    };
    return colors[category] || (isDark ? 'bg-gray-800' : 'bg-gray-100');
  };

  // Calculate statistics safely
  const unlockedCount = safeAchievements.filter(a => a?.unlocked === true).length;
  const totalPoints = safeAchievements
    .filter(a => a?.unlocked === true)
    .reduce((sum, a) => sum + (a?.points || 0), 0);
  const completionRate = safeAchievements.length > 0 
    ? Math.round((unlockedCount / safeAchievements.length) * 100) 
    : 0;

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex justify-center items-center h-64">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Link
                to="/progress"
                className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-colors ${
                  isDark
                    ? 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <ArrowLeftIcon className="h-4 w-4" />
                Back to Progress
              </Link>
            </div>
            <h1 className={`text-3xl md:text-4xl font-extrabold tracking-tight ${
              isDark ? 'text-gray-100' : 'text-gray-900'
            }`}>
              Achievements
            </h1>
            <p className={`mt-2 ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Unlock achievements and track your learning progress
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-6 rounded-2xl border ${
              isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
            }`}
          >
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${
                isDark ? 'bg-yellow-900/30' : 'bg-yellow-50'
              }`}>
                <TrophyIcon className={`h-6 w-6 ${
                  isDark ? 'text-yellow-400' : 'text-yellow-600'
                }`} />
              </div>
              <div className="ml-4">
                <p className={`text-sm font-medium ${
                  isDark ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  Achievements Unlocked
                </p>
                <p className={`text-2xl font-bold ${
                  isDark ? 'text-gray-100' : 'text-gray-900'
                }`}>
                  {unlockedCount} / {safeAchievements.length}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={`p-6 rounded-2xl border ${
              isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
            }`}
          >
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${
                isDark ? 'bg-blue-900/30' : 'bg-blue-50'
              }`}>
                <StarIcon className={`h-6 w-6 ${
                  isDark ? 'text-blue-400' : 'text-blue-600'
                }`} />
              </div>
              <div className="ml-4">
                <p className={`text-sm font-medium ${
                  isDark ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  Total Points
                </p>
                <p className={`text-2xl font-bold ${
                  isDark ? 'text-gray-100' : 'text-gray-900'
                }`}>
                  {totalPoints}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`p-6 rounded-2xl border ${
              isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
            }`}
          >
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${
                isDark ? 'bg-green-900/30' : 'bg-green-50'
              }`}>
                <CheckCircleIcon className={`h-6 w-6 ${
                  isDark ? 'text-green-400' : 'text-green-600'
                }`} />
              </div>
              <div className="ml-4">
                <p className={`text-sm font-medium ${
                  isDark ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  Completion Rate
                </p>
                <p className={`text-2xl font-bold ${
                  isDark ? 'text-gray-100' : 'text-gray-900'
                }`}>
                  {completionRate}%
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Filters and Search */}
        <div className={`p-6 rounded-2xl border ${
          isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
        }`}>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className={`h-5 w-5 ${
                  isDark ? 'text-gray-400' : 'text-gray-500'
                }`} />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search achievements..."
                className={`w-full pl-10 pr-4 py-2 rounded-lg border transition-colors ${
                  isDark
                    ? 'border-gray-600 bg-gray-700 text-gray-100 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500'
                    : 'border-gray-300 bg-white text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500'
                }`}
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setFilter(category.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      filter === category.id
                        ? isDark
                          ? 'bg-blue-600 text-white'
                          : 'bg-blue-600 text-white'
                        : isDark
                          ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <IconComponent className="h-4 w-4" />
                    {category.name}
                  </button>
                );
              })}
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={`px-3 py-2 rounded-lg border transition-colors ${
                isDark
                  ? 'border-gray-600 bg-gray-700 text-gray-100 focus:border-blue-500 focus:ring-blue-500'
                  : 'border-gray-300 bg-white text-gray-900 focus:border-blue-500 focus:ring-blue-500'
              }`}
            >
              {sortOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence>
            {Array.isArray(safeFilteredAchievements) && safeFilteredAchievements.length > 0 ? (
              safeFilteredAchievements.map((achievement, index) => {
                // Safe property access with fallbacks
                const achievementId = achievement?.id || 0;
                const isUnlocked = achievement?.unlocked === true;
                const progress = getProgressTowardsUnlock(achievementId, achievement?.progressData);
                const progressPercentage = progress ? Math.min((progress.current / progress.required) * 100, 100) : 0;
                const icon = achievement?.icon || '🏆';
                const title = achievement?.title || 'Unknown Achievement';
                const description = achievement?.description || 'No description available';
                const points = achievement?.points || 0;
                const category = achievement?.category || 'unknown';
                const unlockedAt = achievement?.unlockedAt;

                return (
                  <motion.div
                    key={achievementId}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.05 }}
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
                    onClick={() => handleAchievementClick(achievement)}
                  >
                    <div className="p-6">
                      {/* Icon */}
                      <div className="flex items-center justify-center mb-4">
                        <div className={`text-5xl ${isUnlocked ? '' : 'grayscale'}`}>
                          {icon}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="text-center">
                        <h3 className={`text-lg font-semibold mb-2 ${
                          isUnlocked
                            ? isDark ? 'text-yellow-200' : 'text-yellow-800'
                            : isDark ? 'text-gray-500' : 'text-gray-400'
                        }`}>
                          {title}
                        </h3>
                        <p className={`text-sm mb-3 ${
                          isUnlocked
                            ? isDark ? 'text-yellow-300/80' : 'text-yellow-700'
                            : isDark ? 'text-gray-600' : 'text-gray-500'
                        }`}>
                          {description}
                        </p>

                        {/* Category Badge */}
                        <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium mb-3 ${
                          getCategoryBgColor(category)
                        }`}>
                          <span className={getCategoryColor(category)}>
                            {category.charAt(0).toUpperCase() + category.slice(1)}
                          </span>
                        </div>

                        {/* Points */}
                        <div className={`text-sm font-medium mb-3 ${
                          isDark ? 'text-gray-400' : 'text-gray-500'
                        }`}>
                          {points} points
                        </div>

                        {/* Progress Bar for Locked Achievements */}
                        {!isUnlocked && progress && (
                          <div className="mb-3">
                            <div className={`w-full rounded-full h-2 ${
                              isDark ? 'bg-gray-700' : 'bg-gray-200'
                            }`}>
                              <motion.div
                                className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600"
                                initial={{ width: 0 }}
                                animate={{ width: `${progressPercentage}%` }}
                                transition={{ duration: 1, delay: index * 0.05 }}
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
                        {isUnlocked && unlockedAt && (
                          <p className={`text-xs ${
                            isDark ? 'text-yellow-400/60' : 'text-yellow-600/80'
                          }`}>
                            Unlocked {new Date(unlockedAt).toLocaleDateString()}
                          </p>
                        )}
                      </div>

                      {/* Lock Overlay for Locked Achievements */}
                      {!isUnlocked && (
                        <div className="absolute inset-0 flex items-center justify-center rounded-2xl">
                          <div className={`p-3 rounded-full ${
                            isDark ? 'bg-gray-700/80' : 'bg-gray-200/80'
                          }`}>
                            <LockClosedIcon className={`w-6 h-6 ${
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
                        {isUnlocked ? 'Click to view details' : getUnlockRequirements(achievementId)}
                        <div className={`absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 ${
                          isDark ? 'border-t-gray-800' : 'border-t-gray-900'
                        }`} />
                      </div>
                    </div>
                  </motion.div>
                );
              })
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`col-span-full text-center py-12 ${
                  isDark ? 'text-gray-400' : 'text-gray-500'
                }`}
              >
                <TrophyIcon className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-medium mb-2">No achievements found</h3>
                <p>Try adjusting your search or filters</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Achievement Detail Modal */}
      <AnimatePresence>
        {selectedAchievement && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto"
          >
            <div className="flex min-h-screen items-center justify-center p-4">
              <div 
                className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
                onClick={closeModal}
              />
              
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className={`relative w-full max-w-md rounded-2xl shadow-xl ${
                  isDark ? 'bg-gray-800' : 'bg-white'
                }`}
              >
                <div className={`p-6 border-b ${
                  isDark ? 'border-gray-700' : 'border-gray-200'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`text-4xl ${selectedAchievement?.unlocked ? '' : 'grayscale'}`}>
                        {selectedAchievement?.icon || '🏆'}
                      </div>
                      <div>
                        <h3 className={`text-xl font-semibold ${
                          isDark ? 'text-gray-100' : 'text-gray-900'
                        }`}>
                          {selectedAchievement?.title || 'Unknown Achievement'}
                        </h3>
                        <p className={`text-sm ${
                          isDark ? 'text-gray-400' : 'text-gray-500'
                        }`}>
                          {selectedAchievement?.points || 0} points
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={closeModal}
                      className={`p-2 rounded-lg transition-colors ${
                        isDark 
                          ? 'hover:bg-gray-700 text-gray-400 hover:text-gray-200' 
                          : 'hover:bg-gray-100 text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      <XMarkIcon className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  <p className={`text-sm mb-4 ${
                    isDark ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {selectedAchievement?.description || 'No description available'}
                  </p>

                  {selectedAchievement?.unlocked ? (
                    <div className={`p-4 rounded-lg ${
                      isDark ? 'bg-green-900/20 text-green-300' : 'bg-green-50 text-green-700'
                    }`}>
                      <div className="flex items-center gap-2">
                        <CheckCircleIcon className="h-5 w-5" />
                        <span className="font-medium">Achievement Unlocked!</span>
                      </div>
                      {selectedAchievement?.unlockedAt && (
                        <p className="text-sm mt-1">
                          Unlocked on {new Date(selectedAchievement.unlockedAt).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className={`p-4 rounded-lg ${
                      isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'
                    }`}>
                      <div className="flex items-center gap-2 mb-2">
                        <LockClosedIcon className="h-5 w-5" />
                        <span className="font-medium">Locked</span>
                      </div>
                      <p className="text-sm">
                        {getUnlockRequirements(selectedAchievement?.id || 0)}
                      </p>
                    </div>
                  )}

                  <div className="mt-4">
                    <button
                      onClick={closeModal}
                      className={`w-full px-4 py-2 rounded-lg font-medium transition-colors ${
                        isDark
                          ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      Close
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AchievementsPage;