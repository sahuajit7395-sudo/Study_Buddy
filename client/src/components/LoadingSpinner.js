import React from 'react';

const LoadingSpinner = ({ label = 'Loading...' }) => {
  return (
    <div className="flex items-center justify-center py-10">
      <div className="spinner mr-3" />
      <span className="text-gray-600 text-sm">{label}</span>
    </div>
  );
};

export default LoadingSpinner;





