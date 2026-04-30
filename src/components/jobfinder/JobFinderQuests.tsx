import { useState } from 'react';
import { mockQuests } from '../../data/mockData';
import PixelCard from '../ui/PixelCard';
import DifficultyBadge from '../ui/DifficultyBadge';
import XPBar from '../ui/XPBar';

const categories = ['All', 'Development', 'Design', 'AI/ML', 'Security', 'Analytics', 'Mobile'];
const difficulties = ['All', 'Easy', 'Medium', 'Hard', 'Legendary'];

export default function JobFinderQuests() {
  const [category, setCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [search, setSearch] = useState('');
  const [joined, setJoined] = useState<string[]>([]);
  const [showDetail, setShowDetail] = useState<string | null>(null);

  const filtered = mockQuests.filter(q => {
    const matchCat = category === 'All' || q.category === category;
    const matchDiff = difficulty === 'All' || q.difficulty === difficulty;
    const matchSearch = q.title.toLowerCase().includes(search.toLowerCase()) ||
      q.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchDiff && matchSearch;
  });

  const selectedQuest = showDetail ? mockQuests.find(q => q.id === showDetail) : null;

  const difficultyColorMap: Record<string, string> = {
    Easy: 'text-green-400 border-green-400',
    Medium: 'text-yellow-400 border-yellow-400',
    Hard: 'text-orange-400 border-orange-400',
    Legendary: 'text-purple-400 border-purple-400',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-pixel text-sm text-purple-400 neon-purple flex items-center gap-2">
          <span>⚔️</span> QUEST ARENA
        </h1>
        <p className="font-rajdhani text-gray-400 mt-1">Complete quests to earn XP, coins, and unlock achievements</p>
      </div>

      {/* XP Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'AVAILABLE', value: mockQuests.filter(q => q.status === 'active').length, icon: '⚔️', color: 'text-purple-400 border-purple-400' },
          { label: 'JOINED', value: joined.length, icon: '✅', color: 'text-green-400 border-green-400' },
          { label: 'TOTAL XP POOL', value: `${mockQuests.reduce((a,q) => a + q.xpReward, 0).toLocaleString()}`, icon: '⚡', color: 'text-yellow-400 border-yellow-400' },
          { label: 'TOTAL COINS', value: mockQuests.reduce((a,q) => a + q.coinReward, 0), icon: '🪙', color: 'text-cyan-400 border-cyan-400' },
        ].map(s => (
          <div key={s.label} className={`bg-[#0a0a1a] border-2 ${s.color} p-3 text-center`}>
            <div className="text-xl">{s.icon}</div>
            <div className={`font-orbitron font-bold text-xl ${s.color.split(' ')[0]}`}>{s.value}</div>
            <div className="font-pixel text-[7px] text-gray-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="space-y-3">
        {/* Search */}
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">🔍</span>
          <input
            type="text"
            placeholder="Search quests..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-[#0f0f2d] border-2 border-purple-700 text-white font-rajdhani pl-10 pr-4 py-3 focus:border-purple-400 focus:outline-none focus:shadow-[0_0_10px_rgba(180,79,255,0.3)] transition-all"
          />
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 flex-wrap">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`font-pixel text-[8px] px-3 py-1.5 border transition-all
                ${category === c
                  ? 'bg-purple-500/20 border-purple-400 text-purple-300 shadow-[0_0_8px_rgba(180,79,255,0.4)]'
                  : 'border-gray-700 text-gray-500 hover:border-gray-500'
                }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Difficulty Filter */}
        <div className="flex gap-2 flex-wrap">
          {difficulties.map(d => (
            <button
              key={d}
              onClick={() => setDifficulty(d)}
              className={`font-pixel text-[8px] px-3 py-1.5 border transition-all
                ${difficulty === d
                  ? `${difficultyColorMap[d] || 'text-cyan-400 border-cyan-400'} bg-current/10`
                  : 'border-gray-700 text-gray-600 hover:border-gray-500'
                }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Quest Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map(quest => {
          const isJoined = joined.includes(quest.id);
          const spotsLeft = quest.maxParticipants - quest.participants;
          
          return (
            <PixelCard
              key={quest.id}
              color={quest.difficulty === 'Legendary' ? 'yellow' : quest.difficulty === 'Hard' ? 'pink' : 'purple'}
              className="p-5 relative overflow-hidden"
            >
              {/* Difficulty glow */}
              {quest.difficulty === 'Legendary' && (
                <div className="absolute top-0 right-0 w-20 h-20 bg-yellow-400/5 blur-2xl" />
              )}

              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {quest.companyLogo && <span className="text-xl">{quest.companyLogo}</span>}
                    <div>
                      <h3 className="font-rajdhani font-bold text-white text-base">{quest.title}</h3>
                      {quest.companyName && (
                        <p className="font-pixel text-[7px] text-gray-500">{quest.companyName}</p>
                      )}
                    </div>
                  </div>
                </div>
                <DifficultyBadge difficulty={quest.difficulty} />
              </div>

              <p className="font-rajdhani text-gray-400 text-sm mb-3 line-clamp-2">{quest.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-3">
                {quest.tags.map(tag => (
                  <span key={tag} className="font-pixel text-[7px] bg-purple-900/30 border border-purple-800 text-purple-300 px-2 py-0.5">{tag}</span>
                ))}
              </div>

              {/* Participants */}
              <div className="mb-3">
                <div className="flex justify-between mb-1">
                  <span className="font-pixel text-[7px] text-gray-500">PARTICIPANTS</span>
                  <span className="font-pixel text-[7px] text-cyan-400">{quest.participants}/{quest.maxParticipants}</span>
                </div>
                <XPBar current={quest.participants} max={quest.maxParticipants} color="cyan" showNumbers={false} height="h-2" />
                <p className="font-pixel text-[7px] text-orange-400 mt-1">
                  {spotsLeft > 10 ? `${spotsLeft} spots left` : spotsLeft > 0 ? `⚠️ Only ${spotsLeft} spots left!` : '🔒 FULL'}
                </p>
              </div>

              {/* Rewards */}
              <div className="flex gap-3 mb-3">
                <div className="flex items-center gap-1 bg-yellow-900/20 border border-yellow-800 px-2 py-1">
                  <span className="text-xs">⚡</span>
                  <span className="font-pixel text-[8px] text-yellow-400">{quest.xpReward} XP</span>
                </div>
                <div className="flex items-center gap-1 bg-yellow-900/20 border border-yellow-800 px-2 py-1">
                  <span className="text-xs">🪙</span>
                  <span className="font-pixel text-[8px] text-yellow-300">{quest.coinReward} coins</span>
                </div>
                <div className="flex items-center gap-1 bg-gray-900/20 border border-gray-800 px-2 py-1 ml-auto">
                  <span className="text-xs">📅</span>
                  <span className="font-pixel text-[7px] text-gray-500">{quest.deadline}</span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-2">
                <button
                  onClick={() => setShowDetail(quest.id)}
                  className="flex-1 font-pixel text-[8px] py-2 border border-cyan-500 text-cyan-400 hover:bg-cyan-500/20 transition-all"
                >
                  👁️ DETAILS
                </button>
                <button
                  onClick={() => {
                    if (isJoined) {
                      setJoined(joined.filter(id => id !== quest.id));
                    } else {
                      setJoined([...joined, quest.id]);
                    }
                  }}
                  className={`flex-1 font-pixel text-[8px] py-2 border transition-all
                    ${isJoined
                      ? 'border-green-400 text-green-400 bg-green-900/20'
                      : spotsLeft === 0
                        ? 'border-gray-600 text-gray-600 cursor-not-allowed'
                        : 'border-purple-400 text-purple-400 hover:bg-purple-500/20'
                    }`}
                  disabled={spotsLeft === 0 && !isJoined}
                >
                  {isJoined ? '✅ JOINED' : spotsLeft === 0 ? '🔒 FULL' : '⚔️ JOIN QUEST'}
                </button>
              </div>
            </PixelCard>
          );
        })}
      </div>

      {/* Quest Detail Modal */}
      {selectedQuest && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0f0f2d] border-2 border-purple-400 shadow-[0_0_40px_rgba(180,79,255,0.5)] w-full max-w-lg max-h-[90vh] overflow-y-auto custom-scroll pop-in">
            <div className="border-b-2 border-purple-700 px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="font-pixel text-xs text-purple-400">{selectedQuest.title}</h2>
                <p className="font-pixel text-[7px] text-gray-500 mt-1">{selectedQuest.companyName}</p>
              </div>
              <button onClick={() => setShowDetail(null)} className="font-pixel text-[10px] text-gray-400 hover:text-pink-400 border border-gray-700 hover:border-pink-400 px-2 py-1 transition-all">✕</button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex gap-3">
                <DifficultyBadge difficulty={selectedQuest.difficulty} />
                <span className="font-pixel text-[7px] text-gray-500 border border-gray-700 px-2 py-1">{selectedQuest.category}</span>
              </div>

              <p className="font-rajdhani text-gray-300 leading-relaxed">{selectedQuest.description}</p>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#050510] border border-yellow-700 p-3 text-center">
                  <div className="text-xl">⚡</div>
                  <div className="font-orbitron font-bold text-xl text-yellow-400">{selectedQuest.xpReward}</div>
                  <div className="font-pixel text-[7px] text-gray-500">XP REWARD</div>
                </div>
                <div className="bg-[#050510] border border-yellow-700 p-3 text-center">
                  <div className="text-xl">🪙</div>
                  <div className="font-orbitron font-bold text-xl text-yellow-300">{selectedQuest.coinReward}</div>
                  <div className="font-pixel text-[7px] text-gray-500">COINS</div>
                </div>
              </div>

              <div>
                <p className="font-pixel text-[8px] text-gray-400 mb-2">REQUIRED SKILLS</p>
                <div className="flex flex-wrap gap-2">
                  {selectedQuest.tags.map(t => (
                    <span key={t} className="font-pixel text-[8px] bg-purple-900/40 border border-purple-700 text-purple-300 px-2 py-1">{t}</span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="bg-[#050510] border border-purple-800 p-2 text-center">
                  <div className="font-pixel text-[7px] text-gray-500">PARTICIPANTS</div>
                  <div className="font-orbitron text-purple-400">{selectedQuest.participants}</div>
                </div>
                <div className="bg-[#050510] border border-purple-800 p-2 text-center">
                  <div className="font-pixel text-[7px] text-gray-500">MAX</div>
                  <div className="font-orbitron text-purple-400">{selectedQuest.maxParticipants}</div>
                </div>
                <div className="bg-[#050510] border border-purple-800 p-2 text-center">
                  <div className="font-pixel text-[7px] text-gray-500">DEADLINE</div>
                  <div className="font-orbitron text-purple-400 text-xs">{selectedQuest.deadline}</div>
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={() => setShowDetail(null)} className="flex-1 font-pixel text-[8px] py-3 border-2 border-gray-600 text-gray-400 hover:border-pink-400 hover:text-pink-400 transition-all">CLOSE</button>
                <button
                  onClick={() => {
                    if (!joined.includes(selectedQuest.id)) setJoined([...joined, selectedQuest.id]);
                    setShowDetail(null);
                  }}
                  className="flex-1 pixel-btn pixel-btn-purple"
                >
                  ⚔️ JOIN NOW
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
