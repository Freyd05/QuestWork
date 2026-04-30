import { useState } from 'react';
import { companyQuests, mockQuests } from '../../data/mockData';
import PixelCard from '../ui/PixelCard';
import DifficultyBadge from '../ui/DifficultyBadge';
import XPBar from '../ui/XPBar';

export default function CompanyQuests() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [tab, setTab] = useState<'my' | 'all'>('my');
  const [newQuest, setNewQuest] = useState({
    title: '',
    description: '',
    difficulty: 'Medium',
    xpReward: '',
    coinReward: '',
    deadline: '',
    category: '',
    maxParticipants: '',
  });

  const allQuests = [...companyQuests, ...mockQuests.slice(0, 3)];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="font-pixel text-sm text-purple-400 neon-purple flex items-center gap-2">
            <span>⚔️</span> QUEST MANAGEMENT
          </h1>
          <p className="font-rajdhani text-gray-400 mt-1">Create and manage epic challenges for adventurers</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="pixel-btn pixel-btn-purple"
        >
          ⚔️ CREATE QUEST
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b-2 border-purple-800">
        {[
          { key: 'my', label: 'MY QUESTS', icon: '🏢' },
          { key: 'all', label: 'QUEST ARENA', icon: '⚔️' },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key as 'my' | 'all')}
            className={`font-pixel text-[9px] px-4 py-2 border-t-2 border-x-2 border-b-0 transition-all -mb-0.5
              ${tab === t.key
                ? 'bg-purple-500/20 border-purple-400 text-purple-300'
                : 'border-purple-800 text-gray-500 hover:text-gray-300'
              }`}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* Quest Stats Banner */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'ACTIVE', value: companyQuests.filter(q => q.status === 'active').length, color: 'text-cyan-400 border-cyan-400', icon: '⚡' },
          { label: 'COMPLETED', value: companyQuests.filter(q => q.status === 'completed').length, color: 'text-green-400 border-green-400', icon: '✅' },
          { label: 'TOTAL PARTICIPANTS', value: companyQuests.reduce((a, q) => a + q.participants, 0), color: 'text-yellow-400 border-yellow-400', icon: '👥' },
          { label: 'XP DISTRIBUTED', value: `${companyQuests.reduce((a, q) => a + q.xpReward, 0).toLocaleString()}`, color: 'text-purple-400 border-purple-400', icon: '⚡' },
        ].map(s => (
          <div key={s.label} className={`bg-[#0a0a1a] border-2 ${s.color} p-3 text-center`}>
            <div className="text-lg">{s.icon}</div>
            <div className={`font-orbitron font-bold text-xl ${s.color.split(' ')[0]}`}>{s.value}</div>
            <div className="font-pixel text-[7px] text-gray-500">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Quest List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {(tab === 'my' ? companyQuests : allQuests).map((quest) => (
          <PixelCard
            key={quest.id}
            color={quest.status === 'completed' ? 'green' : quest.difficulty === 'Legendary' ? 'yellow' : 'purple'}
            className="p-5"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h3 className="font-rajdhani font-bold text-white text-lg leading-tight">{quest.title}</h3>
                <p className="font-rajdhani text-gray-400 text-sm mt-1">{quest.description}</p>
              </div>
              <div className="ml-3 flex flex-col gap-1 items-end">
                <DifficultyBadge difficulty={quest.difficulty} />
                {quest.status === 'completed' && (
                  <span className="font-pixel text-[7px] text-green-400 border border-green-400 px-1">DONE ✓</span>
                )}
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1 mb-3">
              {quest.tags.map(tag => (
                <span key={tag} className="font-pixel text-[7px] bg-purple-900/40 border border-purple-700 text-purple-300 px-2 py-0.5">{tag}</span>
              ))}
            </div>

            {/* Progress */}
            <div className="mb-3">
              <div className="flex justify-between mb-1">
                <span className="font-pixel text-[8px] text-gray-400">PARTICIPANTS</span>
                <span className="font-pixel text-[8px] text-cyan-400">{quest.participants} / {quest.maxParticipants}</span>
              </div>
              <XPBar 
                current={quest.participants} 
                max={quest.maxParticipants} 
                color={quest.status === 'completed' ? 'green' : 'cyan'} 
                showNumbers={false} 
                height="h-3" 
              />
            </div>

            {/* Rewards & Deadline */}
            <div className="flex items-center justify-between">
              <div className="flex gap-3">
                <span className="font-pixel text-[8px] text-yellow-400">⚡ {quest.xpReward} XP</span>
                <span className="font-pixel text-[8px] text-yellow-300">🪙 {quest.coinReward}</span>
              </div>
              <span className="font-pixel text-[7px] text-gray-500">📅 {quest.deadline}</span>
            </div>

            {/* Actions */}
            {tab === 'my' && (
              <div className="flex gap-2 mt-3 border-t border-purple-800 pt-3">
                <button className="flex-1 font-pixel text-[8px] py-1.5 border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all">
                  ✏️ EDIT
                </button>
                <button className="flex-1 font-pixel text-[8px] py-1.5 border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black transition-all">
                  👥 MEMBERS
                </button>
                <button className="flex-1 font-pixel text-[8px] py-1.5 border border-pink-400 text-pink-400 hover:bg-pink-400 hover:text-white transition-all">
                  🗑️ DELETE
                </button>
              </div>
            )}
          </PixelCard>
        ))}
      </div>

      {/* Create Quest Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0f0f2d] border-2 border-purple-400 shadow-[0_0_40px_rgba(180,79,255,0.5)] w-full max-w-lg max-h-[90vh] overflow-y-auto custom-scroll pop-in">
            {/* Modal Header */}
            <div className="border-b-2 border-purple-700 px-6 py-4 flex items-center justify-between">
              <h2 className="font-pixel text-xs text-purple-400">⚔️ CREATE NEW QUEST</h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="font-pixel text-[10px] text-gray-400 hover:text-pink-400 border border-gray-700 hover:border-pink-400 px-2 py-1 transition-all"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="font-pixel text-[8px] text-gray-400 block mb-2">QUEST TITLE</label>
                <input
                  type="text"
                  placeholder="Enter epic quest name..."
                  value={newQuest.title}
                  onChange={e => setNewQuest({...newQuest, title: e.target.value})}
                  className="w-full bg-[#050510] border-2 border-purple-700 text-white font-rajdhani px-3 py-2 focus:border-purple-400 focus:outline-none focus:shadow-[0_0_10px_rgba(180,79,255,0.3)] transition-all"
                />
              </div>

              <div>
                <label className="font-pixel text-[8px] text-gray-400 block mb-2">DESCRIPTION</label>
                <textarea
                  placeholder="Describe the quest objectives..."
                  value={newQuest.description}
                  onChange={e => setNewQuest({...newQuest, description: e.target.value})}
                  rows={3}
                  className="w-full bg-[#050510] border-2 border-purple-700 text-white font-rajdhani px-3 py-2 focus:border-purple-400 focus:outline-none transition-all resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-pixel text-[8px] text-gray-400 block mb-2">DIFFICULTY</label>
                  <select
                    value={newQuest.difficulty}
                    onChange={e => setNewQuest({...newQuest, difficulty: e.target.value})}
                    className="w-full bg-[#050510] border-2 border-purple-700 text-white font-rajdhani px-3 py-2 focus:border-purple-400 focus:outline-none"
                  >
                    {['Easy', 'Medium', 'Hard', 'Legendary'].map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-pixel text-[8px] text-gray-400 block mb-2">CATEGORY</label>
                  <select
                    value={newQuest.category}
                    onChange={e => setNewQuest({...newQuest, category: e.target.value})}
                    className="w-full bg-[#050510] border-2 border-purple-700 text-white font-rajdhani px-3 py-2 focus:border-purple-400 focus:outline-none"
                  >
                    {['Development', 'Design', 'AI/ML', 'Security', 'Analytics', 'Mobile'].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-pixel text-[8px] text-gray-400 block mb-2">XP REWARD</label>
                  <input
                    type="number"
                    placeholder="500"
                    value={newQuest.xpReward}
                    onChange={e => setNewQuest({...newQuest, xpReward: e.target.value})}
                    className="w-full bg-[#050510] border-2 border-yellow-700 text-white font-rajdhani px-3 py-2 focus:border-yellow-400 focus:outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="font-pixel text-[8px] text-gray-400 block mb-2">COIN REWARD</label>
                  <input
                    type="number"
                    placeholder="150"
                    value={newQuest.coinReward}
                    onChange={e => setNewQuest({...newQuest, coinReward: e.target.value})}
                    className="w-full bg-[#050510] border-2 border-yellow-700 text-white font-rajdhani px-3 py-2 focus:border-yellow-400 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-pixel text-[8px] text-gray-400 block mb-2">DEADLINE</label>
                  <input
                    type="date"
                    value={newQuest.deadline}
                    onChange={e => setNewQuest({...newQuest, deadline: e.target.value})}
                    className="w-full bg-[#050510] border-2 border-purple-700 text-white font-rajdhani px-3 py-2 focus:border-purple-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-pixel text-[8px] text-gray-400 block mb-2">MAX PARTICIPANTS</label>
                  <input
                    type="number"
                    placeholder="100"
                    value={newQuest.maxParticipants}
                    onChange={e => setNewQuest({...newQuest, maxParticipants: e.target.value})}
                    className="w-full bg-[#050510] border-2 border-purple-700 text-white font-rajdhani px-3 py-2 focus:border-purple-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 font-pixel text-[8px] py-3 border-2 border-gray-600 text-gray-400 hover:border-pink-400 hover:text-pink-400 transition-all"
                >
                  ✕ CANCEL
                </button>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 pixel-btn pixel-btn-purple py-3"
                >
                  ⚔️ LAUNCH QUEST
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
