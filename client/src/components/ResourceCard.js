import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { 
  DocumentTextIcon, 
  VideoCameraIcon, 
  CursorArrowRaysIcon,
  WrenchScrewdriverIcon,
  LinkIcon,
  HeartIcon,
  BookmarkIcon,
  EyeIcon,
  CalendarIcon,
  UserIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon, BookmarkIcon as BookmarkSolidIcon } from '@heroicons/react/24/solid';

const ResourceCard = ({ 
  resource, 
  onLike, 
  onSave, 
  onView, 
  isLiking, 
  isSaving 
}) => {
  const { isDark } = useTheme();

  const getTypeIcon = (type) => {
    switch (type) {
      case 'video':
        return <VideoCameraIcon className="h-5 w-5" />;
      case 'interactive':
        return <CursorArrowRaysIcon className="h-5 w-5" />;
      case 'tool':
        return <WrenchScrewdriverIcon className="h-5 w-5" />;
      case 'link':
        return <LinkIcon className="h-5 w-5" />;
      default:
        return <DocumentTextIcon className="h-5 w-5" />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'video':
        return isDark ? 'text-red-400' : 'text-red-600';
      case 'interactive':
        return isDark ? 'text-green-400' : 'text-green-600';
      case 'tool':
        return isDark ? 'text-purple-400' : 'text-purple-600';
      case 'link':
        return isDark ? 'text-blue-400' : 'text-blue-600';
      default:
        return isDark ? 'text-gray-400' : 'text-gray-600';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return 'Today';
    if (diffInDays === 1) return 'Yesterday';
    if (diffInDays < 7) return `${diffInDays} days ago`;
    return date.toLocaleDateString();
  };

  const handleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onLike(resource.id);
  };

  const handleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onSave(resource.id);
  };

  const handleView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onView(resource);
  };

  return (
    <div className={`group rounded-2xl border transition-all duration-200 hover:shadow-lg hover:-translate-y-1 ${
      isDark 
        ? 'border-gray-700 bg-gray-800 hover:border-gray-600' 
        : 'border-gray-200 bg-white hover:border-gray-300'
    }`}>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <div className={`p-2 rounded-lg ${
              isDark ? 'bg-gray-700' : 'bg-gray-100'
            } ${getTypeColor(resource.type)}`}>
              {getTypeIcon(resource.type)}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className={`text-lg font-semibold truncate ${
                isDark ? 'text-gray-100' : 'text-gray-900'
              }`}>
                {resource.title}
              </h3>
              <p className={`text-sm font-medium ${
                isDark ? 'text-blue-400' : 'text-blue-600'
              }`}>
                {resource.subject}
              </p>
            </div>
          </div>
          <div className={`px-2 py-1 rounded-full text-xs font-medium ${
            isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'
          }`}>
            {resource.type}
          </div>
        </div>

        {/* Description */}
        <p className={`text-sm mb-4 line-clamp-2 ${
          isDark ? 'text-gray-300' : 'text-gray-600'
        }`}>
          {resource.description}
        </p>

        {/* Metadata */}
        <div className={`flex items-center gap-4 text-xs mb-4 ${
          isDark ? 'text-gray-400' : 'text-gray-500'
        }`}>
          <div className="flex items-center gap-1">
            <UserIcon className="h-4 w-4" />
            <span>{resource.uploadedBy}</span>
          </div>
          <div className="flex items-center gap-1">
            <CalendarIcon className="h-4 w-4" />
            <span>{formatDate(resource.uploadedAt)}</span>
          </div>
          <div className="flex items-center gap-1">
            <EyeIcon className="h-4 w-4" />
            <span>{resource.downloadCount} views</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={handleLike}
              disabled={isLiking}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                resource.isLiked
                  ? isDark
                    ? 'bg-red-600 text-white'
                    : 'bg-red-600 text-white'
                  : isDark
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {resource.isLiked ? (
                <HeartSolidIcon className="h-4 w-4" />
              ) : (
                <HeartIcon className="h-4 w-4" />
              )}
              <span>{resource.likes}</span>
            </button>

            <button
              onClick={handleSave}
              disabled={isSaving}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                resource.isSaved
                  ? isDark
                    ? 'bg-blue-600 text-white'
                    : 'bg-blue-600 text-white'
                  : isDark
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {resource.isSaved ? (
                <BookmarkSolidIcon className="h-4 w-4" />
              ) : (
                <BookmarkIcon className="h-4 w-4" />
              )}
              <span>{resource.isSaved ? 'Saved' : 'Save'}</span>
            </button>
          </div>

          <button
            onClick={handleView}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              isDark
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            View
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResourceCard;
