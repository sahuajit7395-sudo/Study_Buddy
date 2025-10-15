import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { resourcesService } from '../services/resourcesService';
import ResourceCard from '../components/ResourceCard';
import AddResourceForm from '../components/AddResourceForm';
import ResourceFilters from '../components/ResourceFilters';
import LoadingSpinner from '../components/LoadingSpinner';
import { PlusIcon, BookOpenIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const ResourcesPage = () => {
  const { isDark } = useTheme();
  const [resources, setResources] = useState([]);
  const [filteredResources, setFilteredResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    subject: 'All',
    type: 'All',
    sortBy: 'newest'
  });
  const [showAddForm, setShowAddForm] = useState(false);
  const [actionLoading, setActionLoading] = useState({});
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  useEffect(() => {
    loadResources();
  }, []);

  useEffect(() => {
    searchAndFilter();
  }, [resources, searchTerm, filters]);

  const loadResources = async () => {
    try {
      setLoading(true);
      const data = await resourcesService.getResources();
      setResources(data);
    } catch (error) {
      console.error('Error loading resources:', error);
      toast.error('Failed to load resources');
    } finally {
      setLoading(false);
    }
  };

  const searchAndFilter = async () => {
    try {
      const results = await resourcesService.searchResources(searchTerm, filters);
      setFilteredResources(results);
    } catch (error) {
      console.error('Error filtering resources:', error);
    }
  };

  const handleAddResource = async (resourceData) => {
    try {
      const newResource = await resourcesService.addResource(resourceData);
      setResources(prev => [newResource, ...prev]);
      toast.success('Resource added successfully!');
    } catch (error) {
      console.error('Error adding resource:', error);
      toast.error('Failed to add resource');
    }
  };

  const handleLike = async (resourceId) => {
    try {
      setActionLoading(prev => ({ ...prev, [`like_${resourceId}`]: true }));
      const result = await resourcesService.toggleLike(resourceId);
      
      if (result.success) {
        setResources(prev => prev.map(resource => 
          resource.id === resourceId 
            ? { ...resource, isLiked: result.isLiked, likes: result.likes }
            : resource
        ));
        toast.success(result.isLiked ? 'Resource liked!' : 'Like removed');
      }
    } catch (error) {
      console.error('Error toggling like:', error);
      toast.error('Failed to update like');
    } finally {
      setActionLoading(prev => ({ ...prev, [`like_${resourceId}`]: false }));
    }
  };

  const handleSave = async (resourceId) => {
    try {
      setActionLoading(prev => ({ ...prev, [`save_${resourceId}`]: true }));
      const result = await resourcesService.toggleSave(resourceId);
      
      if (result.success) {
        setResources(prev => prev.map(resource => 
          resource.id === resourceId 
            ? { ...resource, isSaved: result.isSaved }
            : resource
        ));
        toast.success(result.isSaved ? 'Resource saved!' : 'Resource unsaved');
      }
    } catch (error) {
      console.error('Error toggling save:', error);
      toast.error('Failed to update save status');
    } finally {
      setActionLoading(prev => ({ ...prev, [`save_${resourceId}`]: false }));
    }
  };

  const handleView = (resource) => {
    // Open resource in new tab
    window.open(resource.link, '_blank', 'noopener,noreferrer');
    
    // Increment view count (simulate)
    setResources(prev => prev.map(r => 
      r.id === resource.id 
        ? { ...r, downloadCount: r.downloadCount + 1 }
        : r
    ));
  };

  const handleSearchChange = (value) => {
    setSearchTerm(value);
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSortChange = (value) => {
    setFilters(prev => ({
      ...prev,
      sortBy: value
    }));
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className={`p-6 border-b ${
        isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <div>
            <h1 className={`text-2xl md:text-3xl font-extrabold tracking-tight ${
              isDark ? 'text-gray-100' : 'text-gray-900'
            }`}>
              Study Resources
            </h1>
            <p className={`mt-2 ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Discover and share educational materials with the community
            </p>
          </div>
          <div className="flex items-center gap-3 mt-4 sm:mt-0">
            {/* View Mode Toggle */}
            <div className={`flex rounded-lg p-1 ${
              isDark ? 'bg-gray-700' : 'bg-gray-100'
            }`}>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                  viewMode === 'grid'
                    ? isDark
                      ? 'bg-gray-600 text-white'
                      : 'bg-white text-gray-900 shadow-sm'
                    : isDark
                      ? 'text-gray-400 hover:text-gray-200'
                      : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Grid
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                  viewMode === 'list'
                    ? isDark
                      ? 'bg-gray-600 text-white'
                      : 'bg-white text-gray-900 shadow-sm'
                    : isDark
                      ? 'text-gray-400 hover:text-gray-200'
                      : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                List
              </button>
            </div>
            
            <button
              onClick={() => setShowAddForm(true)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                isDark
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              <PlusIcon className="h-5 w-5" />
              Add Resource
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <ResourceFilters
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        filters={filters}
        onFilterChange={handleFilterChange}
        onSortChange={handleSortChange}
        resultCount={filteredResources.length}
      />

      {/* Content */}
      <div className="p-6">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <LoadingSpinner />
          </div>
        ) : filteredResources.length === 0 ? (
          <div className={`text-center py-12 ${
            isDark ? 'text-gray-400' : 'text-gray-500'
          }`}>
            <BookOpenIcon className="h-16 w-16 mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-medium mb-2">No resources found</h3>
            <p className="mb-6">
              {searchTerm || filters.subject !== 'All' || filters.type !== 'All'
                ? 'Try adjusting your search or filters'
                : 'Be the first to share a study resource!'
              }
            </p>
            {!searchTerm && filters.subject === 'All' && filters.type === 'All' && (
              <button
                onClick={() => setShowAddForm(true)}
                className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                  isDark
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                Add First Resource
              </button>
            )}
          </div>
        ) : (
          <div className={`${
            viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'
          }`}>
            {filteredResources.map((resource) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                onLike={handleLike}
                onSave={handleSave}
                onView={handleView}
                isLiking={actionLoading[`like_${resource.id}`] || false}
                isSaving={actionLoading[`save_${resource.id}`] || false}
              />
            ))}
          </div>
        )}
      </div>

      {/* Add Resource Modal */}
      <AddResourceForm
        isOpen={showAddForm}
        onClose={() => setShowAddForm(false)}
        onSubmit={handleAddResource}
      />
    </div>
  );
};

export default ResourcesPage;





