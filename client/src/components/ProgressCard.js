import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { motion } from 'framer-motion';

const ProgressCard = ({ 
  title, 
  value, 
  subtitle, 
  icon, 
  color = 'blue',
  trend = null,
  onClick 
}) => {
  const { isDark } = useTheme();

  const getColorClasses = (color) => {
    const colors = {
      blue: {
        bg: isDark ? 'bg-blue-900/30' : 'bg-blue-50',
        text: isDark ? 'text-blue-300' : 'text-blue-600',
        icon: isDark ? 'text-blue-400' : 'text-blue-500'
      },
      green: {
        bg: isDark ? 'bg-green-900/30' : 'bg-green-50',
        text: isDark ? 'text-green-300' : 'text-green-600',
        icon: isDark ? 'text-green-400' : 'text-green-500'
      },
      purple: {
        bg: isDark ? 'bg-purple-900/30' : 'bg-purple-50',
        text: isDark ? 'text-purple-300' : 'text-purple-600',
        icon: isDark ? 'text-purple-400' : 'text-purple-500'
      },
      orange: {
        bg: isDark ? 'bg-orange-900/30' : 'bg-orange-50',
        text: isDark ? 'text-orange-300' : 'text-orange-600',
        icon: isDark ? 'text-orange-400' : 'text-orange-500'
      },
      red: {
        bg: isDark ? 'bg-red-900/30' : 'bg-red-50',
        text: isDark ? 'text-red-300' : 'text-red-600',
        icon: isDark ? 'text-red-400' : 'text-red-500'
      }
    };
    return colors[color] || colors.blue;
  };

  const colorClasses = getColorClasses(color);

  const getTrendIcon = (trend) => {
    if (trend === 'up') return '↗️';
    if (trend === 'down') return '↘️';
    return null;
  };

  const getTrendColor = (trend) => {
    if (trend === 'up') return isDark ? 'text-green-400' : 'text-green-600';
    if (trend === 'down') return isDark ? 'text-red-400' : 'text-red-600';
    return isDark ? 'text-gray-400' : 'text-gray-500';
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`relative rounded-2xl border transition-all duration-200 ${
        isDark 
          ? 'border-gray-700 bg-gray-800 hover:border-gray-600' 
          : 'border-gray-200 bg-white hover:border-gray-300'
      } ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className={`p-3 rounded-xl ${colorClasses.bg}`}>
            <div className={`text-2xl ${colorClasses.icon}`}>
              {icon}
            </div>
          </div>
          {trend && (
            <div className={`flex items-center gap-1 text-sm font-medium ${getTrendColor(trend)}`}>
              <span>{getTrendIcon(trend)}</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div>
          <h3 className={`text-sm font-medium mb-1 ${
            isDark ? 'text-gray-400' : 'text-gray-500'
          }`}>
            {title}
          </h3>
          <p className={`text-3xl font-bold mb-2 ${
            isDark ? 'text-gray-100' : 'text-gray-900'
          }`}>
            {value}
          </p>
          {subtitle && (
            <p className={`text-sm ${colorClasses.text}`}>
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Hover effect */}
      {onClick && (
        <div className={`absolute inset-0 rounded-2xl transition-opacity duration-200 ${
          isDark ? 'bg-gray-700/20' : 'bg-gray-100/20'
        } opacity-0 hover:opacity-100`} />
      )}
    </motion.div>
  );
};

export default ProgressCard;
