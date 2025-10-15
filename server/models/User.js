const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [50, 'Name cannot be more than 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false
  },
  avatar: {
    type: String,
    default: ''
  },
  bio: {
    type: String,
    maxlength: [500, 'Bio cannot be more than 500 characters'],
    default: ''
  },
  subjects: [{
    name: {
      type: String,
      required: true
    },
    level: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'beginner'
    },
    proficiency: {
      type: Number,
      min: 1,
      max: 10,
      default: 5
    }
  }],
  studyGoals: [{
    title: {
      type: String,
      required: true
    },
    description: String,
    targetDate: Date,
    completed: {
      type: Boolean,
      default: false
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  availability: {
    timezone: {
      type: String,
      default: 'UTC'
    },
    schedule: [{
      day: {
        type: String,
        enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
      },
      startTime: String,
      endTime: String,
      available: {
        type: Boolean,
        default: true
      }
    }]
  },
  preferences: {
    studyStyle: {
      type: String,
      enum: ['quiet', 'collaborative', 'mixed'],
      default: 'mixed'
    },
    groupSize: {
      type: String,
      enum: ['small', 'medium', 'large', 'any'],
      default: 'any'
    },
    notifications: {
      email: {
        type: Boolean,
        default: true
      },
      push: {
        type: Boolean,
        default: true
      },
      studyReminders: {
        type: Boolean,
        default: true
      },
      buddyRequests: {
        type: Boolean,
        default: true
      }
    }
  },
  stats: {
    studyHours: {
      type: Number,
      default: 0
    },
    sessionsCompleted: {
      type: Number,
      default: 0
    },
    points: {
      type: Number,
      default: 0
    },
    level: {
      type: Number,
      default: 1
    },
    streak: {
      current: {
        type: Number,
        default: 0
      },
      longest: {
        type: Number,
        default: 0
      },
      lastStudyDate: Date
    }
  },
  achievements: [{
    badge: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Achievement'
    },
    earnedAt: {
      type: Date,
      default: Date.now
    }
  }],
  isVerified: {
    type: Boolean,
    default: false
  },
  verificationToken: String,
  resetPasswordToken: String,
  resetPasswordExpire: Date,
  lastLogin: Date,
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Generate JWT token
userSchema.methods.generateAuthToken = function() {
  return jwt.sign(
    { id: this._id, email: this.email },
    process.env.JWT_SECRET || 'your-secret-key',
    { expiresIn: process.env.JWT_EXPIRE || '30d' }
  );
};

// Calculate user level based on points
userSchema.methods.calculateLevel = function() {
  const points = this.stats.points;
  return Math.floor(points / 100) + 1;
};

// Update study streak
userSchema.methods.updateStreak = function() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const lastStudyDate = this.stats.streak.lastStudyDate;
  if (lastStudyDate) {
    const lastStudy = new Date(lastStudyDate);
    lastStudy.setHours(0, 0, 0, 0);
    
    const daysDiff = Math.floor((today - lastStudy) / (1000 * 60 * 60 * 24));
    
    if (daysDiff === 1) {
      // Consecutive day
      this.stats.streak.current += 1;
    } else if (daysDiff > 1) {
      // Streak broken
      this.stats.streak.current = 1;
    }
    // If daysDiff === 0, already studied today, no change needed
  } else {
    // First time studying
    this.stats.streak.current = 1;
  }
  
  this.stats.streak.lastStudyDate = today;
  
  if (this.stats.streak.current > this.stats.streak.longest) {
    this.stats.streak.longest = this.stats.streak.current;
  }
};

// Add points
userSchema.methods.addPoints = function(points, reason) {
  this.stats.points += points;
  this.stats.level = this.calculateLevel();
  
  // Log the point addition
  console.log(`User ${this.name} earned ${points} points for ${reason}`);
};

// Get public profile (without sensitive data)
userSchema.methods.getPublicProfile = function() {
  return {
    id: this._id,
    name: this.name,
    email: this.email,
    avatar: this.avatar,
    bio: this.bio,
    subjects: this.subjects,
    studyGoals: this.studyGoals,
    availability: this.availability,
    preferences: this.preferences,
    stats: {
      studyHours: this.stats.studyHours,
      sessionsCompleted: this.stats.sessionsCompleted,
      points: this.stats.points,
      level: this.stats.level,
      streak: this.stats.streak
    },
    achievements: this.achievements,
    createdAt: this.createdAt
  };
};

// Index for better query performance
userSchema.index({ email: 1 });
userSchema.index({ 'subjects.name': 1 });
userSchema.index({ 'availability.schedule.day': 1 });
userSchema.index({ 'stats.points': -1 });
userSchema.index({ 'stats.streak.current': -1 });

module.exports = mongoose.model('User', userSchema);



