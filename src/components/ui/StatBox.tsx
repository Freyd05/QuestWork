interface StatBoxProps {
  label: string;
  value: string | number;
  icon: string;
  color?: 'purple' | 'cyan' | 'yellow' | 'green' | 'pink';
  subtitle?: string;
}

const colorMap = {
  purple: { text: 'text-purple-400', border: 'border-purple-500', glow: 'shadow-[0_0_12px_rgba(180,79,255,0.3)]' },
  cyan: { text: 'text-cyan-400', border: 'border-cyan-400', glow: 'shadow-[0_0_12px_rgba(0,245,255,0.3)]' },
  yellow: { text: 'text-yellow-400', border: 'border-yellow-400', glow: 'shadow-[0_0_12px_rgba(255,215,0,0.3)]' },
  green: { text: 'text-green-400', border: 'border-green-400', glow: 'shadow-[0_0_12px_rgba(57,255,20,0.3)]' },
  pink: { text: 'text-pink-400', border: 'border-pink-500', glow: 'shadow-[0_0_12px_rgba(255,0,110,0.3)]' },
};

export default function StatBox({ label, value, icon, color = 'purple', subtitle }: StatBoxProps) {
  const colors = colorMap[color];
  return (
    <div className={`bg-[#0a0a1a] border-2 ${colors.border} ${colors.glow} p-4 text-center`}>
      <div className="text-2xl mb-1">{icon}</div>
      <div className={`font-orbitron text-2xl font-bold ${colors.text}`}>{value}</div>
      <div className="font-pixel text-[8px] text-gray-400 mt-1">{label}</div>
      {subtitle && <div className="text-gray-500 text-xs mt-1">{subtitle}</div>}
    </div>
  );
}
