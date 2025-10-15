import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { studyGroupsService } from '../services/studyGroupsService';
import StudyGroupCard from '../components/StudyGroupCard';
import CreateGroupForm from '../components/CreateGroupForm';
import LoadingSpinner from '../components/LoadingSpinner';
import { PlusIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const StudyGroups = () => {
  const { isDark } = useTheme();
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [actionLoading, setActionLoading] = useState({});

  const subjects = [
    'All', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English',
    'Computer Science', 'Economics', 'History', 'Psychology', 'Sociology',
    'Philosophy', 'Art & Design', 'Programming', 'Statistics', 'Political Science'
  ];

  useEffect(() => {
    loadGroups();
  }, []);

  const loadGroups = async () => {
    try {
      setLoading(true);
      const data = await studyGroupsService.getGroups();
      setGroups(data);
    } catch (error) {
      console.error('Error loading groups:', error);
      toast.error('Failed to load study groups');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateGroup = async (groupData) => {
    try {
      const newGroup = await studyGroupsService.createGroup(groupData);
      setGroups(prev => [newGroup, ...prev]);
      toast.success('Study group created successfully!');
    } catch (error) {
      console.error('Error creating group:', error);
      toast.error('Failed to create study group');
    }
  };

  const handleJoinGroup = async (groupId) => {
    try {
      setActionLoading(prev => ({ ...prev, [groupId]: true }));
      const result = await studyGroupsService.joinGroup(groupId);
      
      if (result.success) {
        setGroups(prev => prev.map(group => 
          group.id === groupId 
            ? { ...group, isJoined: true, memberCount: group.memberCount + 1 }
            : group
        ));
        toast.success('Joined group successfully!');
      } else {
        toast.error(result.error || 'Failed to join group');
      }
    } catch (error) {
      console.error('Error joining group:', error);
      toast.error('Failed to join group');
    } finally {
      setActionLoading(prev => ({ ...prev, [groupId]: false }));
    }
  };

  const handleLeaveGroup = async (groupId) => {
    try {
      setActionLoading(prev => ({ ...prev, [groupId]: true }));
      const result = await studyGroupsService.leaveGroup(groupId);
      
      if (result.success) {
        setGroups(prev => prev.map(group => 
          group.id === groupId 
            ? { ...group, isJoined: false, memberCount: Math.max(0, group.memberCount - 1) }
            : group
        ));
        toast.success('Left group successfully!');
      } else {
        toast.error(result.error || 'Failed to leave group');
      }
    } catch (error) {
      console.error('Error leaving group:', error);
      toast.error('Failed to leave group');
    } finally {
      setActionLoading(prev => ({ ...prev, [groupId]: false }));
    }
  };

  const filteredGroups = groups.filter(group => {
    const matchesSearch = !searchTerm || 
      group.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      group.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      group.subject.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesSubject = selectedSubject === 'All' || group.subject === selectedSubject;
    
    return matchesSearch && matchesSubject;
  });

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className={`text-2xl md:text-3xl font-extrabold tracking-tight ${
            isDark ? 'text-gray-100' : 'text-gray-900'
          }`}>
            Study Groups
          </h1>
          <p className={`mt-2 ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Join existing groups or create your own study community
          </p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className={`mt-4 sm:mt-0 flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
            isDark
              ? 'bg-blue-600 hover:bg-blue-700 text-white'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          <PlusIcon className="h-5 w-5" />
          Create Group
        </button>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <MagnifyingGlassIcon className={`h-5 w-5 ${
              isDark ? 'text-gray-400' : 'text-gray-500'
            }`} />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search groups..."
            className={`w-full pl-10 pr-4 py-2 rounded-lg border transition-colors ${
              isDark
                ? 'border-gray-600 bg-gray-700 text-gray-100 placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500'
                : 'border-gray-300 bg-white text-gray-900 placeholder-gray-500 focus:border-blue-500 focus:ring-blue-500'
            }`}
          />
        </div>
        <select
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          className={`px-4 py-2 rounded-lg border transition-colors ${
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

      {/* Groups Grid */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <LoadingSpinner />
        </div>
      ) : filteredGroups.length === 0 ? (
        <div className={`text-center py-12 ${
          isDark ? 'text-gray-400' : 'text-gray-500'
        }`}>
          <div className="text-6xl mb-4">📚</div>
          <h3 className="text-lg font-medium mb-2">No groups found</h3>
          <p>
            {searchTerm || selectedSubject !== 'All' 
              ? 'Try adjusting your search or filters'
              : 'Be the first to create a study group!'
            }
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGroups.map((group) => (
            <StudyGroupCard
              key={group.id}
              group={group}
              onJoin={handleJoinGroup}
              onLeave={handleLeaveGroup}
              isLoading={actionLoading[group.id] || false}
            />
          ))}
        </div>
      )}

      {/* Create Group Modal */}
      <CreateGroupForm
        isOpen={showCreateForm}
        onClose={() => setShowCreateForm(false)}
        onSubmit={handleCreateGroup}
      />
    </div>
  );
};

export default StudyGroups;





