import React, { createContext, useContext, useMemo, useState } from 'react';

// Mocked data. Replace with API calls later.
const initialGroups = [
  { id: 'g1', name: 'Advanced Calculus', subject: 'Math', members: 8, max: 12 },
  { id: 'g2', name: 'Organic Chemistry Lab', subject: 'Chemistry', members: 5, max: 10 },
  { id: 'g3', name: 'Quantum Physics', subject: 'Physics', members: 6, max: 10 },
];

const StudyGroupsContext = createContext(null);

export function StudyGroupsProvider({ children }) {
  const [groups, setGroups] = useState(initialGroups);
  const [myGroupIds, setMyGroupIds] = useState([]);

  const createGroup = ({ name, subject, max }) => {
    const newGroup = { id: `g${Date.now()}`, name, subject, members: 1, max: max || 10 };
    setGroups((prev) => [newGroup, ...prev]);
    setMyGroupIds((prev) => [...prev, newGroup.id]);
  };

  const joinGroup = (groupId) => {
    if (myGroupIds.includes(groupId)) return;
    setMyGroupIds((prev) => [...prev, groupId]);
    setGroups((prev) => prev.map((g) => (g.id === groupId ? { ...g, members: Math.min(g.members + 1, g.max) } : g)));
  };

  const leaveGroup = (groupId) => {
    setMyGroupIds((prev) => prev.filter((id) => id !== groupId));
    setGroups((prev) => prev.map((g) => (g.id === groupId ? { ...g, members: Math.max(g.members - 1, 0) } : g)));
  };

  const value = useMemo(
    () => ({ groups, myGroupIds, createGroup, joinGroup, leaveGroup }),
    [groups, myGroupIds]
  );

  return <StudyGroupsContext.Provider value={value}>{children}</StudyGroupsContext.Provider>;
}

export function useStudyGroups() {
  const ctx = useContext(StudyGroupsContext);
  if (!ctx) throw new Error('useStudyGroups must be used within StudyGroupsProvider');
  return ctx;
}





