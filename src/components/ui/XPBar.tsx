interface XPBarProps {
  current: number;
  max: number;
  color?: 'purple' | 'cyan' | 'yellow' | 'green' | 'pink';
  label?: string;
  showNumbers?: boolean;
  height?: string;
}

const colorMap = {
  purple: { bar: 'bg-purple-500', border: 'border-purple-500', glow: 'shadow-[0_0_8px_rgba(180,79,255,0.8)]' },
  cyan: { bar: 'bg-cyan-400', border: 'border-cyan-400', glow: 'shadow-[0_0_8px_rgba(0,245,255,0.8)]' },
  yellow: { bar: 'bg-yellow-400', border: 'border-yellow-400', glow: 'shadow-[0_0_8px_rgba(255,215,0,0.8)]' },
  green: { bar: 'bg-green-400', border: 'border-green-400', glow: 'shadow-[0_0_8px_rgba(57,255,20,0.8)]' },
  pink: { bar: 'bg-pink-500', border: 'border-pink-500', glow: 'shadow-[0_0_8px_rgba(255,0,110,0.8)]' },
};

export default function XPBar({ current, max, color = 'purple', label, showNumbers = true, height = 'h-4' }: XPBarProps) {
  const percentage = Math.min((current / max) * 100, 100);
  const colors = colorMap[color];

  return (
    <div className="w-full">
      {(label || showNumbers) && (
        <div className="flex justify-between items-center mb-1">
          {label && <span className="font-pixel text-[8px] text-gray-400">{label}</span>}
          {showNumbers && (
            <span className="font-pixel text-[8px] text-gray-400 ml-auto">
              {current.toLocaleString()} / {max.toLocaleString()}
            </span>
          )}
        </div>
      )}
      <div className={`w-full ${height} bg-[#050510] border-2 ${colors.border} relative overflow-hidden`}>
        {/* Pixel segments overlay */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 6px, rgba(0,0,0,0.3) 6px, rgba(0,0,0,0.3) 8px)',
          }}
        />
        {/* Fill bar */}
        <div
          className={`${height} ${colors.bar} ${colors.glow} transition-all duration-1000 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
