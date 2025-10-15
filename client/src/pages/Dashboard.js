import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CalendarIcon,
  ClockIcon,
  UserGroupIcon,
  ChartBarIcon,
  TrophyIcon,
  FireIcon,
  AcademicCapIcon,
  PlusIcon,
  ArrowRightIcon,
  StarIcon
} from '@heroicons/react/24/outline';

const Dashboard = () => {
  const [greeting, setGreeting] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting('Good Morning');
    } else if (hour < 17) {
      setGreeting('Good Afternoon');
    } else {
      setGreeting('Good Evening');
    }

    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const upcomingSessions = [
    {
      id: 1,
      title: 'Advanced Calculus Study Group',
      time: '2:00 PM - 4:00 PM',
      date: 'Today',
      participants: 8,
      subject: 'Mathematics',
      type: 'group'
    },
    {
      id: 2,
      title: 'Chemistry Lab Discussion',
      time: '6:00 PM - 7:30 PM',
      date: 'Tomorrow',
      participants: 4,
      subject: 'Chemistry',
      type: 'session'
    },
    {
      id: 3,
      title: 'Physics Problem Solving',
      time: '10:00 AM - 12:00 PM',
      date: 'Friday',
      participants: 6,
      subject: 'Physics',
      type: 'group'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'achievement',
      title: 'Math Genius Badge Earned!',
      description: 'Completed 50 math problems correctly',
      time: '2 hours ago',
      icon: TrophyIcon,
      color: 'text-yellow-500'
    },
    {
      id: 2,
      type: 'study',
      title: 'Study Session Completed',
      description: 'Advanced Calculus with Priya Sharma',
      time: '4 hours ago',
      icon: AcademicCapIcon,
      color: 'text-green-500'
    },
    {
      id: 3,
      type: 'group',
      title: 'Joined New Study Group',
      description: 'Physics Study Group - Quantum Mechanics',
      time: '1 day ago',
      icon: UserGroupIcon,
      color: 'text-blue-500'
    }
  ];

  const stats = [
    {
      title: 'Study Hours Today',
      value: '2h 30m',
      change: '+15%',
      changeType: 'positive',
      icon: ClockIcon,
      color: 'bg-blue-500'
    },
    {
      title: 'Active Study Groups',
      value: '5',
      change: '+2',
      changeType: 'positive',
      icon: UserGroupIcon,
      color: 'bg-green-500'
    },
    {
      title: 'Points Earned',
      value: '1,250',
      change: '+150',
      changeType: 'positive',
      icon: TrophyIcon,
      color: 'bg-yellow-500'
    },
    {
      title: 'Study Streak',
      value: '12 days',
      change: '+1',
      changeType: 'positive',
      icon: FireIcon,
      color: 'bg-red-500'
    }
  ];

  const quickActions = [
    {
      title: 'Find Study Buddy',
      description: 'Connect with students studying similar subjects',
      icon: UserGroupIcon,
      href: '/find-buddies',
      color: 'bg-indigo-500'
    },
    {
      title: 'Join Study Group',
      description: 'Participate in collaborative learning sessions',
      icon: AcademicCapIcon,
      href: '/study-groups',
      color: 'bg-purple-500'
    },
    {
      title: 'Upload Resources',
      description: 'Share notes, PDFs, and study materials',
      icon: ChartBarIcon,
      href: '/resources',
      color: 'bg-green-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {greeting}, Rahul! 👋
          </h1>
          <p className="text-gray-600">
            {currentTime.toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })} • {currentTime.toLocaleTimeString()}
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
              className="card"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className={`text-sm ${stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.change} from yesterday
                  </p>
                </div>
                <div className={`p-3 rounded-full ${stat.color}`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upcoming Sessions */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Upcoming Study Sessions</h2>
                <Link to="/study-groups" className="text-indigo-600 hover:text-indigo-500 text-sm font-medium">
                  View all
                </Link>
              </div>
              <div className="space-y-4">
                {upcomingSessions.map((session, index) => (
                  <motion.div
                    key={session.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-full ${session.type === 'group' ? 'bg-purple-100' : 'bg-blue-100'}`}>
                        {session.type === 'group' ? (
                          <UserGroupIcon className="h-5 w-5 text-purple-600" />
                        ) : (
                          <AcademicCapIcon className="h-5 w-5 text-blue-600" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{session.title}</h3>
                        <p className="text-sm text-gray-600">{session.subject}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span className="flex items-center">
                            <CalendarIcon className="h-4 w-4 mr-1" />
                            {session.date}
                          </span>
                          <span className="flex items-center">
                            <ClockIcon className="h-4 w-4 mr-1" />
                            {session.time}
                          </span>
                          <span className="flex items-center">
                            <UserGroupIcon className="h-4 w-4 mr-1" />
                            {session.participants} members
                          </span>
                        </div>
                      </div>
                    </div>
                    <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                      <ArrowRightIcon className="h-5 w-5" />
                    </button>
                  </motion.div>
                ))}
              </div>
              <div className="mt-6">
                <Link to="/study-groups" className="btn-primary w-full flex items-center justify-center">
                  <PlusIcon className="h-5 w-5 mr-2" />
                  Schedule New Session
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Recent Activities */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
                <Link to="/progress" className="text-indigo-600 hover:text-indigo-500 text-sm font-medium">
                  View all
                </Link>
              </div>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                    className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <div className={`p-2 rounded-full bg-gray-100`}>
                      <activity.icon className={`h-4 w-4 ${activity.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                      <p className="text-sm text-gray-600">{activity.description}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-6"
            >
              <div className="card">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
                <div className="space-y-3">
                  {quickActions.map((action, index) => (
                    <motion.div
                      key={action.title}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                    >
                      <Link
                        to={action.href}
                        className="flex items-center p-3 hover:bg-gray-50 rounded-lg transition-colors group"
                      >
                        <div className={`p-2 rounded-full ${action.color} mr-3`}>
                          <action.icon className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-sm font-medium text-gray-900 group-hover:text-indigo-600">
                            {action.title}
                          </h3>
                          <p className="text-xs text-gray-600">{action.description}</p>
                        </div>
                        <ArrowRightIcon className="h-4 w-4 text-gray-400 group-hover:text-indigo-500" />
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;



