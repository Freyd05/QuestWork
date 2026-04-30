import { useState } from 'react';
import { UserRole, ActiveView } from '../types';
import { mockPlayerStats, mockCompanyStats } from '../data/mockData';

interface NavbarProps {
  role: UserRole;
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  onRoleSwitch: () => void;
}

export default function Navbar({ role, activeView, setActiveView, onRoleSwitch }: NavbarProps) {
  const [showNotif, setShowNotif] = useState(false);
  const stats = role === 'company' ? mockCompanyStats : mockPlayerStats;
  const isCompany = role === 'company';

  const companyNav = [
    { label: 'DASHBOARD', view: 'company-dashboard' as ActiveView, icon: '🏠' },
    { label: 'QUESTS', view: 'company-quests' as ActiveView, icon: '⚔️' },
    { label: 'JOBS', view: 'company-jobs' as ActiveView, icon: '💼' },
    { label: 'PROFILE', view: 'company-profile' as ActiveView, icon: '🏢' },
  ];

  const playerNav = [
    { label: 'DASHBOARD', view: 'jobfinder-dashboard' as ActiveView, icon: '🏠' },
    { label: 'QUESTS', view: 'jobfinder-quests' as ActiveView, icon: '⚔️' },
    { label: 'JOBS', view: 'jobfinder-jobs' as ActiveView, icon: '💼' },
    { label: 'ACHIEVEMENTS', view: 'jobfinder-achievements' as ActiveView, icon: '🏆' },
    { label: 'PROFILE', view: 'jobfinder-profile' as ActiveView, icon: '👤' },
  ];

  const navItems = isCompany ? companyNav : playerNav;

  const notifications = [
    { icon: '⚔️', text: 'New quest available: AI Integration!', time: '2m ago', color: 'text-purple-400' },
    { icon: '🏆', text: 'Achievement unlocked: Code Champion!', time: '1h ago', color: 'text-yellow-400' },
    { icon: '💼', text: 'Your application was viewed by TechNova', time: '3h ago', color: 'text-cyan-400' },
    { icon: '⚡', text: 'Quest deadline in 24 hours!', time: '5h ago', color: 'text-pink-400' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a1a]/95 backdrop-blur-sm border-b-2 border-purple-500 shadow-[0_0_20px_rgba(180,79,255,0.4)]">
      {/* Top ticker */}
      <div className="bg-purple-900/30 border-b border-purple-800 overflow-hidden py-1">
        <div className="flex">
          <div className="marquee font-pixel text-[8px] text-purple-400 whitespace-nowrap">
            ⚡ NEW QUEST: AI Integration Challenge - 1200 XP • 🔥 TechNova Corp is HIRING Senior Devs • 🏆 ArcaneDevX just hit Level 24! • ⚔️ 3 Legendary Quests available now • 💎 Limited time: Double XP weekend! • 🌟 500+ companies joined QuestWork! &nbsp;&nbsp;&nbsp;
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between px-4 py-2">
        {/* Logo */}
        <button
          onClick={() => setActiveView(isCompany ? 'company-dashboard' : 'jobfinder-dashboard')}
          className="flex items-center gap-2 group"
        >
          <div className="relative">
            <span className="font-pixel text-lg text-purple-400 neon-purple group-hover:text-cyan-400 transition-colors glitch">
              QUEST
            </span>
            <span className="font-pixel text-lg text-cyan-400 neon-cyan group-hover:text-purple-400 transition-colors">
              WORK
            </span>
          </div>
          <span className="text-xl float">🕹️</span>
        </button>

        {/* Nav items */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.view}
              onClick={() => setActiveView(item.view)}
              className={`
                font-pixel text-[9px] px-3 py-2 border transition-all duration-150
                ${activeView === item.view
                  ? 'bg-purple-500/20 border-purple-400 text-purple-300 shadow-[0_0_10px_rgba(180,79,255,0.5)]'
                  : 'border-transparent text-gray-400 hover:text-purple-300 hover:border-purple-600'
                }
              `}
            >
              <span className="mr-1">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>

        {/* Right side - stats */}
        <div className="flex items-center gap-3">
          {/* Coins */}
          <div className="hidden sm:flex items-center gap-1 bg-yellow-900/30 border border-yellow-500 px-2 py-1">
            <span className="text-sm">🪙</span>
            <span className="font-pixel text-[9px] text-yellow-400">
              {isCompany ? mockCompanyStats.reputation : mockPlayerStats.coins}
            </span>
          </div>

          {/* Level */}
          <div className="hidden sm:flex items-center gap-1 bg-purple-900/30 border border-purple-500 px-2 py-1">
            <span className="text-sm">⚡</span>
            <span className="font-pixel text-[9px] text-purple-400">LVL {stats.level}</span>
          </div>

          {/* Notification bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotif(!showNotif)}
              className="relative p-2 border border-cyan-500/50 hover:border-cyan-400 bg-cyan-900/20 transition-all"
            >
              <span className="text-sm">🔔</span>
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-pink-500 rounded-full border border-pink-300 text-[6px] font-pixel text-white flex items-center justify-center">4</span>
            </button>

            {/* Notification dropdown */}
            {showNotif && (
              <div className="absolute right-0 top-10 w-72 bg-[#0f0f2d] border-2 border-purple-500 shadow-[0_0_20px_rgba(180,79,255,0.5)] z-50 pop-in">
                <div className="border-b border-purple-800 px-3 py-2">
                  <span className="font-pixel text-[9px] text-purple-400">NOTIFICATIONS</span>
                </div>
                {notifications.map((n, i) => (
                  <div key={i} className="px-3 py-2 border-b border-purple-900/50 hover:bg-purple-900/20 cursor-pointer">
                    <div className="flex gap-2 items-start">
                      <span className="text-base">{n.icon}</span>
                      <div>
                        <p className={`font-rajdhani text-sm ${n.color}`}>{n.text}</p>
                        <p className="font-pixel text-[7px] text-gray-500">{n.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Role Switch */}
          <button
            onClick={onRoleSwitch}
            className="font-pixel text-[8px] px-3 py-2 border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all shadow-[0_0_8px_rgba(0,245,255,0.3)]"
          >
            {isCompany ? '👤 PLAYER' : '🏢 COMPANY'}
          </button>

          {/* Avatar */}
          <div className="w-9 h-9 border-2 border-purple-400 bg-purple-900/50 flex items-center justify-center text-lg shadow-[0_0_10px_rgba(180,79,255,0.5)]">
            {isCompany ? '🏢' : '⚡'}
          </div>
        </div>
      </div>

      {/* Mobile nav */}
      <div className="md:hidden flex overflow-x-auto gap-1 px-2 pb-2">
        {navItems.map((item) => (
          <button
            key={item.view}
            onClick={() => setActiveView(item.view)}
            className={`
              font-pixel text-[7px] px-2 py-1 border whitespace-nowrap transition-all
              ${activeView === item.view
                ? 'bg-purple-500/20 border-purple-400 text-purple-300'
                : 'border-transparent text-gray-400 hover:text-purple-300'
              }
            `}
          >
            {item.icon} {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
