import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { XMarkIcon } from '@heroicons/react/24/outline';

const CreateGroupForm = ({ isOpen, onClose, onSubmit }) => {
  const { isDark } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    description: '',
    visibility: 'public',
    maxMembers: 20,
    tags: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subjects = [
    'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English',
    'Computer Science', 'Economics', 'History', 'Psychology', 'Sociology',
    'Philosophy', 'Art & Design', 'Programming', 'Statistics', 'Political Science',
    'Geography', 'Literature', 'Engineering', 'Medicine', 'Law', 'Business'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const groupData = {
        ...formData,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
        maxMembers: parseInt(formData.maxMembers)
      };
      
      await onSubmit(groupData);
      
      // Reset form
      setFormData({
        name: '',
        subject: '',
        description: '',
        visibility: 'public',
        maxMembers: 20,
        tags: ''
      });
      
      onClose();
    } catch (error) {
      console.error('Error creating group:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        {/* Backdrop */}
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
          onClick={onClose}
        />
        
        {/* Modal */}
        <div className={`relative w-full max-w-md rounded-2xl shadow-xl ${
          isDark ? 'bg-gray-800' : 'bg-white'
        }`}>
          {/* Header */}
          <div className={`flex items-center justify-between p-6 border-b ${
            isDark ? 'border-gray-700' : 'border-gray-200'
          }`}>
            <h2 className={`text-xl font-semibold ${
              isDark ? 'text-gray-100' : 'text-gray-900'
            }`}>
              Create Study Group
            </h2>
            <button
              onClick={onClose}
              className={`p-2 rounded-lg transition-colors ${
                isDark 
                  ? 'hover:bg-gray-700 text-gray-400 hover:text-gray-200' 
                  : 'hover:bg-gray-100 text-gray-500 hover:text-gray-700'
              }`}
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Group Name */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Group Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className={`w-full px-3 py-2 rounded-lg border transition-colors ${
                  isDark
                    ? 'border-gray-600 bg-gray-700 text-gray-100 focus:border-blue-500 focus:ring-blue-500'
                    : 'border-gray-300 bg-white text-gray-900 focus:border-blue-500 focus:ring-blue-500'
                }`}
                placeholder="Enter group name"
              />
            </div>

            {/* Subject */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Subject *
              </label>
              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className={`w-full px-3 py-2 rounded-lg border transition-colors ${
                  isDark
                    ? 'border-gray-600 bg-gray-700 text-gray-100 focus:border-blue-500 focus:ring-blue-500'
                    : 'border-gray-300 bg-white text-gray-900 focus:border-blue-500 focus:ring-blue-500'
                }`}
              >
                <option value="">Select a subject</option>
                {subjects.map(subject => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={3}
                className={`w-full px-3 py-2 rounded-lg border transition-colors resize-none ${
                  isDark
                    ? 'border-gray-600 bg-gray-700 text-gray-100 focus:border-blue-500 focus:ring-blue-500'
                    : 'border-gray-300 bg-white text-gray-900 focus:border-blue-500 focus:ring-blue-500'
                }`}
                placeholder="Describe what this group is about..."
              />
            </div>

            {/* Visibility */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Visibility
              </label>
              <div className="space-y-2">
                <label className={`flex items-center ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <input
                    type="radio"
                    name="visibility"
                    value="public"
                    checked={formData.visibility === 'public'}
                    onChange={handleChange}
                    className="mr-3"
                  />
                  Public - Anyone can find and join
                </label>
                <label className={`flex items-center ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <input
                    type="radio"
                    name="visibility"
                    value="private"
                    checked={formData.visibility === 'private'}
                    onChange={handleChange}
                    className="mr-3"
                  />
                  Private - Invite only
                </label>
              </div>
            </div>

            {/* Max Members */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Maximum Members
              </label>
              <input
                type="number"
                name="maxMembers"
                value={formData.maxMembers}
                onChange={handleChange}
                min="2"
                max="100"
                className={`w-full px-3 py-2 rounded-lg border transition-colors ${
                  isDark
                    ? 'border-gray-600 bg-gray-700 text-gray-100 focus:border-blue-500 focus:ring-blue-500'
                    : 'border-gray-300 bg-white text-gray-900 focus:border-blue-500 focus:ring-blue-500'
                }`}
              />
            </div>

            {/* Tags */}
            <div>
              <label className={`block text-sm font-medium mb-2 ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Tags (comma-separated)
              </label>
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                className={`w-full px-3 py-2 rounded-lg border transition-colors ${
                  isDark
                    ? 'border-gray-600 bg-gray-700 text-gray-100 focus:border-blue-500 focus:ring-blue-500'
                    : 'border-gray-300 bg-white text-gray-900 focus:border-blue-500 focus:ring-blue-500'
                }`}
                placeholder="e.g., calculus, advanced, problem-solving"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                  isDark
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`flex-1 px-4 py-2 rounded-lg font-medium text-white transition-colors ${
                  isDark
                    ? 'bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800'
                    : 'bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {isSubmitting ? 'Creating...' : 'Create Group'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateGroupForm;
