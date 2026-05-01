import React from 'react';

// Wise official logo (wordmark)
export default function WiseLogo({ className = '', size = 28 }) {
  // The Wise logo: stylized "wise" wordmark in dark green
  return (
    <div className={`flex items-center ${className}`} style={{ height: size }}>
      <svg
        viewBox="0 0 130 40"
        height={size}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <text
          x="0"
          y="30"
          fontFamily="Inter, -apple-system, sans-serif"
          fontWeight="800"
          fontSize="32"
          fill="#163300"
          letterSpacing="-1"
        >
          wise
        </text>
        {/* small accent "flag" mark above the i dot area */}
      </svg>
    </div>
  );
}
