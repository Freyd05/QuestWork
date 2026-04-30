type Difficulty = 'Easy' | 'Medium' | 'Hard' | 'Legendary';

const config: Record<Difficulty, { color: string; icon: string; glow: string }> = {
  Easy: { color: 'text-green-400 border-green-400 bg-green-900/30', icon: '⭐', glow: 'shadow-[0_0_6px_rgba(57,255,20,0.5)]' },
  Medium: { color: 'text-yellow-400 border-yellow-400 bg-yellow-900/30', icon: '⭐⭐', glow: 'shadow-[0_0_6px_rgba(255,215,0,0.5)]' },
  Hard: { color: 'text-orange-400 border-orange-400 bg-orange-900/30', icon: '⭐⭐⭐', glow: 'shadow-[0_0_6px_rgba(255,165,0,0.5)]' },
  Legendary: { color: 'text-purple-400 border-purple-400 bg-purple-900/30', icon: '👑', glow: 'shadow-[0_0_6px_rgba(180,79,255,0.5)]' },
};

export default function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  const cfg = config[difficulty];
  return (
    <span className={`font-pixel text-[7px] px-2 py-1 border ${cfg.color} ${cfg.glow}`}>
      {difficulty}
    </span>
  );
}
