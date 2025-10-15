import React, { useEffect, useMemo, useState } from 'react';
import { studyService } from '../services/studyService';
import { getSuggestedBuddies } from '../services/studyService';
import LoadingSpinner from '../components/LoadingSpinner';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { useSocket } from '../contexts/SocketContext';
import toast from 'react-hot-toast';

// Dropdown options
const SUBJECT_OPTIONS = [
  'All',
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Computer Science',
  'History',
  'Literature'
];

const LEVEL_OPTIONS = ['All', 'Beginner', 'Intermediate', 'Advanced'];

const AVAILABILITY_OPTIONS = ['All', 'Weekdays', 'Weekends', 'Evenings', 'Mornings'];

const FindBuddies = () => {
  const { isDark } = useTheme();
  const { user } = useAuth();
  const { socket, connected } = useSocket(); // reserved for future real-time updates

  const [loading, setLoading] = useState(true);
  const [buddies, setBuddies] = useState([]);
  const [search, setSearch] = useState('');
  const [subject, setSubject] = useState('All');
  const [level, setLevel] = useState('All');
  const [availability, setAvailability] = useState('All');
  const [sentRequests, setSentRequests] = useState(() => new Set());
  const [recentlyAddedId, setRecentlyAddedId] = useState(null);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        setLoading(true);
        console.log('Loading buddies...');
        // Use named mock export for immediate results
        const data = await getSuggestedBuddies();
        console.log('Loaded data:', data);
        if (mounted) setBuddies(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Failed to load suggested buddies', err);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, []);

  const filteredBuddies = useMemo(() => {
    const q = search.trim().toLowerCase();
    return buddies.filter((b) => {
      const matchesSearch = !q ||
        b.name.toLowerCase().includes(q) ||
        (b.subject || '').toLowerCase().includes(q) ||
        (b.tagline || '').toLowerCase().includes(q);
      const matchesSubject = subject === 'All' || b.subject === subject;
      const matchesLevel = level === 'All' || b.level === level;
      const matchesAvailability = availability === 'All' || b.availability === availability;
      return matchesSearch && matchesSubject && matchesLevel && matchesAvailability;
    });
  }, [buddies, search, subject, level, availability]);

  const handleAddBuddy = (buddyId) => {
    setSentRequests((prev) => new Set(prev).add(buddyId));
    setRecentlyAddedId(buddyId);
    toast.success('Request sent!', { id: `buddy-${buddyId}` });
    // Future: emit real event
    if (socket && connected) {
      try {
        socket.emit('buddy-request', { toUserId: buddyId, fromUserId: user?.id });
      } catch {
        // ignore socket errors in mock mode
      }
    }
    setTimeout(() => setRecentlyAddedId((curr) => (curr === buddyId ? null : curr)), 1200);
  };

  const handleMessage = (buddyId) => {
    toast('Opening chat...', { icon: '💬' });
    // Placeholder hook for future navigation to chat
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-6 text-gray-900 dark:text-gray-100">
        Find Study Buddies
      </h1>
      
      {/* Debug info */}
      <div className="mb-4 p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
        <p className="text-sm">Debug: Loading: {loading ? 'true' : 'false'}</p>
        <p className="text-sm">Buddies count: {buddies.length}</p>
        <p className="text-sm">Filtered count: {filteredBuddies.length}</p>
        <p className="text-sm">Search: "{search}"</p>
      </div>

      {/* Controls */}
      <div className="mb-6 grid grid-cols-1 md:grid-cols-5 gap-3">
        <div className="md:col-span-2">
          <div className="relative">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by subject or name…"
              className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-3 text-gray-800 dark:text-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-400">⌕</div>
          </div>
        </div>

        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-3 text-gray-800 dark:text-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {SUBJECT_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>

        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-3 text-gray-800 dark:text-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {LEVEL_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>

        <select
          value={availability}
          onChange={(e) => setAvailability(e.target.value)}
          className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-3 text-gray-800 dark:text-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {AVAILABILITY_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="py-10 flex items-center justify-center">
          <LoadingSpinner />
        </div>
      ) : filteredBuddies.length === 0 ? (
        <div className="py-10 text-center text-gray-500 dark:text-gray-400">No buddies match your filters.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5">
          {filteredBuddies.map((b) => {
            const alreadyRequested = sentRequests.has(b.id) || b.isBuddy;
            const showGlow = recentlyAddedId === b.id;
            return (
              <div
                key={b.id}
                className={[
                  'relative group rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 shadow-sm transition-transform duration-200 ease-out',
                  'hover:-translate-y-0.5 hover:shadow-xl',
                  showGlow ? 'ring-2 ring-indigo-500/70 shadow-indigo-500/20' : '',
                ].join(' ')}
              >
                {/* Sparkle when added */}
                {showGlow && (
                  <div className="pointer-events-none absolute -top-2 -right-2 h-8 w-8 rounded-full bg-indigo-500/30 blur-md" />
                )}

                <div className="flex items-center gap-4">
                  <img
                    src={b.avatar}
                    alt={b.name}
                    className="h-14 w-14 rounded-full object-cover ring-2 ring-transparent group-hover:ring-indigo-400/40 transition"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="truncate text-lg font-semibold text-gray-900 dark:text-gray-100">{b.name}</h3>
                      <span className="inline-flex items-center rounded-full bg-indigo-50 dark:bg-indigo-900/40 px-2 py-0.5 text-xs font-medium text-indigo-700 dark:text-indigo-200">
                        {b.level}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{b.subject} • {b.availability}</p>
                  </div>
                </div>

                <p className="mt-3 line-clamp-2 text-sm text-gray-600 dark:text-gray-300">{b.tagline}</p>

                <div className="mt-4 flex items-center justify-between">
                  {alreadyRequested ? (
                    <button
                      onClick={() => handleMessage(b.id)}
                      className="inline-flex items-center justify-center rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 text-sm font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      Message
                    </button>
                  ) : (
                    <button
                      onClick={() => handleAddBuddy(b.id)}
                      className="inline-flex items-center justify-center rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 text-sm font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
                    >
                      Add Buddy
                    </button>
                  )}

                  <div className="text-xs text-gray-400 dark:text-gray-500">{b.matches || Math.floor(Math.random() * 21) + 75}% match</div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default FindBuddies;





