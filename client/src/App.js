import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { SocketProvider } from './contexts/SocketContext';
import { ThemeProvider } from './contexts/ThemeContext';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import ProfilePage from './pages/ProfilePage';
import FindBuddies from './pages/FindBuddies';
import StudyGroups from './pages/StudyGroups';
import GroupDetail from './pages/GroupDetail';
import StudySession from './pages/StudySession';
import ResourcesPage from './pages/ResourcesPage';
import ProgressPage from './pages/ProgressPage';
import AchievementsPage from './pages/AchievementsPage';
import SettingsPage from './pages/SettingsPage';

// Components
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import LoadingSpinner from './components/LoadingSpinner';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <SocketProvider>
          <div className="App min-h-screen bg-gray-50">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              
              {/* Protected Routes */}
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <div className="flex">
                    <Sidebar />
                    <div className="flex-1 ml-64">
                      <Navbar />
                      <Dashboard />
                    </div>
                  </div>
                </ProtectedRoute>
              } />
              
              <Route path="/profile" element={
                <ProtectedRoute>
                  <div className="flex">
                    <Sidebar />
                    <div className="flex-1 ml-64">
                      <Navbar />
                      <ProfilePage />
                    </div>
                  </div>
                </ProtectedRoute>
              } />
              
              <Route path="/find-buddies" element={
                <ProtectedRoute>
                  <div className="flex">
                    <Sidebar />
                    <div className="flex-1 ml-64">
                      <Navbar />
                      <FindBuddies />
                    </div>
                  </div>
                </ProtectedRoute>
              } />
              
              <Route path="/study-groups" element={
                <ProtectedRoute>
                  <div className="flex">
                    <Sidebar />
                    <div className="flex-1 ml-64">
                      <Navbar />
                      <StudyGroups />
                    </div>
                  </div>
                </ProtectedRoute>
              } />
              
              <Route path="/study-groups/:groupId" element={
                <ProtectedRoute>
                  <div className="flex">
                    <Sidebar />
                    <div className="flex-1 ml-64">
                      <Navbar />
                      <GroupDetail />
                    </div>
                  </div>
                </ProtectedRoute>
              } />
              
              <Route path="/study-session/:sessionId" element={
                <ProtectedRoute>
                  <StudySession />
                </ProtectedRoute>
              } />
              
              <Route path="/resources" element={
                <ProtectedRoute>
                  <div className="flex">
                    <Sidebar />
                    <div className="flex-1 ml-64">
                      <Navbar />
                      <ResourcesPage />
                    </div>
                  </div>
                </ProtectedRoute>
              } />
              
              <Route path="/progress" element={
                <ProtectedRoute>
                  <div className="flex">
                    <Sidebar />
                    <div className="flex-1 ml-64">
                      <Navbar />
                      <ProgressPage />
                    </div>
                  </div>
                </ProtectedRoute>
              } />
              
              <Route path="/achievements" element={
                <ProtectedRoute>
                  <div className="flex">
                    <Sidebar />
                    <div className="flex-1 ml-64">
                      <Navbar />
                      <AchievementsPage />
                    </div>
                  </div>
                </ProtectedRoute>
              } />
              
              <Route path="/settings" element={
                <ProtectedRoute>
                  <div className="flex">
                    <Sidebar />
                    <div className="flex-1 ml-64">
                      <Navbar />
                      <SettingsPage />
                    </div>
                  </div>
                </ProtectedRoute>
              } />
            </Routes>
          </div>
        </SocketProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;



