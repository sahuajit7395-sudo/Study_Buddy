import React, { createContext, useContext, useEffect, useState } from 'react';
import io from 'socket.io-client';
import { useAuth } from './AuthContext';

const SocketContext = createContext();

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [connected, setConnected] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated && user) {
      const newSocket = io(process.env.REACT_APP_API_URL || 'http://localhost:5000', {
        auth: {
          token: localStorage.getItem('token')
        }
      });

      newSocket.on('connect', () => {
        console.log('Connected to server');
        setConnected(true);
      });

      newSocket.on('disconnect', () => {
        console.log('Disconnected from server');
        setConnected(false);
      });

      newSocket.on('notification', (notification) => {
        setNotifications(prev => [notification, ...prev]);
      });

      newSocket.on('study-session-invite', (data) => {
        setNotifications(prev => [{
          id: Date.now(),
          type: 'study-invite',
          title: 'Study Session Invitation',
          message: `${data.fromUser.name} invited you to a study session`,
          data,
          timestamp: new Date()
        }, ...prev]);
      });

      newSocket.on('buddy-request', (data) => {
        setNotifications(prev => [{
          id: Date.now(),
          type: 'buddy-request',
          title: 'New Buddy Request',
          message: `${data.fromUser.name} wants to be your study buddy`,
          data,
          timestamp: new Date()
        }, ...prev]);
      });

      newSocket.on('group-message', (data) => {
        setNotifications(prev => [{
          id: Date.now(),
          type: 'group-message',
          title: 'New Group Message',
          message: `${data.fromUser.name} sent a message in ${data.groupName}`,
          data,
          timestamp: new Date()
        }, ...prev]);
      });

      setSocket(newSocket);

      return () => {
        newSocket.close();
      };
    }
  }, [isAuthenticated, user]);

  const joinStudySession = (sessionId) => {
    if (socket) {
      socket.emit('join-study-session', sessionId);
    }
  };

  const leaveStudySession = (sessionId) => {
    if (socket) {
      socket.emit('leave-study-session', sessionId);
    }
  };

  const sendStudySessionMessage = (sessionId, message) => {
    if (socket) {
      socket.emit('study-session-message', {
        sessionId,
        message,
        userId: user?.id
      });
    }
  };

  const joinGroup = (groupId) => {
    if (socket) {
      socket.emit('join-group', groupId);
    }
  };

  const leaveGroup = (groupId) => {
    if (socket) {
      socket.emit('leave-group', groupId);
    }
  };

  const sendGroupMessage = (groupId, message) => {
    if (socket) {
      socket.emit('group-message', {
        groupId,
        message,
        userId: user?.id
      });
    }
  };

  const markNotificationAsRead = (notificationId) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const value = {
    socket,
    connected,
    notifications,
    joinStudySession,
    leaveStudySession,
    sendStudySessionMessage,
    joinGroup,
    leaveGroup,
    sendGroupMessage,
    markNotificationAsRead,
    clearAllNotifications
  };

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  );
};



