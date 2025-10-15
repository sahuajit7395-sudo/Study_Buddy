import React from 'react';

export default function StudyBuddyCard({ buddy, isConnected, isRequested, onRequest, onConnect, onRemove }) {
  return (
    <div className="card" style={{ display: 'grid', gap: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 className="card-title" style={{ margin: 0 }}>{buddy.name}</h3>
        <span className="card-sub">Compatibility: {buddy.compatible}%</span>
      </div>
      <div className="card-sub">Subjects: {buddy.subjects.join(', ')}</div>
      <div className="row" style={{ gap: 8 }}>
        {!isConnected && !isRequested && (
          <button className="btn btn-primary" onClick={() => onRequest(buddy.id)}>Send Request</button>
        )}
        {isRequested && (
          <button className="btn btn-outline" onClick={() => onConnect(buddy.id)}>Connect</button>
        )}
        {isConnected && (
          <button className="btn btn-outline" onClick={() => onRemove(buddy.id)}>Remove</button>
        )}
      </div>
    </div>
  );
}





