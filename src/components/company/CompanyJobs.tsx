import { useState } from 'react';
import { mockJobs } from '../../data/mockData';
import PixelCard from '../ui/PixelCard';

export default function CompanyJobs() {
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState<string>('all');
  const [newJob, setNewJob] = useState({
    title: '', location: '', type: 'Full-time', salary: '', description: '', tags: '', level: '', remote: false,
  });

  const types = ['all', 'Full-time', 'Part-time', 'Freelance', 'Contract'];
  const filtered = filter === 'all' ? mockJobs : mockJobs.filter(j => j.type === filter);

  const typeBadgeColor: Record<string, string> = {
    'Full-time': 'text-green-400 border-green-400 bg-green-900/20',
    'Part-time': 'text-cyan-400 border-cyan-400 bg-cyan-900/20',
    'Freelance': 'text-yellow-400 border-yellow-400 bg-yellow-900/20',
    'Contract': 'text-pink-400 border-pink-400 bg-pink-900/20',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="font-pixel text-sm text-cyan-400 neon-cyan flex items-center gap-2">
            <span>💼</span> JOB MANAGEMENT
          </h1>
          <p className="font-rajdhani text-gray-400 mt-1">Manage your active job listings and attract top adventurers</p>
        </div>
        <button onClick={() => setShowModal(true)} className="pixel-btn pixel-btn-cyan">
          💼 POST NEW JOB
        </button>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'ACTIVE JOBS', value: mockJobs.length, icon: '💼', color: 'text-cyan-400 border-cyan-400' },
          { label: 'TOTAL APPLICANTS', value: mockJobs.reduce((a, j) => a + j.applicants, 0), icon: '👥', color: 'text-purple-400 border-purple-400' },
          { label: 'REMOTE JOBS', value: mockJobs.filter(j => j.remote).length, icon: '🌐', color: 'text-green-400 border-green-400' },
          { label: 'AVG APPLICANTS', value: Math.round(mockJobs.reduce((a, j) => a + j.applicants, 0) / mockJobs.length), icon: '📊', color: 'text-yellow-400 border-yellow-400' },
        ].map(s => (
          <div key={s.label} className={`bg-[#0a0a1a] border-2 ${s.color} p-3 text-center`}>
            <div className="text-xl">{s.icon}</div>
            <div className={`font-orbitron font-bold text-2xl ${s.color.split(' ')[0]}`}>{s.value}</div>
            <div className="font-pixel text-[7px] text-gray-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {types.map(t => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`font-pixel text-[8px] px-3 py-1.5 border transition-all
              ${filter === t
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-[0_0_8px_rgba(0,245,255,0.4)]'
                : 'border-gray-700 text-gray-500 hover:border-gray-500 hover:text-gray-300'
              }`}
          >
            {t.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Job Listings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((job) => (
          <PixelCard key={job.id} color="cyan" className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-rajdhani font-bold text-white text-lg">{job.title}</h3>
                  {job.badge && (
                    <span className="font-pixel text-[7px] text-pink-400 border border-pink-400 px-1">{job.badge}</span>
                  )}
                </div>
                <p className="font-rajdhani text-cyan-400 text-sm">{job.company}</p>
              </div>
              <div className={`font-pixel text-[7px] border px-2 py-1 ${typeBadgeColor[job.type] || 'text-gray-400 border-gray-400'}`}>
                {job.type}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 text-sm font-rajdhani text-gray-400 mb-3">
              <span>📍 {job.location}</span>
              <span>💰 {job.salary}</span>
              {job.remote && <span className="text-green-400">🌐 Remote OK</span>}
            </div>

            <div className="flex items-center gap-2 mb-3">
              <span className="font-pixel text-[8px] text-yellow-400 border border-yellow-500 px-2 py-0.5">LVL {job.level}+ REQ</span>
              <span className="font-pixel text-[8px] text-purple-400 border border-purple-500 px-2 py-0.5">⚡ {job.xpRequired} XP MIN</span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1 mb-3">
              {job.tags.map(tag => (
                <span key={tag} className="font-pixel text-[7px] bg-cyan-900/30 border border-cyan-800 text-cyan-400 px-2 py-0.5">{tag}</span>
              ))}
            </div>

            <p className="font-rajdhani text-gray-400 text-sm mb-3 line-clamp-2">{job.description}</p>

            <div className="flex items-center justify-between border-t border-cyan-900/50 pt-3">
              <div className="flex items-center gap-1 text-sm text-gray-500">
                <span>👥</span>
                <span className="font-pixel text-[8px]">{job.applicants} APPLICANTS</span>
              </div>
              <div className="flex gap-2">
                <button className="font-pixel text-[8px] px-3 py-1.5 border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all">
                  👁️ VIEW
                </button>
                <button className="font-pixel text-[8px] px-3 py-1.5 border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black transition-all">
                  ✏️ EDIT
                </button>
                <button className="font-pixel text-[8px] px-3 py-1.5 border border-pink-400 text-pink-400 hover:bg-pink-400 hover:text-white transition-all">
                  🗑️
                </button>
              </div>
            </div>
          </PixelCard>
        ))}
      </div>

      {/* Create Job Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#0f0f2d] border-2 border-cyan-400 shadow-[0_0_40px_rgba(0,245,255,0.5)] w-full max-w-lg max-h-[90vh] overflow-y-auto custom-scroll pop-in">
            <div className="border-b-2 border-cyan-700 px-6 py-4 flex items-center justify-between">
              <h2 className="font-pixel text-xs text-cyan-400">💼 POST NEW JOB</h2>
              <button onClick={() => setShowModal(false)} className="font-pixel text-[10px] text-gray-400 hover:text-pink-400 border border-gray-700 hover:border-pink-400 px-2 py-1 transition-all">✕</button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="font-pixel text-[8px] text-gray-400 block mb-2">JOB TITLE</label>
                <input type="text" placeholder="e.g. Senior Frontend Developer" value={newJob.title}
                  onChange={e => setNewJob({...newJob, title: e.target.value})}
                  className="w-full bg-[#050510] border-2 border-cyan-700 text-white font-rajdhani px-3 py-2 focus:border-cyan-400 focus:outline-none transition-all" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-pixel text-[8px] text-gray-400 block mb-2">JOB TYPE</label>
                  <select value={newJob.type} onChange={e => setNewJob({...newJob, type: e.target.value})}
                    className="w-full bg-[#050510] border-2 border-cyan-700 text-white font-rajdhani px-3 py-2 focus:outline-none">
                    {['Full-time', 'Part-time', 'Freelance', 'Contract'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="font-pixel text-[8px] text-gray-400 block mb-2">LOCATION</label>
                  <input type="text" placeholder="City or Remote" value={newJob.location}
                    onChange={e => setNewJob({...newJob, location: e.target.value})}
                    className="w-full bg-[#050510] border-2 border-cyan-700 text-white font-rajdhani px-3 py-2 focus:border-cyan-400 focus:outline-none" />
                </div>
              </div>

              <div>
                <label className="font-pixel text-[8px] text-gray-400 block mb-2">SALARY RANGE</label>
                <input type="text" placeholder="e.g. Rp 15-25 Juta/Bulan" value={newJob.salary}
                  onChange={e => setNewJob({...newJob, salary: e.target.value})}
                  className="w-full bg-[#050510] border-2 border-yellow-700 text-white font-rajdhani px-3 py-2 focus:border-yellow-400 focus:outline-none" />
              </div>

              <div>
                <label className="font-pixel text-[8px] text-gray-400 block mb-2">DESCRIPTION</label>
                <textarea rows={3} placeholder="Describe the role and requirements..."
                  value={newJob.description} onChange={e => setNewJob({...newJob, description: e.target.value})}
                  className="w-full bg-[#050510] border-2 border-cyan-700 text-white font-rajdhani px-3 py-2 focus:border-cyan-400 focus:outline-none resize-none" />
              </div>

              <div>
                <label className="font-pixel text-[8px] text-gray-400 block mb-2">SKILL TAGS (comma-separated)</label>
                <input type="text" placeholder="React, TypeScript, Node.js" value={newJob.tags}
                  onChange={e => setNewJob({...newJob, tags: e.target.value})}
                  className="w-full bg-[#050510] border-2 border-cyan-700 text-white font-rajdhani px-3 py-2 focus:border-cyan-400 focus:outline-none" />
              </div>

              <div className="flex items-center gap-3">
                <input type="checkbox" id="remote" checked={newJob.remote}
                  onChange={e => setNewJob({...newJob, remote: e.target.checked})}
                  className="w-4 h-4 accent-cyan-400" />
                <label htmlFor="remote" className="font-pixel text-[8px] text-gray-400 cursor-pointer">🌐 REMOTE WORK ALLOWED</label>
              </div>

              <div className="flex gap-3 pt-2">
                <button onClick={() => setShowModal(false)}
                  className="flex-1 font-pixel text-[8px] py-3 border-2 border-gray-600 text-gray-400 hover:border-pink-400 hover:text-pink-400 transition-all">
                  ✕ CANCEL
                </button>
                <button onClick={() => setShowModal(false)} className="flex-1 pixel-btn pixel-btn-cyan py-3">
                  💼 POST JOB
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
