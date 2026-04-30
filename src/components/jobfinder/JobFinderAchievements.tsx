import { mockAchievements, mockPlayerStats } from '../../data/mockData';
import XPBar from '../ui/XPBar';

const rarityConfig = {
  Common: { color: 'text-gray-300 border-gray-500', bg: 'bg-gray-800/30', glow: 'shadow-[0_0_8px_rgba(200,200,200,0.2)]', shimmer: '' },
  Rare: { color: 'text-cyan-400 border-cyan-400', bg: 'bg-cyan-900/20', glow: 'shadow-[0_0_12px_rgba(0,245,255,0.3)]', shimmer: '' },
  Epic: { color: 'text-pink-400 border-pink-400', bg: 'bg-pink-900/20', glow: 'shadow-[0_0_12px_rgba(255,0,110,0.3)]', shimmer: '' },
  Legendary: { color: 'text-yellow-400 border-yellow-400', bg: 'bg-yellow-900/20', glow: 'shadow-[0_0_15px_rgba(255,215,0,0.4)]', shimmer: 'shimmer' },
};

export default function JobFinderAchievements() {
  const stats = mockPlayerStats;
  const totalAchievements = mockAchievements.length;
  const unlockedCount = mockAchievements.filter(a => a.unlocked).length;
  const totalXP = mockAchievements.filter(a => a.unlocked).reduce((sum, a) => sum + a.xpReward, 0);

  const byRarity = {
    Legendary: mockAchievements.filter(a => a.rarity === 'Legendary'),
    Epic: mockAchievements.filter(a => a.rarity === 'Epic'),
    Rare: mockAchievements.filter(a => a.rarity === 'Rare'),
    Common: mockAchievements.filter(a => a.rarity === 'Common'),
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-pixel text-sm text-yellow-400 neon-yellow flex items-center gap-2">
          <span>🏆</span> ACHIEVEMENTS
        </h1>
        <p className="font-rajdhani text-gray-400 mt-1">Track your milestones and unlock legendary rewards</p>
      </div>

      {/* Achievement Progress */}
      <div className="bg-[#0f0f2d] border-2 border-yellow-400 shadow-[0_0_20px_rgba(255,215,0,0.3)] p-6">
        <div className="flex flex-col md:flex-row gap-6 items-center">
          {/* Trophy Display */}
          <div className="text-center">
            <div className="relative inline-block">
              <div className="text-7xl float">🏆</div>
              <div className="absolute -bottom-2 -right-2 font-pixel text-[8px] bg-yellow-400 text-black px-2 py-0.5">
                {unlockedCount}/{totalAchievements}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="flex-1 space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="font-pixel text-[8px] text-gray-400">COMPLETION PROGRESS</span>
                <span className="font-pixel text-[8px] text-yellow-400">{Math.round((unlockedCount / totalAchievements) * 100)}%</span>
              </div>
              <XPBar current={unlockedCount} max={totalAchievements} color="yellow" showNumbers={false} height="h-5" />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: 'UNLOCKED', value: unlockedCount, color: 'text-green-400', icon: '✅' },
                { label: 'LOCKED', value: totalAchievements - unlockedCount, color: 'text-gray-500', icon: '🔒' },
                { label: 'XP EARNED', value: totalXP.toLocaleString(), color: 'text-yellow-400', icon: '⚡' },
                { label: 'STREAK', value: `${stats.streak}d`, color: 'text-pink-400', icon: '🔥' },
              ].map(s => (
                <div key={s.label} className="bg-[#050510] border border-yellow-800/50 p-2 text-center">
                  <div className="text-lg">{s.icon}</div>
                  <div className={`font-orbitron font-bold ${s.color}`}>{s.value}</div>
                  <div className="font-pixel text-[6px] text-gray-600">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Achievements by Rarity */}
      {(Object.entries(byRarity) as [keyof typeof rarityConfig, typeof mockAchievements][]).map(([rarity, achievements]) => (
        <div key={rarity}>
          <div className="flex items-center gap-3 mb-3">
            <h2 className={`font-pixel text-[10px] ${rarityConfig[rarity].color.split(' ')[0]}`}>
              {rarity === 'Legendary' ? '👑' : rarity === 'Epic' ? '💜' : rarity === 'Rare' ? '💎' : '⭐'} {rarity.toUpperCase()}
            </h2>
            <div className={`h-px flex-1 ${rarityConfig[rarity].color.split(' ')[1]} opacity-30`} style={{border: '1px solid'}} />
            <span className={`font-pixel text-[7px] ${rarityConfig[rarity].color.split(' ')[0]}`}>
              {achievements.filter(a => a.unlocked).length}/{achievements.length}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map(achievement => {
              const cfg = rarityConfig[achievement.rarity];
              return (
                <div
                  key={achievement.id}
                  className={`
                    relative border-2 p-4 transition-all duration-200
                    ${achievement.unlocked 
                      ? `${cfg.color} ${cfg.bg} ${cfg.glow} hover:-translate-y-1`
                      : 'border-gray-700 bg-gray-900/20 opacity-60 grayscale'
                    }
                  `}
                >
                  {/* Locked overlay */}
                  {!achievement.unlocked && (
                    <div className="absolute top-2 right-2">
                      <span className="text-xl">🔒</span>
                    </div>
                  )}

                  {/* Legendary shine */}
                  {achievement.unlocked && achievement.rarity === 'Legendary' && (
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 to-transparent pointer-events-none" />
                  )}

                  <div className="flex items-start gap-3">
                    <div className={`text-3xl border-2 p-2 ${achievement.unlocked ? cfg.color.split(' ')[1] : 'border-gray-700'} ${achievement.unlocked ? cfg.bg : 'bg-gray-900/30'}`}>
                      {achievement.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className={`font-pixel text-[9px] ${achievement.unlocked ? cfg.color.split(' ')[0] : 'text-gray-600'} ${achievement.rarity === 'Legendary' && achievement.unlocked ? cfg.shimmer : ''}`}>
                          {achievement.title}
                        </h3>
                        <span className={`font-pixel text-[7px] ${achievement.unlocked ? 'text-yellow-400' : 'text-gray-600'}`}>
                          +{achievement.xpReward}XP
                        </span>
                      </div>
                      <p className="font-rajdhani text-xs text-gray-500 mt-1">{achievement.description}</p>
                    </div>
                  </div>

                  {/* Progress bar for locked achievements */}
                  {!achievement.unlocked && achievement.progress !== undefined && achievement.maxProgress && (
                    <div className="mt-3">
                      <div className="flex justify-between mb-1">
                        <span className="font-pixel text-[7px] text-gray-600">PROGRESS</span>
                        <span className="font-pixel text-[7px] text-gray-500">{achievement.progress}/{achievement.maxProgress}</span>
                      </div>
                      <XPBar current={achievement.progress} max={achievement.maxProgress} color="purple" showNumbers={false} height="h-2" />
                    </div>
                  )}

                  {/* Unlock date */}
                  {achievement.unlocked && achievement.unlockedDate && (
                    <div className="mt-2 pt-2 border-t border-current/20">
                      <span className="font-pixel text-[6px] text-gray-500">UNLOCKED {achievement.unlockedDate}</span>
                    </div>
                  )}

                  {/* Rarity badge */}
                  <div className={`absolute top-2 left-2 font-pixel text-[6px] px-1 border ${cfg.color}`}>
                    {achievement.rarity.toUpperCase()}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
