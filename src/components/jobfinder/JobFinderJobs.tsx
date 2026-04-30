import { useState } from 'react';
import { mockJobs } from '../../data/mockData';
import PixelCard from '../ui/PixelCard';
import { mockPlayerStats } from '../../data/mockData';

const jobTypes = ['All', 'Full-time', 'Part-time', 'Freelance', 'Contract'];

export default function JobFinderJobs() {
  const [typeFilter, setTypeFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [applied, setApplied] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [showModal, setShowModal] = useState<string | null>(null);
  const playerStats = mockPlayerStats;

  const filtered = mockJobs.filter(j => {
    const matchType = typeFilter === 'All' || j.type === typeFilter;
    const matchSearch = j.title.toLowerCase().includes(search.toLowerCase()) || 
                        j.company.toLowerCase().includes(search.toLowerCase()) ||
                        j.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchRemote = !remoteOnly || j.remote;
    return matchType && matchSearch && matchRemote;
  });

  const selectedJob = showModal ? mockJobs.find(j => j.id === showModal) : null;
  const canApply = selectedJob ? playerStats.level >= selectedJob.level : false;

  const typeBadgeColor: Record<string, string> = {
    'Full-time': 'text-green-400 border-green-400 bg-green-900/20',
    'Part-time': 'text-cyan-400 border-cyan-400 bg-cyan-900/20',
    'Freelance': 'text-yellow-400 border-yellow-400 bg-yellow-900/20',
    'Contract': 'text-pink-400 border-pink-400 bg-pink-900/20',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-pixel text-sm text-cyan-400 neon-cyan flex items-center gap-2">
          <span>💼</span> JOB BOARD
        </h1>
        <p className="font-rajdhani text-gray-400 mt-1">Find epic career opportunities that match your level</p>
      </div>

      {/* Player Level Warning */}
      <div className="bg-purple-900/20 border-2 border-purple-600 p-3 flex items-center gap-3">
        <span className="text-2xl">⚡</span>
        <div>
          <p className="font-pixel text-[8px] text-purple-300">YOUR CURRENT LEVEL: {playerStats.level} | XP: {playerStats.xp.toLocaleString()}</p>
          <p className="font-rajdhani text-gray-400 text-sm">Jobs require minimum level to apply. Level up by completing quests!</p>
        </div>
      </div>

      {/* Filters */}
      <div className="space-y-3">
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">🔍</span>
            <input
              type="text"
              placeholder="Search jobs, companies, skills..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-[#0f0f2d] border-2 border-cyan-700 text-white font-rajdhani pl-10 pr-4 py-3 focus:border-cyan-400 focus:outline-none focus:shadow-[0_0_10px_rgba(0,245,255,0.3)] transition-all"
            />
          </div>
          <button
            onClick={() => setRemoteOnly(!remoteOnly)}
            className={`font-pixel text-[8px] px-4 border-2 transition-all whitespace-nowrap
              ${remoteOnly ? 'bg-green-900/40 border-green-400 text-green-300' : 'border-gray-700 text-gray-500 hover:border-green-600'}`}
          >
            🌐 REMOTE
          </button>
        </div>

        <div className="flex gap-2 flex-wrap">
          {jobTypes.map(t => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`font-pixel text-[8px] px-3 py-1.5 border transition-all
                ${typeFilter === t
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                  : 'border-gray-700 text-gray-500 hover:border-gray-500'
                }`}
            >
              {t.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <span className="font-pixel text-[8px] text-gray-500">
          {filtered.length} QUESTS FOUND
        </span>
        <div className="flex gap-2">
          <span className="font-pixel text-[7px] text-green-400">✅ Applied: {applied.length}</span>
          <span className="font-pixel text-[7px] text-yellow-400">⭐ Saved: {saved.length}</span>
        </div>
      </div>

      {/* Job Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map(job => {
          const isApplied = applied.includes(job.id);
          const isSaved = saved.includes(job.id);
          const canApplyToThis = playerStats.level >= job.level;

          return (
            <PixelCard
              key={job.id}
              color={isApplied ? 'green' : canApplyToThis ? 'cyan' : 'default'}
              className={`p-5 ${!canApplyToThis ? 'opacity-70' : ''}`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h3 className="font-rajdhani font-bold text-white text-lg">{job.title}</h3>
                    {job.badge && (
                      <span className="font-pixel text-[7px] text-pink-400 border border-pink-400 px-1">{job.badge}</span>
                    )}
                  </div>
                  <p className="font-pixel text-[8px] text-cyan-400">{job.company}</p>
                </div>
                <div className={`font-pixel text-[7px] border px-2 py-1 ml-2 ${typeBadgeColor[job.type]}`}>
                  {job.type}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 text-sm font-rajdhani text-gray-400 mb-3">
                <span>📍 {job.location}</span>
                <span>💰 {job.salary}</span>
                {job.remote && <span className="text-green-400">🌐 Remote OK</span>}
                <span className="text-gray-500">📅 {job.posted}</span>
              </div>

              {/* Level requirement */}
              <div className="flex items-center gap-2 mb-3">
                <span className={`font-pixel text-[8px] border px-2 py-0.5 ${canApplyToThis ? 'text-yellow-400 border-yellow-500' : 'text-red-400 border-red-500'}`}>
                  {canApplyToThis ? '✅' : '🔒'} LVL {job.level}+ REQUIRED
                </span>
                <span className="font-pixel text-[8px] text-purple-400 border border-purple-500 px-2 py-0.5">
                  ⚡ {job.xpRequired} XP MIN
                </span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-3">
                {job.tags.map(tag => (
                  <span key={tag} className="font-pixel text-[7px] bg-cyan-900/30 border border-cyan-800 text-cyan-400 px-2 py-0.5">{tag}</span>
                ))}
              </div>

              <p className="font-rajdhani text-gray-400 text-sm mb-3 line-clamp-2">{job.description}</p>

              {/* Applicant count */}
              <div className="flex items-center gap-1 mb-3">
                <span className="text-sm">👥</span>
                <span className="font-pixel text-[7px] text-gray-500">{job.applicants} adventurers applied</span>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => setSaved(isSaved ? saved.filter(id => id !== job.id) : [...saved, job.id])}
                  className={`font-pixel text-[8px] px-3 py-2 border transition-all
                    ${isSaved ? 'border-yellow-400 text-yellow-400 bg-yellow-900/20' : 'border-gray-600 text-gray-500 hover:border-yellow-500'}`}
                >
                  {isSaved ? '⭐' : '☆'}
                </button>
                <button
                  onClick={() => setShowModal(job.id)}
                  className="flex-1 font-pixel text-[8px] py-2 border border-cyan-500 text-cyan-400 hover:bg-cyan-500/20 transition-all"
                >
                  👁️ VIEW DETAILS
                </button>
                <button
                  onClick={() => {
                    if (canApplyToThis && !isApplied) {
                      setApplied([...applied, job.id]);
                    }
                  }}
                  disabled={!canApplyToThis || isApplied}
                  className={`flex-1 font-pixel text-[8px] py-2 border transition-all
                    ${isApplied
                      ? 'border-green-400 text-green-400 bg-green-900/20'
                      : canApplyToThis
                        ? 'border-purple-400 text-purple-400 hover:bg-purple-500/20'
                        : 'border-gray-700 text-gray-600 cursor-not-allowed'
                    }`}
                >
                  {isApplied ? '✅ APPLIED' : canApplyToThis ? '🚀 APPLY' : '🔒 LOCKED'}
                </button>
              </div>

              {!canApplyToThis && (
                <p className="font-pixel text-[7px] text-red-400 mt-2 text-center">
                  ⚠️ Need LVL {job.level} to apply (You: LVL {playerStats.level})
                </p>
              )}
            </PixelCard>
          );
        })}
      </div>

      {/* Job Detail Modal */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0f0f2d] border-2 border-cyan-400 shadow-[0_0_40px_rgba(0,245,255,0.5)] w-full max-w-lg max-h-[90vh] overflow-y-auto custom-scroll pop-in">
            <div className="border-b-2 border-cyan-700 px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="font-pixel text-xs text-cyan-400">{selectedJob.title}</h2>
                <p className="font-pixel text-[7px] text-gray-500 mt-1">{selectedJob.company}</p>
              </div>
              <button onClick={() => setShowModal(null)} className="font-pixel text-[10px] text-gray-400 hover:text-pink-400 border border-gray-700 hover:border-pink-400 px-2 py-1 transition-all">✕</button>
            </div>

            <div className="p-6 space-y-4">
              {!canApply && (
                <div className="bg-red-900/20 border border-red-500 p-3">
                  <p className="font-pixel text-[8px] text-red-400">🔒 LEVEL REQUIREMENT NOT MET</p>
                  <p className="font-rajdhani text-sm text-red-300 mt-1">You need Level {selectedJob.level} to apply. Complete more quests to level up!</p>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                <span className={`font-pixel text-[7px] border px-2 py-1 ${typeBadgeColor[selectedJob.type]}`}>{selectedJob.type}</span>
                {selectedJob.remote && <span className="font-pixel text-[7px] text-green-400 border border-green-400 px-2 py-1">🌐 REMOTE</span>}
                {selectedJob.badge && <span className="font-pixel text-[7px] text-pink-400 border border-pink-400 px-2 py-1">{selectedJob.badge}</span>}
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-[#050510] border border-cyan-800 p-2">
                  <p className="font-pixel text-[7px] text-gray-500">LOCATION</p>
                  <p className="font-rajdhani text-white">📍 {selectedJob.location}</p>
                </div>
                <div className="bg-[#050510] border border-cyan-800 p-2">
                  <p className="font-pixel text-[7px] text-gray-500">SALARY</p>
                  <p className="font-rajdhani text-green-400">💰 {selectedJob.salary}</p>
                </div>
                <div className="bg-[#050510] border border-yellow-800 p-2">
                  <p className="font-pixel text-[7px] text-gray-500">MIN LEVEL</p>
                  <p className={`font-orbitron font-bold ${canApply ? 'text-yellow-400' : 'text-red-400'}`}>LVL {selectedJob.level}</p>
                </div>
                <div className="bg-[#050510] border border-purple-800 p-2">
                  <p className="font-pixel text-[7px] text-gray-500">MIN XP</p>
                  <p className="font-orbitron font-bold text-purple-400">⚡ {selectedJob.xpRequired.toLocaleString()}</p>
                </div>
              </div>

              <div>
                <p className="font-pixel text-[8px] text-gray-400 mb-2">REQUIRED SKILLS</p>
                <div className="flex flex-wrap gap-2">
                  {selectedJob.tags.map(t => (
                    <span key={t} className="font-pixel text-[8px] bg-cyan-900/30 border border-cyan-700 text-cyan-300 px-2 py-1">{t}</span>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-pixel text-[8px] text-gray-400 mb-2">DESCRIPTION</p>
                <p className="font-rajdhani text-gray-300 leading-relaxed">{selectedJob.description}</p>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <span>👥</span>
                <span className="font-pixel text-[8px] text-gray-500">{selectedJob.applicants} adventurers applied • Posted {selectedJob.posted}</span>
              </div>

              <div className="flex gap-3">
                <button onClick={() => setShowModal(null)} className="flex-1 font-pixel text-[8px] py-3 border-2 border-gray-600 text-gray-400 hover:border-pink-400 hover:text-pink-400 transition-all">CLOSE</button>
                <button
                  onClick={() => {
                    if (canApply) { setApplied([...applied, selectedJob.id]); setShowModal(null); }
                  }}
                  disabled={!canApply || applied.includes(selectedJob.id)}
                  className={`flex-1 pixel-btn ${canApply && !applied.includes(selectedJob.id) ? 'pixel-btn-cyan' : 'pixel-btn-purple opacity-50 cursor-not-allowed'}`}
                >
                  {applied.includes(selectedJob.id) ? '✅ APPLIED' : canApply ? '🚀 APPLY NOW' : '🔒 LOCKED'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
