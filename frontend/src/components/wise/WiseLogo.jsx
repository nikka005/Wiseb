import React from 'react';

// Wise word + arrow logo (vector)
export default function WiseLogo({ className = '', size = 28 }) {
  return (
    <div className={`flex items-center ${className}`} style={{ height: size }}>
      <svg viewBox="0 0 130 36" height={size} fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* arrow mark */}
        <path d="M4 4 L20 4 L13 14 L20 14 L8 32 L13 18 L6 18 Z" fill="#163300" />
        {/* wise text */}
        <text x="30" y="26" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="22" fill="#163300">wise</text>
      </svg>
    </div>
  );
}
