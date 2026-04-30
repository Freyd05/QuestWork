import React from 'react';

interface PixelCardProps {
  children: React.ReactNode;
  className?: string;
  color?: 'purple' | 'cyan' | 'yellow' | 'pink' | 'green' | 'default';
  hover?: boolean;
  onClick?: () => void;
}

const colorMap = {
  purple: 'border-purple-500 shadow-[0_0_15px_rgba(180,79,255,0.3)] hover:shadow-[0_0_25px_rgba(180,79,255,0.5)]',
  cyan: 'border-cyan-400 shadow-[0_0_15px_rgba(0,245,255,0.3)] hover:shadow-[0_0_25px_rgba(0,245,255,0.5)]',
  yellow: 'border-yellow-400 shadow-[0_0_15px_rgba(255,215,0,0.3)] hover:shadow-[0_0_25px_rgba(255,215,0,0.5)]',
  pink: 'border-pink-500 shadow-[0_0_15px_rgba(255,0,110,0.3)] hover:shadow-[0_0_25px_rgba(255,0,110,0.5)]',
  green: 'border-green-400 shadow-[0_0_15px_rgba(57,255,20,0.3)] hover:shadow-[0_0_25px_rgba(57,255,20,0.5)]',
  default: 'border-purple-800 shadow-[0_0_10px_rgba(180,79,255,0.15)]',
};

export default function PixelCard({ children, className = '', color = 'default', hover = true, onClick }: PixelCardProps) {
  return (
    <div
      onClick={onClick}
      className={`
        bg-[#0f0f2d] border-2 rounded-none p-4
        transition-all duration-200
        ${hover ? 'hover:-translate-y-1 cursor-pointer' : ''}
        ${colorMap[color]}
        ${className}
      `}
      style={{ imageRendering: 'pixelated' }}
    >
      {children}
    </div>
  );
}
