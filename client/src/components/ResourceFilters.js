import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline';

const ResourceFilters = ({ 
  searchTerm, 
  onSearchChange, 
  filters, 
  onFilterChange, 
  onSortChange,
  resultCount 
}) => {
  const { isDark } = useTheme();

  const subjects = [
    'All', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English',
    'Computer Science', 'Economics', 'History', 'Psychology', 'Sociology',
    'Philosophy', 'Art & Design', 'Programming', 'Statistics', 'Political Science'
  ];

  const types = [
    'All', 'document', 'video', 'interactive', 'tool', 'link'
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'mostLiked', label: 'Most Liked' },
    { value: 'mostDownloaded', label: 'Most Downloaded' },
    { value: 'title', label: 'Title A-Z' }
  ];

  return (
    <div className={`p-6 border-b ${
      isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
    }`}>
      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <MagnifyingGlassIcon className={`h-5 w-5 ${
              isDark ? 'text-gray-400' : 'text-gray-500'
            }`} />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search resources by title, description, or subject..."
            className={`w-full pl-10 pr-4 py-3 rounded-lg border transition-colors ${
              isDark
                ? 'border-gray-600 bg-gray-700 text-gray-100 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500'
                : 'border-gray-300 bg-white text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500'
            }`}
          />
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Subject Filter */}
        <div>
          <label className={`block text-sm font-medium mb-2 ${
            isDark ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Subject
          </label>
          <select
            value={filters.subject || 'All'}
            onChange={(e) => onFilterChange('subject', e.target.value)}
            className={`w-full px-3 py-2 rounded-lg border transition-colors ${
              isDark
                ? 'border-gray-600 bg-gray-700 text-gray-100 focus:border-blue-500 focus:ring-blue-500'
                : 'border-gray-300 bg-white text-gray-900 focus:border-blue-500 focus:ring-blue-500'
            }`}
          >
            {subjects.map(subject => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>
        </div>

        {/* Type Filter */}
        <div>
          <label className={`block text-sm font-medium mb-2 ${
            isDark ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Type
          </label>
          <select
            value={filters.type || 'All'}
            onChange={(e) => onFilterChange('type', e.target.value)}
            className={`w-full px-3 py-2 rounded-lg border transition-colors ${
              isDark
                ? 'border-gray-600 bg-gray-700 text-gray-100 focus:border-blue-500 focus:ring-blue-500'
                : 'border-gray-300 bg-white text-gray-900 focus:border-blue-500 focus:ring-blue-500'
            }`}
          >
            {types.map(type => (
              <option key={type} value={type}>
                {type === 'All' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Filter */}
        <div>
          <label className={`block text-sm font-medium mb-2 ${
            isDark ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Sort By
          </label>
          <select
            value={filters.sortBy || 'newest'}
            onChange={(e) => onSortChange(e.target.value)}
            className={`w-full px-3 py-2 rounded-lg border transition-colors ${
              isDark
                ? 'border-gray-600 bg-gray-700 text-gray-100 focus:border-blue-500 focus:ring-blue-500'
                : 'border-gray-300 bg-white text-gray-900 focus:border-blue-500 focus:ring-blue-500'
            }`}
          >
            {sortOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Results Count */}
        <div className="flex items-end">
          <div className={`px-3 py-2 rounded-lg ${
            isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'
          }`}>
            <div className="flex items-center gap-2">
              <FunnelIcon className="h-4 w-4" />
              <span className="text-sm font-medium">
                {resultCount} {resultCount === 1 ? 'resource' : 'resources'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Active Filters */}
      {(filters.subject && filters.subject !== 'All') || (filters.type && filters.type !== 'All') ? (
        <div className="mt-4 flex flex-wrap gap-2">
          <span className={`text-sm ${
            isDark ? 'text-gray-400' : 'text-gray-500'
          }`}>
            Active filters:
          </span>
          {filters.subject && filters.subject !== 'All' && (
            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
              isDark ? 'bg-blue-900/30 text-blue-300' : 'bg-blue-100 text-blue-700'
            }`}>
              Subject: {filters.subject}
              <button
                onClick={() => onFilterChange('subject', 'All')}
                className="ml-1 hover:text-red-400"
              >
                ×
              </button>
            </span>
          )}
          {filters.type && filters.type !== 'All' && (
            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
              isDark ? 'bg-green-900/30 text-green-300' : 'bg-green-100 text-green-700'
            }`}>
              Type: {filters.type}
              <button
                onClick={() => onFilterChange('type', 'All')}
                className="ml-1 hover:text-red-400"
              >
                ×
              </button>
            </span>
          )}
        </div>
      ) : null}
    </div>
  );
};

export default ResourceFilters;
