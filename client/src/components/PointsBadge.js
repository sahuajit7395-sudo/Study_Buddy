import React from 'react';

export default function PointsBadge({ points = 0, level = 1 }) {
  return (
    <div className="card" style={{ textAlign: 'center' }}>
      <div style={{ fontSize: 32, fontWeight: 800, color: '#6366f1' }}>{points}</div>
      <div className="card-sub">Points</div>
      <div style={{ marginTop: 8, fontWeight: 600 }}>Level {level}</div>
    </div>
  );
}





