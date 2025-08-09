import React from 'react';

const BkashLogo: React.FC<{ className?: string }> = ({ className = "w-20 h-8" }) => {
  return (
    <div className={`${className} flex items-center justify-center bg-pink-600 rounded-lg px-2 py-1`}>
      <span className="text-white font-bold text-sm">bKash</span>
    </div>
  );
};

export default BkashLogo;