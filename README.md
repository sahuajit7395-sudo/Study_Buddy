# 🎓 Study Buddy - Collaborative Learning Platform

A modern, full-stack web application that connects students with study partners, facilitates group learning, and gamifies the educational experience.

## 🌟 Features

### 🔐 Authentication & User Management
- **Multi-method Authentication**: Email/password, Google OAuth, Facebook OAuth
- **User Profiles**: Comprehensive profiles with subjects, goals, and preferences
- **Email Verification**: Secure account activation
- **Password Recovery**: Secure password reset functionality

### 👥 Study Buddy Matching
- **AI-Powered Matching**: Smart algorithm based on subjects, availability, and study style
- **Compatibility Scoring**: Advanced matching system for optimal study partnerships
- **Buddy Requests**: Send and manage study buddy requests
- **Favorites System**: Save preferred study partners

### 📚 Study Groups & Sessions
- **Group Creation**: Create public or private study groups
- **Session Scheduling**: Plan and schedule study sessions with reminders
- **Video Integration**: WebRTC-powered video calls for virtual study sessions
- **Collaborative Tools**: Shared whiteboard, notes, and file sharing
- **Pomodoro Timer**: Built-in productivity timer

### 📖 Resource Library
- **File Upload**: Support for PDFs, documents, videos, and images
- **Resource Organization**: Tag and categorize study materials
- **AI Recommendations**: Smart suggestions based on subjects and goals
- **Download Tracking**: Monitor resource usage and popularity

### 📊 Progress Tracking & Analytics
- **Goal Setting**: Daily, weekly, and monthly study goals
- **Progress Visualization**: Charts and graphs for study analytics
- **Streak Tracking**: Daily study streak monitoring
- **Performance Metrics**: Detailed study statistics

### 🏆 Gamification System
- **Points System**: Earn points for various activities
- **Achievement Badges**: Unlock badges for milestones
- **Leaderboards**: Competitive rankings and challenges
- **Level Progression**: Level up based on study activities

### 🔔 Notifications & Communication
- **Real-time Notifications**: Socket.IO powered instant notifications
- **Study Reminders**: Automated session and goal reminders
- **In-app Messaging**: Chat with study buddies and groups
- **Email Notifications**: Important updates via email

## 🛠️ Technology Stack

### Frontend
- **React 18**: Modern UI library with hooks and context
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Smooth animations and transitions
- **React Router**: Client-side routing
- **Socket.IO Client**: Real-time communication
- **Chart.js**: Data visualization
- **React Query**: Server state management

### Backend
- **Node.js**: JavaScript runtime environment
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database with Mongoose ODM
- **Socket.IO**: Real-time bidirectional communication
- **JWT**: Secure authentication tokens
- **Bcrypt**: Password hashing
- **Multer**: File upload handling
- **Cloudinary**: Cloud-based file storage

### Development Tools
- **Concurrently**: Run multiple npm scripts
- **Nodemon**: Development server auto-restart
- **ESLint**: Code linting and formatting
- **Jest**: Testing framework

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/study-buddy-platform.git
   cd study-buddy-platform
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Environment Setup**
   ```bash
   # Copy environment files
   cp server/env.example server/.env
   
   # Edit server/.env with your configuration
   # Add MongoDB URI, JWT secret, email credentials, etc.
   ```

4. **Start the development servers**
   ```bash
   npm run dev
   ```

   This will start:
   - Frontend server on `http://localhost:3000`
   - Backend server on `http://localhost:5000`

### Environment Variables

Create a `.env` file in the server directory with the following variables:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/studybuddy
JWT_SECRET=your-super-secret-jwt-key
CLIENT_URL=http://localhost:3000
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

## 📁 Project Structure

```
study-buddy-platform/
├── client/                 # React frontend
│   ├── public/            # Static files
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── contexts/      # React contexts
│   │   ├── services/      # API service functions
│   │   ├── hooks/         # Custom React hooks
│   │   ├── utils/         # Utility functions
│   │   └── styles/        # CSS and styling
│   └── package.json
├── server/                # Node.js backend
│   ├── models/           # Database models
│   ├── routes/           # API routes
│   ├── middleware/       # Custom middleware
│   ├── controllers/      # Route controllers
│   ├── socket/           # Socket.IO handlers
│   ├── utils/            # Utility functions
│   └── package.json
├── cursors/              # Custom cursor system
├── package.json          # Root package.json
└── README.md
```

## 🎨 Custom Cursor System

The platform includes a unique custom cursor system with 4 different styles:

1. **Base Cursor**: Clean, minimal dot and ring design
2. **Animated Cursor**: Dynamic cursor with trailing particle effects
3. **Playful Cursor**: Fun pencil design with sparkles
4. **Gamification Cursor**: Achievement badge with floating points

### Using the Cursor System

```javascript
// Initialize cursor
window.studyBuddyCursor = new StudyBuddyCursor({
  type: 'gamification',  // 'base', 'animated', 'playful', 'gamification'
  enableTrail: true,
  enableSparkles: true,
  enablePoints: true
});

// Change cursor type
window.studyBuddyCursor.setType('playful');
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile
- `POST /api/auth/forgot-password` - Request password reset

### Study Groups
- `GET /api/study/groups` - Get study groups
- `POST /api/study/groups` - Create study group
- `GET /api/study/groups/:id` - Get specific group
- `PUT /api/study/groups/:id` - Update group
- `POST /api/study/groups/:id/join` - Join group

### Study Sessions
- `GET /api/study/sessions` - Get study sessions
- `POST /api/study/sessions` - Create study session
- `POST /api/study/sessions/:id/join` - Join session
- `POST /api/study/sessions/:id/leave` - Leave session

### Resources
- `GET /api/resources` - Get study resources
- `POST /api/resources` - Upload resource
- `GET /api/resources/:id` - Get specific resource
- `DELETE /api/resources/:id` - Delete resource

## 🎯 Key Features Implementation

### Study Buddy Matching Algorithm
```javascript
// AI-powered matching based on multiple factors
const calculateCompatibility = (user1, user2) => {
  let score = 0;
  
  // Subject overlap
  const commonSubjects = user1.subjects.filter(subj1 => 
    user2.subjects.some(subj2 => subj1.name === subj2.name)
  );
  score += commonSubjects.length * 20;
  
  // Availability overlap
  const availabilityMatch = checkAvailabilityOverlap(user1.availability, user2.availability);
  score += availabilityMatch * 15;
  
  // Study style compatibility
  if (user1.preferences.studyStyle === user2.preferences.studyStyle) {
    score += 25;
  }
  
  return Math.min(score, 100);
};
```

### Real-time Notifications
```javascript
// Socket.IO notification system
io.on('connection', (socket) => {
  socket.on('join-user-room', (userId) => {
    socket.join(`user-${userId}`);
  });
  
  socket.on('send-notification', (data) => {
    io.to(`user-${data.recipientId}`).emit('notification', {
      type: data.type,
      title: data.title,
      message: data.message,
      timestamp: new Date()
    });
  });
});
```

### Gamification System
```javascript
// Points and achievements
const awardPoints = (userId, activity, points) => {
  const user = await User.findById(userId);
  user.stats.points += points;
  user.stats.level = user.calculateLevel();
  
  // Check for new achievements
  await checkAchievements(user);
  
  await user.save();
};
```

## 🧪 Testing

```bash
# Run frontend tests
cd client && npm test

# Run backend tests
cd server && npm test

# Run all tests
npm run test
```

## 📦 Deployment

### Frontend Deployment (Vercel/Netlify)
```bash
cd client
npm run build
# Deploy the build folder
```

### Backend Deployment (Heroku/DigitalOcean)
```bash
cd server
# Configure environment variables
# Deploy using your preferred platform
```

### Environment Variables for Production
```env
NODE_ENV=production
MONGODB_URI=your-production-mongodb-uri
JWT_SECRET=your-production-jwt-secret
CLIENT_URL=https://your-frontend-domain.com
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Team** for the amazing frontend library
- **Express.js Team** for the robust backend framework
- **MongoDB** for the flexible database solution
- **Tailwind CSS** for the beautiful styling system
- **Framer Motion** for smooth animations

## 📞 Support

For support, email support@studybuddy.com or join our Discord community.

## 🗺️ Roadmap

### Phase 1 (Current)
- ✅ Basic authentication and user management
- ✅ Study group creation and management
- ✅ Custom cursor system
- ✅ Basic gamification

### Phase 2 (Next)
- 🔄 Video call integration (WebRTC)
- 🔄 Advanced matching algorithm
- 🔄 Mobile app (React Native)
- 🔄 AI-powered study recommendations

### Phase 3 (Future)
- 📅 Voice notes and transcription
- 📅 AR/VR study environments
- 📅 Blockchain-based certificates
- 📅 Integration with LMS platforms

---

**Made with ❤️ for students worldwide. Happy Learning! 🎓✨**