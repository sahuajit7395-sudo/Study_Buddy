import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { motion } from 'framer-motion';
import { FlagIcon, PencilIcon, CheckIcon } from '@heroicons/react/24/outline';

const WeeklyGoalTracker = ({ 
  weeklyGoal, 
  weeklyProgress, 
  onUpdateGoal, 
  isLoading 
}) => {
  const { isDark } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [newGoal, setNewGoal] = useState(weeklyGoal);

  const progressPercentage = Math.min((weeklyProgress / weeklyGoal) * 100, 100);
  const remainingHours = Math.max(weeklyGoal - weeklyProgress, 0);

  const handleSaveGoal = () => {
    if (newGoal > 0 && newGoal !== weeklyGoal) {
      onUpdateGoal(newGoal);
    }
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setNewGoal(weeklyGoal);
    setIsEditing(false);
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 100) return isDark ? 'text-green-400' : 'text-green-600';
    if (percentage >= 75) return isDark ? 'text-blue-400' : 'text-blue-600';
    if (percentage >= 50) return isDark ? 'text-yellow-400' : 'text-yellow-600';
    return isDark ? 'text-red-400' : 'text-red-600';
  };

  const getProgressBarColor = (percentage) => {
    if (percentage >= 100) return 'from-green-500 to-green-600';
    if (percentage >= 75) return 'from-blue-500 to-blue-600';
    if (percentage >= 50) return 'from-yellow-500 to-yellow-600';
    return 'from-red-500 to-red-600';
  };

  if (isLoading) {
    return (
      <div className={`p-6 rounded-2xl border ${
        isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
      }`}>
        <div className="animate-pulse">
          <div className={`h-4 rounded mb-4 ${
            isDark ? 'bg-gray-700' : 'bg-gray-200'
          }`} style={{ width: '60%' }} />
          <div className={`h-8 rounded mb-4 ${
            isDark ? 'bg-gray-700' : 'bg-gray-200'
          }`} />
          <div className={`h-4 rounded ${
            isDark ? 'bg-gray-700' : 'bg-gray-200'
          }`} style={{ width: '40%' }} />
        </div>
      </div>
    );
  }

  return (
    <div className={`p-6 rounded-2xl border ${
      isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${
            isDark ? 'bg-blue-900/30' : 'bg-blue-50'
          }`}>
            <FlagIcon className={`h-5 w-5 ${
              isDark ? 'text-blue-400' : 'text-blue-600'
            }`} />
          </div>
          <div>
            <h3 className={`text-lg font-semibold ${
              isDark ? 'text-gray-100' : 'text-gray-900'
            }`}>
              Weekly Goal
            </h3>
            <p className={`text-sm ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Track your weekly study progress
            </p>
          </div>
        </div>
        
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className={`p-2 rounded-lg transition-colors ${
              isDark 
                ? 'hover:bg-gray-700 text-gray-400 hover:text-gray-200' 
                : 'hover:bg-gray-100 text-gray-500 hover:text-gray-700'
            }`}
          >
            <PencilIcon className="h-4 w-4" />
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleSaveGoal}
              className={`p-2 rounded-lg transition-colors ${
                isDark 
                  ? 'bg-green-600 hover:bg-green-700 text-white' 
                  : 'bg-green-600 hover:bg-green-700 text-white'
              }`}
            >
              <CheckIcon className="h-4 w-4" />
            </button>
            <button
              onClick={handleCancelEdit}
              className={`p-2 rounded-lg transition-colors ${
                isDark 
                  ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' 
                  : 'bg-gray-200 hover:bg-gray-300 text-gray-600'
              }`}
            >
              ×
            </button>
          </div>
        )}
      </div>

      {/* Goal Input */}
      {isEditing ? (
        <div className="mb-4">
          <label className={`block text-sm font-medium mb-2 ${
            isDark ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Weekly Goal (hours)
          </label>
          <input
            type="number"
            value={newGoal}
            onChange={(e) => setNewGoal(parseFloat(e.target.value) || 0)}
            min="1"
            max="100"
            className={`w-full px-3 py-2 rounded-lg border transition-colors ${
              isDark
                ? 'border-gray-600 bg-gray-700 text-gray-100 focus:border-blue-500 focus:ring-blue-500'
                : 'border-gray-300 bg-white text-gray-900 focus:border-blue-500 focus:ring-blue-500'
            }`}
            autoFocus
          />
        </div>
      ) : (
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className={`text-2xl font-bold ${
              isDark ? 'text-gray-100' : 'text-gray-900'
            }`}>
              {weeklyProgress.toFixed(1)} / {weeklyGoal} hours
            </span>
            <span className={`text-lg font-semibold ${getProgressColor(progressPercentage)}`}>
              {progressPercentage.toFixed(1)}%
            </span>
          </div>
        </div>
      )}

      {/* Progress Bar */}
      <div className="mb-4">
        <div className={`w-full rounded-full h-3 ${
          isDark ? 'bg-gray-700' : 'bg-gray-200'
        }`}>
          <motion.div
            className={`h-3 rounded-full bg-gradient-to-r ${getProgressBarColor(progressPercentage)}`}
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="text-center">
          <div className={`text-2xl font-bold ${
            isDark ? 'text-green-400' : 'text-green-600'
          }`}>
            {weeklyProgress.toFixed(1)}
          </div>
          <div className={`text-xs ${
            isDark ? 'text-gray-400' : 'text-gray-500'
          }`}>
            Hours Studied
          </div>
        </div>
        <div className="text-center">
          <div className={`text-2xl font-bold ${
            isDark ? 'text-orange-400' : 'text-orange-600'
          }`}>
            {remainingHours.toFixed(1)}
          </div>
          <div className={`text-xs ${
            isDark ? 'text-gray-400' : 'text-gray-500'
          }`}>
            Hours Remaining
          </div>
        </div>
      </div>

      {/* Motivational message */}
      <div className={`mt-4 p-3 rounded-lg ${
        progressPercentage >= 100
          ? isDark ? 'bg-green-900/20 text-green-300' : 'bg-green-50 text-green-700'
          : progressPercentage >= 75
          ? isDark ? 'bg-blue-900/20 text-blue-300' : 'bg-blue-50 text-blue-700'
          : isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'
      }`}>
        <p className="text-sm font-medium text-center">
          {progressPercentage >= 100
            ? '🎉 Goal achieved! Great job!'
            : progressPercentage >= 75
            ? '🔥 Almost there! Keep it up!'
            : progressPercentage >= 50
            ? '💪 Halfway there! You can do it!'
            : '🚀 Every hour counts! Keep studying!'
          }
        </p>
      </div>
    </div>
  );
};

export default WeeklyGoalTracker;
