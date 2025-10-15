import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { UsersIcon, LockClosedIcon, GlobeAltIcon } from '@heroicons/react/24/outline';

const StudyGroupCard = ({ group, onJoin, onLeave, isLoading }) => {
  const { isDark } = useTheme();

  const handleJoinLeave = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (group.isJoined) {
      await onLeave(group.id);
    } else {
      await onJoin(group.id);
    }
  };

  const getVisibilityIcon = () => {
    if (group.visibility === 'private') {
      return <LockClosedIcon className="h-4 w-4" />;
    }
    return <GlobeAltIcon className="h-4 w-4" />;
  };

  const getVisibilityText = () => {
    return group.visibility === 'private' ? 'Private' : 'Public';
  };

  return (
    <Link
      to={`/study-groups/${group.id}`}
      className={`block group rounded-2xl border transition-all duration-200 hover:shadow-lg hover:-translate-y-1 ${
        isDark 
          ? 'border-gray-700 bg-gray-800 hover:border-gray-600' 
          : 'border-gray-200 bg-white hover:border-gray-300'
      }`}
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1 min-w-0">
            <h3 className={`text-lg font-semibold truncate ${
              isDark ? 'text-gray-100' : 'text-gray-900'
            }`}>
              {group.name}
            </h3>
            <p className={`text-sm font-medium ${
              isDark ? 'text-blue-400' : 'text-blue-600'
            }`}>
              {group.subject}
            </p>
          </div>
          <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
            group.visibility === 'private'
              ? isDark 
                ? 'bg-red-900/30 text-red-300' 
                : 'bg-red-50 text-red-700'
              : isDark 
                ? 'bg-green-900/30 text-green-300' 
                : 'bg-green-50 text-green-700'
          }`}>
            {getVisibilityIcon()}
            <span className="ml-1">{getVisibilityText()}</span>
          </div>
        </div>

        {/* Description */}
        <p className={`text-sm mb-4 line-clamp-2 ${
          isDark ? 'text-gray-300' : 'text-gray-600'
        }`}>
          {group.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {group.tags?.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className={`px-2 py-1 text-xs rounded-full ${
                isDark 
                  ? 'bg-gray-700 text-gray-300' 
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              #{tag}
            </span>
          ))}
          {group.tags?.length > 3 && (
            <span className={`px-2 py-1 text-xs rounded-full ${
              isDark 
                ? 'bg-gray-700 text-gray-300' 
                : 'bg-gray-100 text-gray-600'
            }`}>
              +{group.tags.length - 3} more
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm">
            <div className={`flex items-center gap-1 ${
              isDark ? 'text-gray-400' : 'text-gray-500'
            }`}>
              <UsersIcon className="h-4 w-4" />
              <span>{group.memberCount}/{group.maxMembers}</span>
            </div>
            <div className={`${
              isDark ? 'text-gray-400' : 'text-gray-500'
            }`}>
              {new Date(group.createdAt).toLocaleDateString()}
            </div>
          </div>

          <button
            onClick={handleJoinLeave}
            disabled={isLoading}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              group.isJoined
                ? isDark
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-red-600 hover:bg-red-700 text-white'
                : isDark
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Loading...</span>
              </div>
            ) : group.isJoined ? (
              'Leave'
            ) : (
              'Join'
            )}
          </button>
        </div>
      </div>
    </Link>
  );
};

export default StudyGroupCard;