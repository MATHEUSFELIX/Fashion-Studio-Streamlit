import React from 'react';

export function ArcaLogo({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`w-10 h-10 ${className}`}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="35" cy="50" r="30" fill="#EB001B" />
      <circle cx="65" cy="50" r="30" fill="#F79E1B" />
      <path d="M50 80C58.2843 80 65 50 65 50C65 50 58.2843 20 50 20C41.7157 20 35 50 35 50C35 50 41.7157 80 50 80Z" fill="#FF5F00" />
    </svg>
  );
}
