// Mock Resources Service
// In a real app, this would make API calls to your backend

const STORAGE_KEY = 'study-buddy-resources';
const SAVED_RESOURCES_KEY = 'study-buddy-saved-resources';
const LIKED_RESOURCES_KEY = 'study-buddy-liked-resources';

// Mock initial data
const initialResources = [
  {
    id: 1,
    title: "Complete Calculus Study Guide",
    subject: "Mathematics",
    type: "document",
    description: "Comprehensive guide covering derivatives, integrals, and limits with practice problems and solutions.",
    link: "https://example.com/calculus-guide.pdf",
    uploadedBy: "Dr. Sarah Johnson",
    uploadedAt: new Date('2024-01-15').toISOString(),
    downloadCount: 245,
    likes: 18,
    isLiked: false,
    isSaved: false
  },
  {
    id: 2,
    title: "Physics Formula Sheet",
    subject: "Physics",
    type: "document",
    description: "Essential physics formulas for mechanics, thermodynamics, and electromagnetism.",
    link: "https://example.com/physics-formulas.pdf",
    uploadedBy: "Prof. Michael Chen",
    uploadedAt: new Date('2024-01-20').toISOString(),
    downloadCount: 189,
    likes: 12,
    isLiked: true,
    isSaved: false
  },
  {
    id: 3,
    title: "Data Structures and Algorithms Cheat Sheet",
    subject: "Computer Science",
    type: "document",
    description: "Quick reference for common data structures, algorithms, and their time complexities.",
    link: "https://example.com/dsa-cheatsheet.pdf",
    uploadedBy: "Alex Rodriguez",
    uploadedAt: new Date('2024-01-25').toISOString(),
    downloadCount: 312,
    likes: 25,
    isLiked: false,
    isSaved: true
  },
  {
    id: 4,
    title: "Organic Chemistry Reaction Mechanisms",
    subject: "Chemistry",
    type: "video",
    description: "Detailed video explanations of common organic chemistry reaction mechanisms with examples.",
    link: "https://youtube.com/watch?v=example1",
    uploadedBy: "Dr. Emily Watson",
    uploadedAt: new Date('2024-02-01').toISOString(),
    downloadCount: 156,
    likes: 22,
    isLiked: true,
    isSaved: true
  },
  {
    id: 5,
    title: "Biology Cell Structure Interactive Guide",
    subject: "Biology",
    type: "interactive",
    description: "Interactive 3D model of cell structures with detailed explanations and quizzes.",
    link: "https://example.com/cell-structure",
    uploadedBy: "Dr. Lisa Park",
    uploadedAt: new Date('2024-02-05').toISOString(),
    downloadCount: 98,
    likes: 15,
    isLiked: false,
    isSaved: false
  },
  {
    id: 6,
    title: "English Literature Analysis Framework",
    subject: "English",
    type: "document",
    description: "Step-by-step framework for analyzing poetry, prose, and drama with examples.",
    link: "https://example.com/literature-analysis.pdf",
    uploadedBy: "Prof. James Wilson",
    uploadedAt: new Date('2024-02-10').toISOString(),
    downloadCount: 134,
    likes: 8,
    isLiked: false,
    isSaved: false
  },
  {
    id: 7,
    title: "Economics Supply and Demand Simulation",
    subject: "Economics",
    type: "interactive",
    description: "Interactive simulation to understand supply and demand curves with real-world scenarios.",
    link: "https://example.com/supply-demand-sim",
    uploadedBy: "Dr. Robert Kim",
    uploadedAt: new Date('2024-02-12').toISOString(),
    downloadCount: 87,
    likes: 11,
    isLiked: true,
    isSaved: false
  },
  {
    id: 8,
    title: "History Timeline Generator",
    subject: "History",
    type: "tool",
    description: "Create custom timelines for historical events with visual representations.",
    link: "https://example.com/history-timeline",
    uploadedBy: "Dr. Maria Garcia",
    uploadedAt: new Date('2024-02-15').toISOString(),
    downloadCount: 76,
    likes: 6,
    isLiked: false,
    isSaved: true
  }
];

// Initialize localStorage with mock data if empty
const initializeStorage = () => {
  if (!localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialResources));
  }
  if (!localStorage.getItem(SAVED_RESOURCES_KEY)) {
    localStorage.setItem(SAVED_RESOURCES_KEY, JSON.stringify([]));
  }
  if (!localStorage.getItem(LIKED_RESOURCES_KEY)) {
    localStorage.setItem(LIKED_RESOURCES_KEY, JSON.stringify([]));
  }
};

// Helper functions
const getResources = () => {
  initializeStorage();
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
};

const saveResources = (resources) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(resources));
};

const getSavedResources = () => {
  initializeStorage();
  return JSON.parse(localStorage.getItem(SAVED_RESOURCES_KEY) || '[]');
};

const saveSavedResources = (savedResources) => {
  localStorage.setItem(SAVED_RESOURCES_KEY, JSON.stringify(savedResources));
};

const getLikedResources = () => {
  initializeStorage();
  return JSON.parse(localStorage.getItem(LIKED_RESOURCES_KEY) || '[]');
};

const saveLikedResources = (likedResources) => {
  localStorage.setItem(LIKED_RESOURCES_KEY, JSON.stringify(likedResources));
};

// Service functions
export const resourcesService = {
  // Get all resources
  async getResources() {
    await new Promise(resolve => setTimeout(resolve, 300)); // Simulate API delay
    return getResources();
  },

  // Get resource by ID
  async getResource(resourceId) {
    await new Promise(resolve => setTimeout(resolve, 200));
    const resources = getResources();
    return resources.find(resource => resource.id === parseInt(resourceId));
  },

  // Add new resource
  async addResource(resourceData) {
    await new Promise(resolve => setTimeout(resolve, 500));
    const resources = getResources();
    const newResource = {
      id: Date.now(),
      ...resourceData,
      uploadedBy: "Current User", // In real app, get from auth context
      uploadedAt: new Date().toISOString(),
      downloadCount: 0,
      likes: 0,
      isLiked: false,
      isSaved: false
    };
    resources.unshift(newResource); // Add to beginning
    saveResources(resources);
    return newResource;
  },

  // Update resource
  async updateResource(resourceId, updates) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const resources = getResources();
    const index = resources.findIndex(r => r.id === parseInt(resourceId));
    if (index !== -1) {
      resources[index] = { ...resources[index], ...updates };
      saveResources(resources);
      return resources[index];
    }
    throw new Error('Resource not found');
  },

  // Delete resource
  async deleteResource(resourceId) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const resources = getResources();
    const filteredResources = resources.filter(r => r.id !== parseInt(resourceId));
    saveResources(filteredResources);
    return { success: true };
  },

  // Like/Unlike resource
  async toggleLike(resourceId) {
    await new Promise(resolve => setTimeout(resolve, 200));
    const resources = getResources();
    const resource = resources.find(r => r.id === parseInt(resourceId));
    if (resource) {
      resource.isLiked = !resource.isLiked;
      resource.likes += resource.isLiked ? 1 : -1;
      saveResources(resources);
      
      // Update liked resources list
      const likedResources = getLikedResources();
      if (resource.isLiked) {
        if (!likedResources.includes(resourceId)) {
          likedResources.push(resourceId);
        }
      } else {
        const index = likedResources.indexOf(resourceId);
        if (index > -1) {
          likedResources.splice(index, 1);
        }
      }
      saveLikedResources(likedResources);
      
      return { success: true, isLiked: resource.isLiked, likes: resource.likes };
    }
    throw new Error('Resource not found');
  },

  // Save/Unsave resource
  async toggleSave(resourceId) {
    await new Promise(resolve => setTimeout(resolve, 200));
    const resources = getResources();
    const resource = resources.find(r => r.id === parseInt(resourceId));
    if (resource) {
      resource.isSaved = !resource.isSaved;
      saveResources(resources);
      
      // Update saved resources list
      const savedResources = getSavedResources();
      if (resource.isSaved) {
        if (!savedResources.includes(resourceId)) {
          savedResources.push(resourceId);
        }
      } else {
        const index = savedResources.indexOf(resourceId);
        if (index > -1) {
          savedResources.splice(index, 1);
        }
      }
      saveSavedResources(savedResources);
      
      return { success: true, isSaved: resource.isSaved };
    }
    throw new Error('Resource not found');
  },

  // Get saved resources
  async getSavedResources() {
    await new Promise(resolve => setTimeout(resolve, 200));
    const resources = getResources();
    const savedResourceIds = getSavedResources();
    return resources.filter(r => savedResourceIds.includes(r.id));
  },

  // Get liked resources
  async getLikedResources() {
    await new Promise(resolve => setTimeout(resolve, 200));
    const resources = getResources();
    const likedResourceIds = getLikedResources();
    return resources.filter(r => likedResourceIds.includes(r.id));
  },

  // Search resources
  async searchResources(query, filters = {}) {
    await new Promise(resolve => setTimeout(resolve, 300));
    let resources = getResources();
    
    // Apply search query
    if (query) {
      const searchTerm = query.toLowerCase();
      resources = resources.filter(resource => 
        resource.title.toLowerCase().includes(searchTerm) ||
        resource.description.toLowerCase().includes(searchTerm) ||
        resource.subject.toLowerCase().includes(searchTerm) ||
        resource.uploadedBy.toLowerCase().includes(searchTerm)
      );
    }
    
    // Apply filters
    if (filters.subject && filters.subject !== 'All') {
      resources = resources.filter(r => r.subject === filters.subject);
    }
    
    if (filters.type && filters.type !== 'All') {
      resources = resources.filter(r => r.type === filters.type);
    }
    
    if (filters.sortBy) {
      switch (filters.sortBy) {
        case 'newest':
          resources.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));
          break;
        case 'oldest':
          resources.sort((a, b) => new Date(a.uploadedAt) - new Date(b.uploadedAt));
          break;
        case 'mostLiked':
          resources.sort((a, b) => b.likes - a.likes);
          break;
        case 'mostDownloaded':
          resources.sort((a, b) => b.downloadCount - a.downloadCount);
          break;
        case 'title':
          resources.sort((a, b) => a.title.localeCompare(b.title));
          break;
      }
    }
    
    return resources;
  }
};
