import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { studyGroupsService } from '../services/studyGroupsService';
import GroupChat from '../components/GroupChat';
import GroupResources from '../components/GroupResources';
import LoadingSpinner from '../components/LoadingSpinner';
import { 
  ArrowLeftIcon, 
  UsersIcon, 
  CalendarIcon,
  TagIcon,
  GlobeAltIcon,
  LockClosedIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const GroupDetail = () => {
  const { groupId } = useParams();
  const navigate = useNavigate();
  const { isDark } = useTheme();
  
  const [group, setGroup] = useState(null);
  const [messages, setMessages] = useState([]);
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [messagesLoading, setMessagesLoading] = useState(true);
  const [resourcesLoading, setResourcesLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('chat');

  useEffect(() => {
    loadGroupData();
  }, [groupId]);

  const loadGroupData = async () => {
    try {
      setLoading(true);
      const [groupData, messagesData, resourcesData] = await Promise.all([
        studyGroupsService.getGroup(groupId),
        studyGroupsService.getGroupMessages(groupId),
        studyGroupsService.getGroupResources(groupId)
      ]);
      
      setGroup(groupData);
      setMessages(messagesData);
      setResources(resourcesData);
    } catch (error) {
      console.error('Error loading group data:', error);
      toast.error('Failed to load group data');
    } finally {
      setLoading(false);
      setMessagesLoading(false);
      setResourcesLoading(false);
    }
  };

  const handleSendMessage = async (messageData) => {
    try {
      const newMessage = await studyGroupsService.sendMessage(groupId, messageData);
      setMessages(prev => [...prev, newMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message');
    }
  };

  const handleAddResource = async (resourceData) => {
    try {
      const newResource = await studyGroupsService.addResource(groupId, resourceData);
      setResources(prev => [...prev, newResource]);
      toast.success('Resource added successfully!');
    } catch (error) {
      console.error('Error adding resource:', error);
      toast.error('Failed to add resource');
    }
  };

  const handleDeleteResource = async (resourceId) => {
    try {
      const result = await studyGroupsService.deleteResource(groupId, resourceId);
      if (result.success) {
        setResources(prev => prev.filter(r => r.id !== resourceId));
        toast.success('Resource deleted successfully!');
      } else {
        toast.error(result.error || 'Failed to delete resource');
      }
    } catch (error) {
      console.error('Error deleting resource:', error);
      toast.error('Failed to delete resource');
    }
  };

  const getVisibilityIcon = () => {
    if (group?.visibility === 'private') {
      return <LockClosedIcon className="h-5 w-5" />;
    }
    return <GlobeAltIcon className="h-5 w-5" />;
  };

  const getVisibilityText = () => {
    return group?.visibility === 'private' ? 'Private Group' : 'Public Group';
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner />
      </div>
    );
  }

  if (!group) {
    return (
      <div className="p-6">
        <div className={`text-center py-12 ${
          isDark ? 'text-gray-400' : 'text-gray-500'
        }`}>
          <h2 className="text-2xl font-bold mb-4">Group Not Found</h2>
          <p className="mb-6">The study group you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/study-groups')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              isDark
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            Back to Study Groups
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className={`p-6 border-b ${
        isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
      }`}>
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => navigate('/study-groups')}
            className={`p-2 rounded-lg transition-colors ${
              isDark 
                ? 'hover:bg-gray-700 text-gray-400 hover:text-gray-200' 
                : 'hover:bg-gray-100 text-gray-500 hover:text-gray-700'
            }`}
          >
            <ArrowLeftIcon className="h-5 w-5" />
          </button>
          <div className="flex-1">
            <h1 className={`text-2xl font-bold ${
              isDark ? 'text-gray-100' : 'text-gray-900'
            }`}>
              {group.name}
            </h1>
            <p className={`text-lg ${
              isDark ? 'text-blue-400' : 'text-blue-600'
            }`}>
              {group.subject}
            </p>
          </div>
          <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
            group.visibility === 'private'
              ? isDark 
                ? 'bg-red-900/30 text-red-300' 
                : 'bg-red-50 text-red-700'
              : isDark 
                ? 'bg-green-900/30 text-green-300' 
                : 'bg-green-50 text-green-700'
          }`}>
            {getVisibilityIcon()}
            <span>{getVisibilityText()}</span>
          </div>
        </div>

        {/* Group Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className={`flex items-center gap-2 ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}>
            <UsersIcon className="h-5 w-5" />
            <span>{group.memberCount}/{group.maxMembers} members</span>
          </div>
          <div className={`flex items-center gap-2 ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}>
            <CalendarIcon className="h-5 w-5" />
            <span>Created {new Date(group.createdAt).toLocaleDateString()}</span>
          </div>
          <div className={`flex items-center gap-2 ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}>
            <TagIcon className="h-5 w-5" />
            <span>{group.tags?.length || 0} tags</span>
          </div>
        </div>

        {/* Description */}
        <p className={`${
          isDark ? 'text-gray-300' : 'text-gray-600'
        }`}>
          {group.description}
        </p>

        {/* Tags */}
        {group.tags && group.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {group.tags.map((tag, index) => (
              <span
                key={index}
                className={`px-3 py-1 text-sm rounded-full ${
                  isDark 
                    ? 'bg-gray-700 text-gray-300' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className={`flex border-b ${
        isDark ? 'border-gray-700' : 'border-gray-200'
      }`}>
        <button
          onClick={() => setActiveTab('chat')}
          className={`px-6 py-3 font-medium transition-colors ${
            activeTab === 'chat'
              ? isDark
                ? 'text-blue-400 border-b-2 border-blue-400'
                : 'text-blue-600 border-b-2 border-blue-600'
              : isDark
                ? 'text-gray-400 hover:text-gray-200'
                : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Chat
        </button>
        <button
          onClick={() => setActiveTab('resources')}
          className={`px-6 py-3 font-medium transition-colors ${
            activeTab === 'resources'
              ? isDark
                ? 'text-blue-400 border-b-2 border-blue-400'
                : 'text-blue-600 border-b-2 border-blue-600'
              : isDark
                ? 'text-gray-400 hover:text-gray-200'
                : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Resources
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {activeTab === 'chat' ? (
          <GroupChat
            groupId={groupId}
            messages={messages}
            onSendMessage={handleSendMessage}
            isLoading={messagesLoading}
          />
        ) : (
          <GroupResources
            groupId={groupId}
            resources={resources}
            onAddResource={handleAddResource}
            onDeleteResource={handleDeleteResource}
            isLoading={resourcesLoading}
          />
        )}
      </div>
    </div>
  );
};

export default GroupDetail;
