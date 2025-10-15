const mongoose = require('mongoose');

const studyGroupSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Group name is required'],
    trim: true,
    maxlength: [100, 'Group name cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Group description is required'],
    maxlength: [1000, 'Description cannot be more than 1000 characters']
  },
  subject: {
    type: String,
    required: [true, 'Subject is required']
  },
  level: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    required: true
  },
  creator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  members: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    joinedAt: {
      type: Date,
      default: Date.now
    },
    role: {
      type: String,
      enum: ['member', 'moderator', 'admin'],
      default: 'member'
    },
    isActive: {
      type: Boolean,
      default: true
    }
  }],
  maxMembers: {
    type: Number,
    default: 10,
    min: [2, 'Group must have at least 2 members'],
    max: [50, 'Group cannot have more than 50 members']
  },
  isPublic: {
    type: Boolean,
    default: true
  },
  tags: [{
    type: String,
    trim: true
  }],
  schedule: {
    recurring: {
      type: Boolean,
      default: false
    },
    frequency: {
      type: String,
      enum: ['daily', 'weekly', 'bi-weekly', 'monthly'],
      default: 'weekly'
    },
    days: [{
      type: String,
      enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
    }],
    time: {
      start: String,
      end: String,
      timezone: String
    }
  },
  settings: {
    allowInvites: {
      type: Boolean,
      default: true
    },
    requireApproval: {
      type: Boolean,
      default: false
    },
    allowGuestSpeakers: {
      type: Boolean,
      default: false
    }
  },
  stats: {
    totalSessions: {
      type: Number,
      default: 0
    },
    totalStudyHours: {
      type: Number,
      default: 0
    },
    averageRating: {
      type: Number,
      default: 0
    },
    memberCount: {
      type: Number,
      default: 1
    }
  },
  resources: [{
    title: {
      type: String,
      required: true
    },
    description: String,
    type: {
      type: String,
      enum: ['document', 'video', 'link', 'note'],
      required: true
    },
    url: String,
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    uploadedAt: {
      type: Date,
      default: Date.now
    },
    downloads: {
      type: Number,
      default: 0
    }
  }],
  announcements: [{
    title: {
      type: String,
      required: true
    },
    content: {
      type: String,
      required: true
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    },
    isPinned: {
      type: Boolean,
      default: false
    }
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  archivedAt: Date
}, {
  timestamps: true
});

// Virtual for current member count
studyGroupSchema.virtual('currentMemberCount').get(function() {
  return this.members.filter(member => member.isActive).length;
});

// Check if user is member
studyGroupSchema.methods.isMember = function(userId) {
  return this.members.some(member => 
    member.user.toString() === userId.toString() && member.isActive
  );
};

// Add member to group
studyGroupSchema.methods.addMember = function(userId, role = 'member') {
  if (this.currentMemberCount >= this.maxMembers) {
    throw new Error('Group is at maximum capacity');
  }
  
  if (this.isMember(userId)) {
    throw new Error('User is already a member');
  }
  
  this.members.push({
    user: userId,
    role: role,
    joinedAt: new Date(),
    isActive: true
  });
  
  this.stats.memberCount = this.currentMemberCount;
};

// Remove member from group
studyGroupSchema.methods.removeMember = function(userId) {
  const memberIndex = this.members.findIndex(
    member => member.user.toString() === userId.toString()
  );
  
  if (memberIndex === -1) {
    throw new Error('User is not a member of this group');
  }
  
  this.members[memberIndex].isActive = false;
  this.stats.memberCount = this.currentMemberCount;
};

// Check if user has permission
studyGroupSchema.methods.hasPermission = function(userId, permission) {
  const member = this.members.find(
    member => member.user.toString() === userId.toString() && member.isActive
  );
  
  if (!member) return false;
  
  switch (permission) {
    case 'admin':
      return member.role === 'admin';
    case 'moderate':
      return ['admin', 'moderator'].includes(member.role);
    case 'member':
      return true;
    default:
      return false;
  }
};

// Update group stats
studyGroupSchema.methods.updateStats = function() {
  this.stats.memberCount = this.currentMemberCount;
};

// Add resource
studyGroupSchema.methods.addResource = function(resourceData, userId) {
  if (!this.isMember(userId)) {
    throw new Error('Only members can add resources');
  }
  
  this.resources.push({
    ...resourceData,
    uploadedBy: userId,
    uploadedAt: new Date()
  });
};

// Add announcement
studyGroupSchema.methods.addAnnouncement = function(announcementData, userId) {
  if (!this.hasPermission(userId, 'moderate')) {
    throw new Error('Only moderators and admins can create announcements');
  }
  
  this.announcements.push({
    ...announcementData,
    author: userId,
    createdAt: new Date()
  });
};

// Get group summary for public view
studyGroupSchema.methods.getPublicSummary = function() {
  return {
    id: this._id,
    name: this.name,
    description: this.description,
    subject: this.subject,
    level: this.level,
    creator: this.creator,
    memberCount: this.currentMemberCount,
    maxMembers: this.maxMembers,
    isPublic: this.isPublic,
    tags: this.tags,
    schedule: this.schedule,
    stats: {
      totalSessions: this.stats.totalSessions,
      totalStudyHours: this.stats.totalStudyHours,
      averageRating: this.stats.averageRating
    },
    createdAt: this.createdAt
  };
};

// Pre-save middleware to update stats
studyGroupSchema.pre('save', function(next) {
  this.stats.memberCount = this.currentMemberCount;
  next();
});

// Indexes for better query performance
studyGroupSchema.index({ subject: 1, level: 1 });
studyGroupSchema.index({ 'members.user': 1 });
studyGroupSchema.index({ creator: 1 });
studyGroupSchema.index({ isPublic: 1, isActive: 1 });
studyGroupSchema.index({ tags: 1 });
studyGroupSchema.index({ createdAt: -1 });

module.exports = mongoose.model('StudyGroup', studyGroupSchema);



