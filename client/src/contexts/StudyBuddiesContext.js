import React, { createContext, useContext, useMemo, useState } from 'react';

// Mocked data. Replace with API calls later.
const initialBuddies = [
  { id: 'b1', name: 'Priya Sharma', subjects: ['Math', 'DSA'], level: 'advanced', compatible: 92 },
  { id: 'b2', name: 'Rahul Kumar', subjects: ['Chemistry'], level: 'intermediate', compatible: 81 },
  { id: 'b3', name: 'Anita Singh', subjects: ['Physics', 'Calculus'], level: 'advanced', compatible: 88 },
];

const StudyBuddiesContext = createContext(null);

export function StudyBuddiesProvider({ children }) {
  const [buddies, setBuddies] = useState(initialBuddies);
  const [connections, setConnections] = useState([]); // accepted buddies
  const [requests, setRequests] = useState([]); // outgoing requests

  const search = (query) => {
    const q = (query || '').toLowerCase();
    return buddies.filter(
      (b) => b.name.toLowerCase().includes(q) || b.subjects.join(' ').toLowerCase().includes(q)
    );
  };

  const sendRequest = (buddyId) => {
    if (requests.includes(buddyId) || connections.includes(buddyId)) return;
    setRequests((prev) => [...prev, buddyId]);
  };

  const connect = (buddyId) => {
    if (connections.includes(buddyId)) return;
    setConnections((prev) => [...prev, buddyId]);
    setRequests((prev) => prev.filter((r) => r !== buddyId));
  };

  const removeConnection = (buddyId) => {
    setConnections((prev) => prev.filter((id) => id !== buddyId));
  };

  const value = useMemo(
    () => ({ buddies, connections, requests, search, sendRequest, connect, removeConnection }),
    [buddies, connections, requests]
  );

  return <StudyBuddiesContext.Provider value={value}>{children}</StudyBuddiesContext.Provider>;
}

export function useStudyBuddies() {
  const ctx = useContext(StudyBuddiesContext);
  if (!ctx) throw new Error('useStudyBuddies must be used within StudyBuddiesProvider');
  return ctx;
}





