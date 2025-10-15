import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { motion } from 'framer-motion';

const AchievementBadge = ({ 
  achievement, 
  onClick 
}) => {
  const { isDark } = useTheme();

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`relative rounded-2xl border transition-all duration-200 ${
        achievement.unlocked
          ? isDark
            ? 'border-yellow-500/50 bg-yellow-900/20 hover:border-yellow-400/70'
            : 'border-yellow-300 bg-yellow-50 hover:border-yellow-400'
          : isDark
            ? 'border-gray-700 bg-gray-800/50 opacity-60'
            : 'border-gray-200 bg-gray-50 opacity-60'
      } ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      <div className="p-4">
        {/* Icon */}
        <div className="flex items-center justify-center mb-3">
          <div className={`text-4xl ${achievement.unlocked ? '' : 'grayscale'}`}>
            {achievement.icon}
          </div>
        </div>

        {/* Content */}
        <div className="text-center">
          <h3 className={`text-sm font-semibold mb-1 ${
            achievement.unlocked
              ? isDark ? 'text-yellow-200' : 'text-yellow-800'
              : isDark ? 'text-gray-500' : 'text-gray-400'
          }`}>
            {achievement.title}
          </h3>
          <p className={`text-xs ${
            achievement.unlocked
              ? isDark ? 'text-yellow-300/80' : 'text-yellow-700'
              : isDark ? 'text-gray-600' : 'text-gray-500'
          }`}>
            {achievement.description}
          </p>
          {achievement.unlocked && achievement.unlockedAt && (
            <p className={`text-xs mt-2 ${
              isDark ? 'text-yellow-400/60' : 'text-yellow-600/80'
            }`}>
              Unlocked {formatDate(achievement.unlockedAt)}
            </p>
          )}
        </div>

        {/* Lock overlay for locked achievements */}
        {!achievement.unlocked && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`p-2 rounded-full ${
              isDark ? 'bg-gray-700/80' : 'bg-gray-200/80'
            }`}>
              <svg 
                className={`w-4 h-4 ${
                  isDark ? 'text-gray-500' : 'text-gray-400'
                }`} 
                fill="currentColor" 
                viewBox="0 0 20 20"
              >
                <path 
                  fillRule="evenodd" 
                  d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" 
                  clipRule="evenodd" 
                />
              </svg>
            </div>
          </div>
        )}

        {/* Shine effect for unlocked achievements */}
        {achievement.unlocked && (
          <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 -translate-x-full animate-shine" />
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default AchievementBadge;
