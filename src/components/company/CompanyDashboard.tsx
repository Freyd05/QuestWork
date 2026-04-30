import { ActiveView } from '../../types';
import { mockCompanyStats, companyQuests } from '../../data/mockData';
import StatBox from '../ui/StatBox';
import XPBar from '../ui/XPBar';
import PixelCard from '../ui/PixelCard';
import DifficultyBadge from '../ui/DifficultyBadge';

interface Props {
  setActiveView: (view: ActiveView) => void;
}

const recentActivity = [
  { icon: '👤', text: 'Alex Chen applied to Senior Frontend Mage', time: '5m ago', color: 'text-cyan-400' },
  { icon: '⚔️', text: 'Frontend Battle Challenge has 87/100 participants', time: '12m ago', color: 'text-yellow-400' },
  { icon: '🏆', text: 'UI/UX Design Sprint completed by PixelMaster', time: '1h ago', color: 'text-purple-400' },
  { icon: '💼', text: 'AI/ML Wizard job received 5 new applications', time: '2h ago', color: 'text-green-400' },
  { icon: '⭐', text: 'Your company rating increased to 4.8!', time: '3h ago', color: 'text-pink-400' },
];

const topApplicants = [
  { name: 'ArcaneDevX', level: 24, role: 'Senior Frontend', xp: 18500, avatar: '🧙' },
  { name: 'CyberNinja99', level: 22, role: 'AI/ML Engineer', xp: 16800, avatar: '🥷' },
  { name: 'PixelMaster', level: 20, role: 'UI/UX Designer', xp: 15200, avatar: '🎮' },
];

export default function CompanyDashboard({ setActiveView }: Props) {
  const stats = mockCompanyStats;
  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="relative bg-[#0f0f2d] border-2 border-cyan-400 p-6 shadow-[0_0_20px_rgba(0,245,255,0.3)] overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/5 rounded-full blur-3xl" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 border-2 border-cyan-400 bg-cyan-900/30 flex items-center justify-center text-3xl shadow-[0_0_15px_rgba(0,245,255,0.5)] float">
              🏢
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="font-pixel text-sm text-white">TECHNOVA CORP</h1>
                <span className="font-pixel text-[7px] bg-cyan-900/50 border border-cyan-500 text-cyan-400 px-2 py-0.5">VERIFIED ✓</span>
              </div>
              <div className="font-pixel text-[9px] text-cyan-400 neon-cyan">GUILD MASTER • LEVEL {stats.level}</div>
              <div className="font-rajdhani text-gray-400 text-sm">Technology & Software Development</div>
            </div>
          </div>

          <div className="md:ml-auto space-y-2 w-full md:w-64">
            <div className="flex justify-between items-center">
              <span className="font-pixel text-[8px] text-gray-400">COMPANY XP</span>
              <span className="font-pixel text-[8px] text-cyan-400">{stats.xp.toLocaleString()} / {stats.maxXp.toLocaleString()}</span>
            </div>
            <XPBar current={stats.xp} max={stats.maxXp} color="cyan" showNumbers={false} height="h-5" />
            <div className="flex gap-2">
              {stats.badges.map((badge, i) => (
                <span key={i} className="text-lg border border-yellow-500/50 p-1 bg-yellow-900/20">{badge}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatBox label="QUESTS POSTED" value={stats.questsPosted} icon="⚔️" color="purple" />
        <StatBox label="JOBS ACTIVE" value={stats.jobsPosted} icon="💼" color="cyan" />
        <StatBox label="TOTAL HIRES" value={stats.totalHires} icon="🤝" color="green" />
        <StatBox label="REPUTATION" value={`${stats.rating}★`} icon="⭐" color="yellow" subtitle="4.8/5.0" />
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="font-pixel text-[10px] text-purple-400 mb-3 flex items-center gap-2">
          <span>⚡</span> QUICK ACTIONS
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { icon: '⚔️', label: 'POST QUEST', color: 'purple', action: () => setActiveView('company-quests') },
            { icon: '💼', label: 'POST JOB', color: 'cyan', action: () => setActiveView('company-jobs') },
            { icon: '📊', label: 'ANALYTICS', color: 'yellow', action: () => {} },
            { icon: '🏢', label: 'EDIT PROFILE', color: 'pink', action: () => setActiveView('company-profile') },
          ].map((btn) => (
            <button
              key={btn.label}
              onClick={btn.action}
              className={`pixel-btn pixel-btn-${btn.color} w-full py-3 flex flex-col items-center gap-1`}
            >
              <span className="text-xl">{btn.icon}</span>
              <span className="text-[8px]">{btn.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Active Quests + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Quests */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-pixel text-[10px] text-purple-400 flex items-center gap-2">
              <span>⚔️</span> ACTIVE QUESTS
            </h2>
            <button 
              onClick={() => setActiveView('company-quests')}
              className="font-pixel text-[8px] text-cyan-400 hover:text-cyan-300 border border-cyan-500/50 px-2 py-1"
            >
              VIEW ALL →
            </button>
          </div>
          <div className="space-y-3">
            {companyQuests.filter(q => q.status !== 'completed').slice(0, 3).map((quest) => (
              <PixelCard key={quest.id} color="purple" className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-rajdhani font-bold text-white text-base">{quest.title}</h3>
                  <DifficultyBadge difficulty={quest.difficulty} />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-pixel text-[8px] text-gray-400">PARTICIPANTS</span>
                  <span className="font-pixel text-[8px] text-cyan-400">{quest.participants}/{quest.maxParticipants}</span>
                </div>
                <XPBar current={quest.participants} max={quest.maxParticipants} color="cyan" showNumbers={false} height="h-3" />
                <div className="flex justify-between mt-2">
                  <span className="font-pixel text-[8px] text-yellow-400">+{quest.xpReward} XP</span>
                  <span className="font-pixel text-[8px] text-gray-500">Due: {quest.deadline}</span>
                </div>
              </PixelCard>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="font-pixel text-[10px] text-yellow-400 mb-3 flex items-center gap-2">
            <span>📡</span> ACTIVITY LOG
          </h2>
          <div className="bg-[#050510] border-2 border-purple-800 p-4 space-y-3 h-full">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex gap-3 items-start border-b border-purple-900/30 pb-2">
                <span className="text-lg">{item.icon}</span>
                <div className="flex-1">
                  <p className={`font-rajdhani text-sm ${item.color}`}>{item.text}</p>
                  <span className="font-pixel text-[7px] text-gray-600">{item.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Applicants */}
      <div>
        <h2 className="font-pixel text-[10px] text-green-400 mb-3 flex items-center gap-2">
          <span>🏆</span> TOP APPLICANTS THIS WEEK
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topApplicants.map((app, i) => (
            <PixelCard key={app.name} color={i === 0 ? 'yellow' : i === 1 ? 'cyan' : 'purple'} className="p-4">
              <div className="flex items-center gap-3">
                <div className={`text-3xl border-2 p-2 ${i === 0 ? 'border-yellow-400' : i === 1 ? 'border-cyan-400' : 'border-purple-400'}`}>
                  {app.avatar}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    {i === 0 && <span className="text-yellow-400">👑</span>}
                    {i === 1 && <span className="text-cyan-400">⭐</span>}
                    {i === 2 && <span className="text-purple-400">✨</span>}
                    <span className="font-pixel text-[9px] text-white">{app.name}</span>
                  </div>
                  <div className="font-rajdhani text-gray-400 text-sm">{app.role}</div>
                  <div className="font-pixel text-[8px] text-yellow-400">LVL {app.level} • {app.xp.toLocaleString()} XP</div>
                </div>
              </div>
              <button className="w-full mt-3 font-pixel text-[8px] py-2 border border-current hover:opacity-80 transition-opacity text-cyan-400 border-cyan-400">
                VIEW PROFILE
              </button>
            </PixelCard>
          ))}
        </div>
      </div>
    </div>
  );
}
