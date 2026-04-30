import { useState } from 'react';
import { mockCompanyStats } from '../../data/mockData';
import XPBar from '../ui/XPBar';
import PixelCard from '../ui/PixelCard';

export default function CompanyProfile() {
  const [editing, setEditing] = useState(false);
  const stats = mockCompanyStats;
  const [profile, setProfile] = useState({
    name: 'TechNova Corp',
    tagline: 'Building the Future, One Pixel at a Time',
    industry: 'Technology & Software Development',
    size: '50-200 employees',
    founded: '2018',
    website: 'www.technova.corp',
    location: 'Jakarta, Indonesia',
    description: 'TechNova Corp is a cutting-edge software development company specializing in AI-powered applications, enterprise software, and innovative digital solutions. We believe in gamifying the work experience to attract and retain the best talent.',
    email: 'careers@technova.corp',
    linkedin: 'linkedin.com/company/technova',
  });

  const teamHighlights = [
    { role: 'CEO & Founder', name: 'Alex Quantum', avatar: '🧙', level: 50 },
    { role: 'CTO', name: 'DataDragon X', avatar: '🐉', level: 45 },
    { role: 'Head of Design', name: 'PixelArtist', avatar: '🎨', level: 38 },
    { role: 'Lead Dev', name: 'CyberCode', avatar: '💻', level: 42 },
  ];

  const techStack = ['React', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'Docker', 'AWS', 'Redis', 'GraphQL', 'Kubernetes'];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="relative bg-[#0f0f2d] border-2 border-cyan-400 overflow-hidden shadow-[0_0_25px_rgba(0,245,255,0.3)]">
        {/* Banner */}
        <div className="h-32 bg-gradient-to-r from-cyan-900/60 via-purple-900/60 to-pink-900/60 relative grid-bg">
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-pixel text-[8px] text-cyan-300/30 tracking-[0.5em]">TECHNOVA CORP · SINCE 2018</span>
          </div>
        </div>

        {/* Profile info */}
        <div className="px-6 pb-6 -mt-10">
          <div className="flex flex-col md:flex-row gap-4 items-start">
            <div className="w-20 h-20 border-4 border-cyan-400 bg-[#0f0f2d] flex items-center justify-center text-4xl shadow-[0_0_20px_rgba(0,245,255,0.5)]">
              🏢
            </div>
            <div className="flex-1 mt-2">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="font-pixel text-sm text-white">{profile.name}</h1>
                <span className="font-pixel text-[7px] text-cyan-400 border border-cyan-400 px-2 py-0.5">VERIFIED ✓</span>
                <span className="font-pixel text-[7px] text-yellow-400 border border-yellow-400 px-2 py-0.5">GUILD MASTER</span>
              </div>
              <p className="font-rajdhani text-cyan-300 mt-1">{profile.tagline}</p>
              <p className="font-rajdhani text-gray-400 text-sm">{profile.industry} • {profile.location}</p>
            </div>
            <button
              onClick={() => setEditing(!editing)}
              className={`pixel-btn ${editing ? 'pixel-btn-green' : 'pixel-btn-cyan'} mt-2`}
            >
              {editing ? '💾 SAVE' : '✏️ EDIT'}
            </button>
          </div>

          {/* XP Bar */}
          <div className="mt-4">
            <div className="flex justify-between mb-1">
              <span className="font-pixel text-[8px] text-gray-400">COMPANY LEVEL {stats.level}</span>
              <span className="font-pixel text-[8px] text-cyan-400">{stats.xp.toLocaleString()} XP</span>
            </div>
            <XPBar current={stats.xp} max={stats.maxXp} color="cyan" showNumbers={false} height="h-4" />
          </div>

          {/* Badges */}
          <div className="flex gap-3 mt-4 flex-wrap">
            {['🏢 Founded 2018', '⭐ Top Rated', '🔥 Active Recruiter', '👑 Quest Master', '🌐 Remote Friendly'].map(b => (
              <span key={b} className="font-pixel text-[7px] bg-cyan-900/30 border border-cyan-700 text-cyan-300 px-2 py-1">{b}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Edit form / Info */}
        <div className="lg:col-span-2 space-y-4">
          <PixelCard color="cyan" className="p-5">
            <h2 className="font-pixel text-[10px] text-cyan-400 mb-4 flex items-center gap-2">
              <span>📋</span> COMPANY INFO
            </h2>
            <div className="space-y-3">
              {editing ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                      { label: 'Company Name', key: 'name', placeholder: 'Company Name' },
                      { label: 'Industry', key: 'industry', placeholder: 'Industry' },
                      { label: 'Company Size', key: 'size', placeholder: '50-200 employees' },
                      { label: 'Founded Year', key: 'founded', placeholder: '2018' },
                      { label: 'Website', key: 'website', placeholder: 'www.company.com' },
                      { label: 'Location', key: 'location', placeholder: 'City, Country' },
                      { label: 'Email', key: 'email', placeholder: 'careers@company.com' },
                      { label: 'LinkedIn', key: 'linkedin', placeholder: 'linkedin.com/company/' },
                    ].map(field => (
                      <div key={field.key}>
                        <label className="font-pixel text-[7px] text-gray-400 block mb-1">{field.label.toUpperCase()}</label>
                        <input
                          type="text"
                          value={profile[field.key as keyof typeof profile]}
                          onChange={e => setProfile({...profile, [field.key]: e.target.value})}
                          className="w-full bg-[#050510] border-2 border-cyan-700 text-white font-rajdhani px-3 py-2 focus:border-cyan-400 focus:outline-none text-sm"
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="font-pixel text-[7px] text-gray-400 block mb-1">DESCRIPTION</label>
                    <textarea
                      rows={4}
                      value={profile.description}
                      onChange={e => setProfile({...profile, description: e.target.value})}
                      className="w-full bg-[#050510] border-2 border-cyan-700 text-white font-rajdhani px-3 py-2 focus:border-cyan-400 focus:outline-none text-sm resize-none"
                    />
                  </div>
                  <div>
                    <label className="font-pixel text-[7px] text-gray-400 block mb-1">TAGLINE</label>
                    <input
                      type="text"
                      value={profile.tagline}
                      onChange={e => setProfile({...profile, tagline: e.target.value})}
                      className="w-full bg-[#050510] border-2 border-cyan-700 text-white font-rajdhani px-3 py-2 focus:border-cyan-400 focus:outline-none text-sm"
                    />
                  </div>
                </>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    { label: '🏭 Industry', value: profile.industry },
                    { label: '👥 Team Size', value: profile.size },
                    { label: '📅 Founded', value: profile.founded },
                    { label: '🌐 Website', value: profile.website },
                    { label: '📍 Location', value: profile.location },
                    { label: '📧 Email', value: profile.email },
                  ].map(item => (
                    <div key={item.label} className="bg-[#050510] border border-cyan-900/50 p-3">
                      <div className="font-pixel text-[7px] text-gray-500">{item.label}</div>
                      <div className="font-rajdhani text-white mt-1">{item.value}</div>
                    </div>
                  ))}
                  <div className="md:col-span-2 bg-[#050510] border border-cyan-900/50 p-3">
                    <div className="font-pixel text-[7px] text-gray-500 mb-2">📖 ABOUT US</div>
                    <p className="font-rajdhani text-gray-300 text-sm leading-relaxed">{profile.description}</p>
                  </div>
                </div>
              )}
            </div>
          </PixelCard>

          {/* Tech Stack */}
          <PixelCard color="purple" className="p-5">
            <h2 className="font-pixel text-[10px] text-purple-400 mb-4 flex items-center gap-2">
              <span>⚙️</span> TECH STACK
            </h2>
            <div className="flex flex-wrap gap-2">
              {techStack.map(tech => (
                <span key={tech} className="font-pixel text-[8px] bg-purple-900/40 border border-purple-600 text-purple-300 px-3 py-1.5 hover:bg-purple-500/40 hover:border-purple-400 transition-all cursor-default">
                  {tech}
                </span>
              ))}
              {editing && (
                <button className="font-pixel text-[8px] border-2 border-dashed border-purple-600 text-purple-500 px-3 py-1.5 hover:border-purple-400 transition-all">
                  + ADD
                </button>
              )}
            </div>
          </PixelCard>
        </div>

        {/* Right: Stats & Team */}
        <div className="space-y-4">
          {/* Company Stats */}
          <PixelCard color="yellow" className="p-4">
            <h2 className="font-pixel text-[10px] text-yellow-400 mb-4 flex items-center gap-2">
              <span>📊</span> STATS
            </h2>
            <div className="space-y-3">
              {[
                { label: 'QUEST POSTED', value: stats.questsPosted, icon: '⚔️', color: 'text-purple-400' },
                { label: 'JOBS POSTED', value: stats.jobsPosted, icon: '💼', color: 'text-cyan-400' },
                { label: 'TOTAL HIRES', value: stats.totalHires, icon: '🤝', color: 'text-green-400' },
                { label: 'RATING', value: `${stats.rating}★`, icon: '⭐', color: 'text-yellow-400' },
                { label: 'REPUTATION', value: stats.reputation, icon: '🏅', color: 'text-pink-400' },
              ].map(s => (
                <div key={s.label} className="flex justify-between items-center py-2 border-b border-yellow-900/30">
                  <div className="flex items-center gap-2">
                    <span>{s.icon}</span>
                    <span className="font-pixel text-[7px] text-gray-400">{s.label}</span>
                  </div>
                  <span className={`font-orbitron font-bold ${s.color}`}>{s.value}</span>
                </div>
              ))}
            </div>
          </PixelCard>

          {/* Team Highlights */}
          <PixelCard color="pink" className="p-4">
            <h2 className="font-pixel text-[10px] text-pink-400 mb-4 flex items-center gap-2">
              <span>👥</span> LEADERSHIP
            </h2>
            <div className="space-y-3">
              {teamHighlights.map(member => (
                <div key={member.name} className="flex items-center gap-3 bg-[#050510] p-2 border border-pink-900/30 hover:border-pink-500/50 transition-all">
                  <div className="text-2xl border border-pink-500/50 p-1">{member.avatar}</div>
                  <div>
                    <div className="font-pixel text-[8px] text-white">{member.name}</div>
                    <div className="font-rajdhani text-xs text-gray-400">{member.role}</div>
                    <div className="font-pixel text-[7px] text-pink-400">LVL {member.level}</div>
                  </div>
                </div>
              ))}
            </div>
          </PixelCard>
        </div>
      </div>
    </div>
  );
}
