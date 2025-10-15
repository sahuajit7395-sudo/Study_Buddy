import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { motion } from 'framer-motion';

const ActivityTimeline = ({ activities, isLoading }) => {
  const { isDark } = useTheme();

  const getActivityIcon = (type) => {
    const icons = {
      study: '📚',
      group: '👥',
      resource: '📖',
      achievement: '🏆',
      chat: '💬',
      save: '🔖'
    };
    return icons[type] || '📝';
  };

  const getActivityColor = (type) => {
    const colors = {
      study: isDark ? 'text-blue-400' : 'text-blue-600',
      group: isDark ? 'text-green-400' : 'text-green-600',
      resource: isDark ? 'text-purple-400' : 'text-purple-600',
      achievement: isDark ? 'text-yellow-400' : 'text-yellow-600',
      chat: isDark ? 'text-indigo-400' : 'text-indigo-600',
      save: isDark ? 'text-orange-400' : 'text-orange-600'
    };
    return colors[type] || (isDark ? 'text-gray-400' : 'text-gray-600');
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${Math.floor(diffInHours)}h ago`;
    if (diffInHours < 48) return 'Yesterday';
    return date.toLocaleDateString();
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-start gap-3 animate-pulse">
            <div className={`w-10 h-10 rounded-full ${
              isDark ? 'bg-gray-700' : 'bg-gray-200'
            }`} />
            <div className="flex-1 space-y-2">
              <div className={`h-4 rounded ${
                isDark ? 'bg-gray-700' : 'bg-gray-200'
              }`} style={{ width: '60%' }} />
              <div className={`h-3 rounded ${
                isDark ? 'bg-gray-700' : 'bg-gray-200'
              }`} style={{ width: '40%' }} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {activities.length === 0 ? (
        <div className={`text-center py-8 ${
          isDark ? 'text-gray-400' : 'text-gray-500'
        }`}>
          <div className="text-4xl mb-2">📝</div>
          <p>No recent activity</p>
        </div>
      ) : (
        activities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-start gap-3 group"
          >
            {/* Icon */}
            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg transition-colors ${
              isDark ? 'bg-gray-700 group-hover:bg-gray-600' : 'bg-gray-100 group-hover:bg-gray-200'
            }`}>
              {getActivityIcon(activity.type)}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h4 className={`text-sm font-medium ${
                    isDark ? 'text-gray-100' : 'text-gray-900'
                  }`}>
                    {activity.title}
                  </h4>
                  <p className={`text-sm mt-1 ${
                    isDark ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {activity.description}
                  </p>
                </div>
                <span className={`text-xs ${
                  isDark ? 'text-gray-500' : 'text-gray-400'
                }`}>
                  {formatTime(activity.timestamp)}
                </span>
              </div>

              {/* Type indicator */}
              <div className={`mt-2 text-xs font-medium ${getActivityColor(activity.type)}`}>
                {activity.type.charAt(0).toUpperCase() + activity.type.slice(1)}
              </div>
            </div>

            {/* Timeline line */}
            {index < activities.length - 1 && (
              <div className={`absolute left-5 top-10 w-0.5 h-6 ${
                isDark ? 'bg-gray-700' : 'bg-gray-200'
              }`} />
            )}
          </motion.div>
        ))
      )}
    </div>
  );
};

export default ActivityTimeline;
