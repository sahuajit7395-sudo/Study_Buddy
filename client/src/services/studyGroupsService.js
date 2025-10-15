// Mock Study Groups Service
// In a real app, this would make API calls to your backend

const STORAGE_KEY = 'study-buddy-groups';
const MESSAGES_KEY = 'study-buddy-group-messages';
const RESOURCES_KEY = 'study-buddy-group-resources';

// Mock initial data
const initialGroups = [
  {
    id: 1,
    name: "Advanced Mathematics Study Group",
    subject: "Mathematics",
    description: "Deep dive into calculus, linear algebra, and differential equations. Perfect for advanced students.",
    visibility: "public",
    createdBy: "user_1",
    createdAt: new Date('2024-01-15').toISOString(),
    memberCount: 12,
    maxMembers: 20,
    tags: ["calculus", "linear-algebra", "advanced"],
    isJoined: false
  },
  {
    id: 2,
    name: "Physics Problem Solvers",
    subject: "Physics",
    description: "Weekly problem-solving sessions for physics enthusiasts. All levels welcome!",
    visibility: "public",
    createdBy: "user_2",
    createdAt: new Date('2024-01-20').toISOString(),
    memberCount: 8,
    maxMembers: 15,
    tags: ["mechanics", "thermodynamics", "problem-solving"],
    isJoined: true
  },
  {
    id: 3,
    name: "Computer Science Study Circle",
    subject: "Computer Science",
    description: "Data structures, algorithms, and coding practice. Let's code together!",
    visibility: "public",
    createdBy: "user_3",
    createdAt: new Date('2024-01-25').toISOString(),
    memberCount: 18,
    maxMembers: 25,
    tags: ["algorithms", "data-structures", "coding"],
    isJoined: false
  },
  {
    id: 4,
    name: "Biology Study Squad",
    subject: "Biology",
    description: "Exploring the wonders of life sciences. From molecular biology to ecology.",
    visibility: "public",
    createdBy: "user_4",
    createdAt: new Date('2024-02-01').toISOString(),
    memberCount: 6,
    maxMembers: 12,
    tags: ["molecular-biology", "ecology", "genetics"],
    isJoined: true
  },
  {
    id: 5,
    name: "Literature Discussion Group",
    subject: "English",
    description: "Deep discussions on classic and contemporary literature. Book lovers unite!",
    visibility: "private",
    createdBy: "user_5",
    createdAt: new Date('2024-02-05').toISOString(),
    memberCount: 10,
    maxMembers: 15,
    tags: ["literature", "discussion", "books"],
    isJoined: false
  }
];

const initialMessages = {
  1: [
    {
      id: 1,
      userId: "user_1",
      userName: "Alex Chen",
      message: "Welcome everyone! Let's start with calculus review.",
      timestamp: new Date('2024-01-15T10:00:00').toISOString(),
      type: "text"
    },
    {
      id: 2,
      userId: "user_2",
      userName: "Sarah Johnson",
      message: "Great! I have some questions about derivatives.",
      timestamp: new Date('2024-01-15T10:05:00').toISOString(),
      type: "text"
    }
  ],
  2: [
    {
      id: 1,
      userId: "user_2",
      userName: "Mike Rodriguez",
      message: "Today's physics problem is about momentum conservation.",
      timestamp: new Date('2024-01-20T14:00:00').toISOString(),
      type: "text"
    }
  ]
};

const initialResources = {
  1: [
    {
      id: 1,
      title: "Calculus Cheat Sheet",
      description: "Quick reference for derivatives and integrals",
      type: "document",
      url: "https://example.com/calculus-cheatsheet.pdf",
      uploadedBy: "user_1",
      uploadedAt: new Date('2024-01-15T09:00:00').toISOString()
    },
    {
      id: 2,
      title: "Linear Algebra Practice Problems",
      description: "50 practice problems with solutions",
      type: "document",
      url: "https://example.com/linear-algebra-problems.pdf",
      uploadedBy: "user_3",
      uploadedAt: new Date('2024-01-16T11:30:00').toISOString()
    }
  ],
  2: [
    {
      id: 1,
      title: "Physics Formula Sheet",
      description: "Essential formulas for mechanics and thermodynamics",
      type: "document",
      url: "https://example.com/physics-formulas.pdf",
      uploadedBy: "user_2",
      uploadedAt: new Date('2024-01-20T13:45:00').toISOString()
    }
  ]
};

// Initialize localStorage with mock data if empty
const initializeStorage = () => {
  if (!localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialGroups));
  }
  if (!localStorage.getItem(MESSAGES_KEY)) {
    localStorage.setItem(MESSAGES_KEY, JSON.stringify(initialMessages));
  }
  if (!localStorage.getItem(RESOURCES_KEY)) {
    localStorage.setItem(RESOURCES_KEY, JSON.stringify(initialResources));
  }
};

// Helper functions
const getGroups = () => {
  initializeStorage();
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
};

const saveGroups = (groups) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(groups));
};

const getMessages = () => {
  initializeStorage();
  return JSON.parse(localStorage.getItem(MESSAGES_KEY) || '{}');
};

const saveMessages = (messages) => {
  localStorage.setItem(MESSAGES_KEY, JSON.stringify(messages));
};

const getResources = () => {
  initializeStorage();
  return JSON.parse(localStorage.getItem(RESOURCES_KEY) || '{}');
};

const saveResources = (resources) => {
  localStorage.setItem(RESOURCES_KEY, JSON.stringify(resources));
};

// Service functions
export const studyGroupsService = {
  // Get all groups
  async getGroups() {
    await new Promise(resolve => setTimeout(resolve, 300)); // Simulate API delay
    return getGroups();
  },

  // Get group by ID
  async getGroup(groupId) {
    await new Promise(resolve => setTimeout(resolve, 200));
    const groups = getGroups();
    return groups.find(group => group.id === parseInt(groupId));
  },

  // Create new group
  async createGroup(groupData) {
    await new Promise(resolve => setTimeout(resolve, 500));
    const groups = getGroups();
    const newGroup = {
      id: Date.now(),
      ...groupData,
      createdBy: "current_user", // In real app, get from auth context
      createdAt: new Date().toISOString(),
      memberCount: 1,
      isJoined: true
    };
    groups.push(newGroup);
    saveGroups(groups);
    return newGroup;
  },

  // Join group
  async joinGroup(groupId) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const groups = getGroups();
    const group = groups.find(g => g.id === parseInt(groupId));
    if (group && group.memberCount < group.maxMembers) {
      group.memberCount += 1;
      group.isJoined = true;
      saveGroups(groups);
      return { success: true };
    }
    return { success: false, error: "Group is full or not found" };
  },

  // Leave group
  async leaveGroup(groupId) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const groups = getGroups();
    const group = groups.find(g => g.id === parseInt(groupId));
    if (group) {
      group.memberCount = Math.max(0, group.memberCount - 1);
      group.isJoined = false;
      saveGroups(groups);
      return { success: true };
    }
    return { success: false, error: "Group not found" };
  },

  // Get group messages
  async getGroupMessages(groupId) {
    await new Promise(resolve => setTimeout(resolve, 200));
    const messages = getMessages();
    return messages[groupId] || [];
  },

  // Send message to group
  async sendMessage(groupId, messageData) {
    await new Promise(resolve => setTimeout(resolve, 200));
    const messages = getMessages();
    if (!messages[groupId]) {
      messages[groupId] = [];
    }
    const newMessage = {
      id: Date.now(),
      ...messageData,
      timestamp: new Date().toISOString()
    };
    messages[groupId].push(newMessage);
    saveMessages(messages);
    return newMessage;
  },

  // Get group resources
  async getGroupResources(groupId) {
    await new Promise(resolve => setTimeout(resolve, 200));
    const resources = getResources();
    return resources[groupId] || [];
  },

  // Add resource to group
  async addResource(groupId, resourceData) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const resources = getResources();
    if (!resources[groupId]) {
      resources[groupId] = [];
    }
    const newResource = {
      id: Date.now(),
      ...resourceData,
      uploadedBy: "current_user", // In real app, get from auth context
      uploadedAt: new Date().toISOString()
    };
    resources[groupId].push(newResource);
    saveResources(resources);
    return newResource;
  },

  // Delete resource
  async deleteResource(groupId, resourceId) {
    await new Promise(resolve => setTimeout(resolve, 200));
    const resources = getResources();
    if (resources[groupId]) {
      resources[groupId] = resources[groupId].filter(r => r.id !== parseInt(resourceId));
      saveResources(resources);
      return { success: true };
    }
    return { success: false, error: "Resource not found" };
  }
};
