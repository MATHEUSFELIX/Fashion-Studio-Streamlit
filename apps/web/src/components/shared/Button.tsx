import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: ButtonProps) {
  const baseStyle = "inline-flex items-center justify-center rounded-md font-ui font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mc-overlap disabled:opacity-50 disabled:pointer-events-none ring-offset-bg";

  const variants = {
    primary: "bg-mc-red text-white hover:bg-mc-red/90",
    secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200",
    outline: "border border-gray-200 hover:bg-gray-100 text-gray-900"
  };

  const sizes = {
    sm: "h-9 px-3 text-sm",
    md: "h-10 py-2 px-4",
    lg: "h-11 px-8 rounded-md text-lg"
  };

  return (
    <button
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
