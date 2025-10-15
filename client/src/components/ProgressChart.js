import React from 'react';

// Simple placeholder chart using bars (CSS). Replace with Chart.js later.
export default function ProgressChart({ title = 'Study Hours', data = [2, 1, 3, 0, 4, 2, 5] }) {
  const max = Math.max(1, ...data);
  return (
    <div className="card">
      <h3 className="card-title" style={{ marginTop: 0 }}>{title}</h3>
      <div style={{ display: 'flex', alignItems: 'end', gap: 8, height: 120 }}>
        {data.map((v, i) => (
          <div key={i} style={{ width: 24, height: `${(v / max) * 100}%`, background: '#8b5cf6', borderRadius: 6 }} />
        ))}
      </div>
      <div className="card-sub" style={{ marginTop: 8 }}>Mon • Tue • Wed • Thu • Fri • Sat • Sun</div>
    </div>
  );
}





