import { ActiveView } from '../../types';
import { mockPlayerStats, mockQuests, mockAchievements, leaderboard } from '../../data/mockData';
import StatBox from '../ui/StatBox';
import XPBar from '../ui/XPBar';
import PixelCard from '../ui/PixelCard';
import DifficultyBadge from '../ui/DifficultyBadge';

interface Props {
  setActiveView: (view: ActiveView) => void;
}

export default function JobFinderDashboard({ setActiveView }: Props) {
  const stats = mockPlayerStats;
  const recentQuests = mockQuests.slice(0, 3);
  const unlockedAchievements = mockAchievements.filter(a => a.unlocked).slice(0, 4);

  const dailyMissions = [
    { label: 'Apply to 2 jobs', progress: 1, max: 2, xp: 50, done: false },
    { label: 'Complete profile section', progress: 1, max: 1, xp: 30, done: true },
    { label: 'Join a quest', progress: 0, max: 1, xp: 100, done: false },
    { label: 'View 5 job listings', progress: 5, max: 5, xp: 20, done: true },
  ];

  return (
    <div className="space-y-6">
      {/* Player Banner */}
      <div className="relative bg-[#0f0f2d] border-2 border-purple-400 p-6 shadow-[0_0_20px_rgba(180,79,255,0.3)] overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/5 rounded-full blur-3xl" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-16 h-16 border-2 border-purple-400 bg-purple-900/30 flex items-center justify-center text-3xl shadow-[0_0_15px_rgba(180,79,255,0.5)] float">
                ⚡
              </div>
              <div className="absolute -bottom-1 -right-1 font-pixel text-[7px] bg-yellow-400 text-black px-1">LV.{stats.level}</div>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="font-pixel text-sm text-white">ALEX PLAYER</h1>
                <span className="font-pixel text-[7px] bg-purple-900/50 border border-purple-500 text-purple-300 px-2 py-0.5">{stats.rank}</span>
              </div>
              <div className="font-pixel text-[9px] text-purple-400 neon-purple">ADVENTURER CLASS</div>
              <div className="flex items-center gap-3 mt-1">
                <span className="font-rajdhani text-gray-400 text-sm">🔥 {stats.streak} Day Streak</span>
                <span className="font-rajdhani text-gray-400 text-sm">🪙 {stats.coins.toLocaleString()} Coins</span>
              </div>
            </div>
          </div>

          <div className="md:ml-auto space-y-2 w-full md:w-72">
            <div className="flex justify-between">
              <span className="font-pixel text-[8px] text-gray-400">EXPERIENCE POINTS</span>
              <span className="font-pixel text-[8px] text-purple-400">{stats.xp} / {stats.maxXp}</span>
            </div>
            <XPBar current={stats.xp} max={stats.maxXp} color="purple" showNumbers={false} height="h-5" />
            
            <div className="flex items-center justify-between">
              <span className="font-pixel text-[7px] text-gray-500">NEXT: MASTER LEVEL</span>
              <div className="flex gap-1">
                {stats.badges.map((badge, i) => (
                  <span key={i} className="text-lg border border-yellow-500/50 p-0.5 bg-yellow-900/20">{badge}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatBox label="QUESTS DONE" value={stats.questsCompleted} icon="⚔️" color="purple" />
        <StatBox label="APPLICATIONS" value={stats.applicationsSubmitted} icon="💼" color="cyan" />
        <StatBox label="ACHIEVEMENTS" value={unlockedAchievements.length} icon="🏆" color="yellow" />
        <StatBox label="PROFILE %" value={`${stats.profileCompletion}%`} icon="👤" color="green" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Daily Missions */}
        <div>
          <h2 className="font-pixel text-[10px] text-yellow-400 mb-3 flex items-center gap-2">
            <span>📋</span> DAILY MISSIONS
          </h2>
          <div className="bg-[#0f0f2d] border-2 border-yellow-500 shadow-[0_0_15px_rgba(255,215,0,0.2)] p-4 space-y-3">
            {dailyMissions.map((m, i) => (
              <div key={i} className={`p-3 border ${m.done ? 'border-green-500/50 bg-green-900/10' : 'border-yellow-800/50 bg-yellow-900/10'}`}>
                <div className="flex justify-between items-center mb-2">
                  <span className={`font-pixel text-[8px] ${m.done ? 'text-green-400 line-through' : 'text-yellow-300'}`}>{m.label}</span>
                  <span className={`font-pixel text-[8px] ${m.done ? 'text-green-400' : 'text-yellow-400'}`}>
                    {m.done ? '✅' : `+${m.xp}XP`}
                  </span>
                </div>
                <XPBar current={m.progress} max={m.max} color={m.done ? 'green' : 'yellow'} showNumbers={false} height="h-2" />
                <span className="font-pixel text-[7px] text-gray-500">{m.progress}/{m.max}</span>
              </div>
            ))}
            <div className="border-t border-yellow-800 pt-3 text-center">
              <span className="font-pixel text-[8px] text-yellow-400">DAILY RESET IN: </span>
              <span className="font-pixel text-[8px] text-yellow-300 blink">08:24:15</span>
            </div>
          </div>
        </div>

        {/* Active Quests */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-pixel text-[10px] text-purple-400 flex items-center gap-2">
              <span>⚔️</span> ACTIVE QUESTS
            </h2>
            <button onClick={() => setActiveView('jobfinder-quests')} className="font-pixel text-[8px] text-cyan-400 border border-cyan-500/50 px-2 py-1">VIEW ALL</button>
          </div>
          <div className="space-y-3">
            {recentQuests.map(quest => (
              <PixelCard key={quest.id} color="purple" className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-rajdhani font-bold text-white text-sm flex-1">{quest.title}</h3>
                  <DifficultyBadge difficulty={quest.difficulty} />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-pixel text-[7px] text-gray-500">{quest.companyName}</span>
                  <span className="font-pixel text-[8px] text-yellow-400">+{quest.xpReward} XP</span>
                </div>
                {quest.progress !== undefined && (
                  <XPBar current={quest.progress} max={100} color="purple" showNumbers={false} height="h-2" />
                )}
              </PixelCard>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-pixel text-[10px] text-cyan-400 flex items-center gap-2">
              <span>🏆</span> LEADERBOARD
            </h2>
          </div>
          <div className="bg-[#0f0f2d] border-2 border-cyan-400 shadow-[0_0_15px_rgba(0,245,255,0.2)]">
            <div className="border-b border-cyan-800 px-4 py-2 flex justify-between">
              <span className="font-pixel text-[7px] text-gray-500">PLAYER</span>
              <span className="font-pixel text-[7px] text-gray-500">XP</span>
            </div>
            {leaderboard.map((player) => (
              <div
                key={player.rank}
                className={`flex items-center gap-3 px-4 py-3 border-b border-cyan-900/30 transition-all
                  ${player.isUser ? 'bg-purple-900/30 border-purple-500/50' : 'hover:bg-cyan-900/10'}
                `}
              >
                <span className={`font-pixel text-[9px] w-6 text-center
                  ${player.rank === 1 ? 'text-yellow-400' : player.rank === 2 ? 'text-gray-300' : player.rank === 3 ? 'text-orange-400' : 'text-gray-600'}
                `}>
                  {player.rank === 1 ? '👑' : player.rank === 2 ? '🥈' : player.rank === 3 ? '🥉' : `#${player.rank}`}
                </span>
                <div className="text-xl">{player.avatar}</div>
                <div className="flex-1">
                  <div className={`font-pixel text-[8px] ${player.isUser ? 'text-purple-300' : 'text-white'}`}>
                    {player.name} {player.isUser && '← YOU'}
                  </div>
                  <div className="font-pixel text-[7px] text-gray-500">LVL {player.level}</div>
                </div>
                <span className="font-orbitron text-xs text-cyan-400">{player.xp.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Achievements */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-pixel text-[10px] text-yellow-400 flex items-center gap-2">
            <span>🏆</span> RECENT ACHIEVEMENTS
          </h2>
          <button onClick={() => setActiveView('jobfinder-achievements')} className="font-pixel text-[8px] text-cyan-400 border border-cyan-500/50 px-2 py-1">VIEW ALL</button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {unlockedAchievements.map(ach => (
            <PixelCard key={ach.id} color="yellow" className="p-4 text-center">
              <div className="text-4xl mb-2">{ach.icon}</div>
              <div className="font-pixel text-[8px] text-yellow-400 mb-1">{ach.title}</div>
              <div className="font-rajdhani text-gray-400 text-xs">{ach.description}</div>
              <div className={`font-pixel text-[7px] mt-2 
                ${ach.rarity === 'Legendary' ? 'text-purple-400' : ach.rarity === 'Epic' ? 'text-pink-400' : ach.rarity === 'Rare' ? 'text-cyan-400' : 'text-gray-400'}
              `}>{ach.rarity}</div>
            </PixelCard>
          ))}
        </div>
      </div>
    </div>
  );
}
