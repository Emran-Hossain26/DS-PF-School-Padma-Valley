import React from 'react';

interface SchoolCrestProps {
  className?: string;
  variant?: 'navy' | 'light';
}

export const SchoolCrest: React.FC<SchoolCrestProps> = ({
  className = 'w-9 h-9',
  variant = 'navy',
}) => {
  const shieldFill = variant === 'light' ? '#FFFFFF' : '#0F2A4A';
  const innerStroke = variant === 'light' ? '#0F2A4A' : '#F59E0B';
  const waveStroke = variant === 'light' ? '#059669' : '#10B981';
  const bookFill = variant === 'light' ? '#0F2A4A' : '#FFFFFF';

  return (
    <svg
      viewBox="0 0 40 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 2L36 7.5V21C36 31.2 29 38.6 20 42C11 38.6 4 31.2 4 21V7.5L20 2Z"
        fill={shieldFill}
      />
      <path
        d="M20 5.5L32.5 9.8V21C32.5 29.1 26.8 35.1 20 38.1C13.2 35.1 7.5 29.1 7.5 21V9.8L20 5.5Z"
        stroke={innerStroke}
        strokeWidth="1.25"
        strokeOpacity="0.85"
      />
      {/* Open book */}
      <path
        d="M20 15.5C17.8 14.3 15 14.2 12.5 15V23.5C15 22.8 17.8 23 20 24.2C22.2 23 25 22.8 27.5 23.5V15C25 14.2 22.2 14.3 20 15.5Z"
        fill={bookFill}
      />
      <path
        d="M20 15.5V24.2"
        stroke={shieldFill}
        strokeWidth="1.2"
      />
      {/* Padma river waves */}
      <path
        d="M12.5 28.5C14.7 27.2 17.3 27.2 20 28.5C22.7 29.8 25.3 29.8 27.5 28.5"
        stroke={waveStroke}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M14.8 32C16.5 31 18.2 31 20 32C21.8 33 23.5 33 25.2 32"
        stroke={innerStroke}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
};
