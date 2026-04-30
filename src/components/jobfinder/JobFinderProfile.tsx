import { useState } from 'react';
import { mockPlayerStats, mockAchievements } from '../../data/mockData';
import XPBar from '../ui/XPBar';
import PixelCard from '../ui/PixelCard';

const skills = [
  { name: 'React', level: 85, color: 'cyan' },
  { name: 'TypeScript', level: 75, color: 'cyan' },
  { name: 'Node.js', level: 65, color: 'green' },
  { name: 'Python', level: 50, color: 'green' },
  { name: 'UI/UX Design', level: 60, color: 'purple' },
  { name: 'PostgreSQL', level: 55, color: 'yellow' },
];

const colorToXP: Record<string, 'cyan' | 'green' | 'purple' | 'yellow'> = {
  cyan: 'cyan', green: 'green', purple: 'purple', yellow: 'yellow',
};

export default function JobFinderProfile() {
  const stats = mockPlayerStats;
  const [editing, setEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<'info' | 'skills' | 'portfolio'>('info');
  const [profile, setProfile] = useState({
    name: 'Alex Player',
    title: 'Full-Stack Developer & UI/UX Designer',
    bio: 'Passionate adventurer on a quest to build amazing digital experiences. Specializing in React ecosystem and modern web technologies. Always seeking new challenges to level up my skills!',
    location: 'Jakarta, Indonesia',
    email: 'alex.player@questwork.io',
    github: 'github.com/alexplayer',
    linkedin: 'linkedin.com/in/alexplayer',
    portfolio: 'alexplayer.dev',
    available: true,
  });

  const portfolio = [
    { title: '🎮 GameHub Dashboard', desc: 'Analytics dashboard for gaming platform', tags: ['React', 'D3.js', 'TypeScript'], link: '#', img: '📊' },
    { title: '🛒 E-Commerce App', desc: 'Full-stack shopping experience', tags: ['Next.js', 'Node.js', 'PostgreSQL'], link: '#', img: '🛍️' },
    { title: '🤖 AI Chat Interface', desc: 'OpenAI powered chat application', tags: ['React', 'OpenAI API', 'Python'], link: '#', img: '💬' },
  ];

  const unlockedBadges = mockAchievements.filter(a => a.unlocked);

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="relative bg-[#0f0f2d] border-2 border-purple-400 overflow-hidden shadow-[0_0_25px_rgba(180,79,255,0.3)]">
        {/* Banner */}
        <div className="h-28 bg-gradient-to-r from-purple-900/60 via-pink-900/40 to-cyan-900/60 grid-bg relative">
          <div className="absolute inset-0 flex items-center justify-center opacity-10">
            <span className="font-pixel text-4xl text-white">⚡⚡⚡</span>
          </div>
        </div>

        <div className="px-6 pb-6 -mt-10">
          <div className="flex flex-col md:flex-row gap-4 items-start">
            {/* Avatar */}
            <div className="relative">
              <div className="w-20 h-20 border-4 border-purple-400 bg-[#0f0f2d] flex items-center justify-center text-4xl shadow-[0_0_20px_rgba(180,79,255,0.5)]">
                ⚡
              </div>
              <div className="absolute -bottom-1 -right-1 font-pixel text-[7px] bg-purple-400 text-black px-1 py-0.5">LV.{stats.level}</div>
              {profile.available && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-[#0f0f2d] badge-pulse" />
              )}
            </div>

            <div className="flex-1 mt-2">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-pixel text-sm text-white">{profile.name}</h1>
                <span className="font-pixel text-[7px] text-purple-300 border border-purple-500 px-2 py-0.5">{stats.rank}</span>
                {profile.available && (
                  <span className="font-pixel text-[7px] text-green-400 border border-green-400 px-2 py-0.5">🟢 OPEN TO WORK</span>
                )}
              </div>
              <p className="font-rajdhani text-purple-300 mt-1">{profile.title}</p>
              <p className="font-rajdhani text-gray-400 text-sm">📍 {profile.location}</p>

              <div className="flex items-center gap-3 mt-2 flex-wrap">
                <span className="font-pixel text-[8px] text-yellow-400">🪙 {stats.coins} coins</span>
                <span className="font-pixel text-[8px] text-pink-400">🔥 {stats.streak}d streak</span>
                <span className="font-pixel text-[8px] text-cyan-400">⚔️ {stats.questsCompleted} quests</span>
              </div>
            </div>

            <button
              onClick={() => setEditing(!editing)}
              className={`pixel-btn ${editing ? 'pixel-btn-green' : 'pixel-btn-purple'} mt-2`}
            >
              {editing ? '💾 SAVE' : '✏️ EDIT'}
            </button>
          </div>

          {/* XP Bar */}
          <div className="mt-4">
            <div className="flex justify-between mb-1">
              <span className="font-pixel text-[8px] text-gray-400">EXPERIENCE • LEVEL {stats.level}</span>
              <span className="font-pixel text-[8px] text-purple-400">{stats.xp} / {stats.maxXp} XP</span>
            </div>
            <XPBar current={stats.xp} max={stats.maxXp} color="purple" showNumbers={false} height="h-4" />
          </div>

          {/* Achievement Badges Row */}
          <div className="flex gap-2 mt-3 flex-wrap">
            {unlockedBadges.slice(0, 6).map(a => (
              <div key={a.id} title={a.title} className="text-xl border border-yellow-500/50 p-1 bg-yellow-900/10 hover:bg-yellow-900/30 cursor-pointer transition-all">
                {a.icon}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b-2 border-purple-800">
        {[
          { key: 'info', label: 'PROFILE', icon: '👤' },
          { key: 'skills', label: 'SKILLS', icon: '⚡' },
          { key: 'portfolio', label: 'PORTFOLIO', icon: '🎨' },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as typeof activeTab)}
            className={`font-pixel text-[9px] px-4 py-2 border-t-2 border-x-2 border-b-0 transition-all -mb-0.5
              ${activeTab === tab.key
                ? 'bg-purple-500/20 border-purple-400 text-purple-300'
                : 'border-purple-800 text-gray-500 hover:text-gray-300'
              }`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'info' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <PixelCard color="purple" className="p-5">
              <h2 className="font-pixel text-[10px] text-purple-400 mb-4">📖 ABOUT ME</h2>
              {editing ? (
                <textarea
                  rows={4}
                  value={profile.bio}
                  onChange={e => setProfile({...profile, bio: e.target.value})}
                  className="w-full bg-[#050510] border-2 border-purple-700 text-white font-rajdhani px-3 py-2 focus:border-purple-400 focus:outline-none resize-none"
                />
              ) : (
                <p className="font-rajdhani text-gray-300 leading-relaxed">{profile.bio}</p>
              )}
            </PixelCard>

            <PixelCard color="cyan" className="p-5">
              <h2 className="font-pixel text-[10px] text-cyan-400 mb-4">📋 CONTACT INFO</h2>
              {editing ? (
                <div className="space-y-3">
                  {[
                    { label: 'TITLE', key: 'title', placeholder: 'Your professional title' },
                    { label: 'LOCATION', key: 'location', placeholder: 'City, Country' },
                    { label: 'EMAIL', key: 'email', placeholder: 'your@email.com' },
                    { label: 'GITHUB', key: 'github', placeholder: 'github.com/username' },
                    { label: 'LINKEDIN', key: 'linkedin', placeholder: 'linkedin.com/in/username' },
                    { label: 'PORTFOLIO', key: 'portfolio', placeholder: 'yoursite.dev' },
                  ].map(f => (
                    <div key={f.key}>
                      <label className="font-pixel text-[7px] text-gray-400 block mb-1">{f.label}</label>
                      <input
                        type="text"
                        value={profile[f.key as keyof typeof profile] as string}
                        onChange={e => setProfile({...profile, [f.key]: e.target.value})}
                        className="w-full bg-[#050510] border-2 border-cyan-700 text-white font-rajdhani px-3 py-2 focus:border-cyan-400 focus:outline-none text-sm"
                      />
                    </div>
                  ))}
                  <div className="flex items-center gap-3">
                    <input type="checkbox" id="avail" checked={profile.available}
                      onChange={e => setProfile({...profile, available: e.target.checked})}
                      className="w-4 h-4 accent-green-400" />
                    <label htmlFor="avail" className="font-pixel text-[8px] text-gray-400 cursor-pointer">🟢 OPEN TO WORK</label>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  {[
                    { icon: '💼', label: 'Title', value: profile.title },
                    { icon: '📧', label: 'Email', value: profile.email },
                    { icon: '🐙', label: 'GitHub', value: profile.github },
                    { icon: '💼', label: 'LinkedIn', value: profile.linkedin },
                    { icon: '🌐', label: 'Portfolio', value: profile.portfolio },
                  ].map(item => (
                    <div key={item.label} className="flex gap-2 py-2 border-b border-cyan-900/30">
                      <span>{item.icon}</span>
                      <span className="font-pixel text-[7px] text-gray-500 w-20">{item.label}</span>
                      <span className="font-rajdhani text-cyan-300 text-sm">{item.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </PixelCard>
          </div>

          {/* Stats sidebar */}
          <div className="space-y-4">
            <PixelCard color="yellow" className="p-4">
              <h2 className="font-pixel text-[10px] text-yellow-400 mb-3">📊 PLAYER STATS</h2>
              <div className="space-y-3">
                {[
                  { label: 'QUESTS DONE', value: stats.questsCompleted, icon: '⚔️' },
                  { label: 'APPLICATIONS', value: stats.applicationsSubmitted, icon: '💼' },
                  { label: 'ACHIEVEMENTS', value: unlockedBadges.length, icon: '🏆' },
                  { label: 'PROFILE %', value: `${stats.profileCompletion}%`, icon: '👤' },
                  { label: 'COINS EARNED', value: stats.coins.toLocaleString(), icon: '🪙' },
                ].map(s => (
                  <div key={s.label} className="flex justify-between items-center py-2 border-b border-yellow-900/30">
                    <div className="flex items-center gap-2">
                      <span>{s.icon}</span>
                      <span className="font-pixel text-[7px] text-gray-500">{s.label}</span>
                    </div>
                    <span className="font-orbitron font-bold text-yellow-400">{s.value}</span>
                  </div>
                ))}
              </div>
            </PixelCard>

            {/* Profile completion */}
            <PixelCard color="green" className="p-4">
              <h2 className="font-pixel text-[10px] text-green-400 mb-3">✅ PROFILE POWER</h2>
              <div className="text-center mb-3">
                <div className="font-orbitron text-4xl font-bold text-green-400">{stats.profileCompletion}%</div>
                <p className="font-pixel text-[7px] text-gray-500 mt-1">PROFILE COMPLETE</p>
              </div>
              <XPBar current={stats.profileCompletion} max={100} color="green" showNumbers={false} height="h-4" />
              <div className="mt-3 space-y-1">
                {[
                  { item: 'Basic Info', done: true },
                  { item: 'Profile Photo', done: true },
                  { item: 'Bio', done: true },
                  { item: 'Skills (3+)', done: true },
                  { item: 'Portfolio (2+)', done: false },
                  { item: 'Certifications', done: false },
                ].map(item => (
                  <div key={item.item} className="flex items-center gap-2">
                    <span className={item.done ? 'text-green-400' : 'text-gray-600'}>{item.done ? '✅' : '☐'}</span>
                    <span className={`font-pixel text-[7px] ${item.done ? 'text-gray-400' : 'text-gray-600'}`}>{item.item}</span>
                  </div>
                ))}
              </div>
            </PixelCard>
          </div>
        </div>
      )}

      {activeTab === 'skills' && (
        <div className="space-y-4">
          <PixelCard color="purple" className="p-5">
            <h2 className="font-pixel text-[10px] text-purple-400 mb-5">⚡ SKILL TREE</h2>
            <div className="space-y-4">
              {skills.map(skill => (
                <div key={skill.name}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-pixel text-[9px] text-white">{skill.name}</span>
                    <span className={`font-pixel text-[8px] text-${skill.color}-400`}>{skill.level}%</span>
                  </div>
                  <XPBar current={skill.level} max={100} color={colorToXP[skill.color]} showNumbers={false} height="h-4" />
                </div>
              ))}
            </div>
            {editing && (
              <button className="mt-4 font-pixel text-[8px] border-2 border-dashed border-purple-600 text-purple-500 px-4 py-2 w-full hover:border-purple-400 transition-all">
                + ADD SKILL
              </button>
            )}
          </PixelCard>

          {/* Certifications */}
          <PixelCard color="cyan" className="p-5">
            <h2 className="font-pixel text-[10px] text-cyan-400 mb-4">📜 CERTIFICATIONS</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { name: 'React Developer Certification', issuer: 'Meta', year: '2024', icon: '⚛️' },
                { name: 'AWS Cloud Practitioner', issuer: 'Amazon', year: '2024', icon: '☁️' },
                { name: 'Google UX Design', issuer: 'Google', year: '2023', icon: '🎨' },
              ].map(cert => (
                <div key={cert.name} className="bg-[#050510] border border-cyan-800 p-3 hover:border-cyan-500 transition-all">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{cert.icon}</span>
                    <div>
                      <p className="font-pixel text-[8px] text-white">{cert.name}</p>
                      <p className="font-rajdhani text-xs text-cyan-400">{cert.issuer} • {cert.year}</p>
                    </div>
                  </div>
                </div>
              ))}
              {editing && (
                <div className="border-2 border-dashed border-cyan-800 p-3 flex items-center justify-center cursor-pointer hover:border-cyan-500 transition-all">
                  <span className="font-pixel text-[8px] text-cyan-600">+ ADD CERTIFICATION</span>
                </div>
              )}
            </div>
          </PixelCard>
        </div>
      )}

      {activeTab === 'portfolio' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {portfolio.map(project => (
              <PixelCard key={project.title} color="pink" className="p-5 group">
                <div className="text-4xl mb-3 text-center">{project.img}</div>
                <h3 className="font-pixel text-[9px] text-white mb-2">{project.title}</h3>
                <p className="font-rajdhani text-gray-400 text-sm mb-3">{project.desc}</p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {project.tags.map(t => (
                    <span key={t} className="font-pixel text-[7px] bg-pink-900/30 border border-pink-800 text-pink-300 px-1 py-0.5">{t}</span>
                  ))}
                </div>
                <button className="w-full font-pixel text-[8px] py-2 border border-pink-400 text-pink-400 hover:bg-pink-400 hover:text-white transition-all">
                  🔗 VIEW PROJECT
                </button>
              </PixelCard>
            ))}
            {editing && (
              <div className="border-2 border-dashed border-purple-700 bg-purple-900/10 flex flex-col items-center justify-center p-8 cursor-pointer hover:border-purple-500 transition-all min-h-48">
                <span className="text-4xl mb-2">➕</span>
                <span className="font-pixel text-[8px] text-purple-500">ADD PROJECT</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
