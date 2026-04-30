import { useState, useEffect } from 'react';
import { UserRole } from '../types';

interface LandingPageProps {
  onSelectRole: (role: UserRole) => void;
}

const floatingPixels = [
  { x: 10, y: 20, size: 4, color: '#b44fff', delay: 0 },
  { x: 85, y: 15, size: 6, color: '#00f5ff', delay: 0.5 },
  { x: 30, y: 70, size: 3, color: '#ffd700', delay: 1 },
  { x: 70, y: 80, size: 5, color: '#ff006e', delay: 1.5 },
  { x: 50, y: 30, size: 4, color: '#39ff14', delay: 2 },
  { x: 15, y: 55, size: 3, color: '#b44fff', delay: 0.8 },
  { x: 90, y: 60, size: 5, color: '#00f5ff', delay: 1.2 },
  { x: 60, y: 10, size: 4, color: '#ffd700', delay: 0.3 },
];

export default function LandingPage({ onSelectRole }: LandingPageProps) {
  const [titleText, setTitleText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const fullTitle = 'QUESTWORK';

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullTitle.length) {
        setTitleText(fullTitle.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setShowCursor(c => !c), 500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen stars-bg grid-bg relative overflow-hidden flex flex-col items-center justify-center">
      {/* Scanlines */}
      <div className="scanlines pointer-events-none" />

      {/* Floating pixel decorations */}
      {floatingPixels.map((p, i) => (
        <div
          key={i}
          className="absolute rounded-none float"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size * 4}px`,
            height: `${p.size * 4}px`,
            backgroundColor: p.color,
            boxShadow: `0 0 10px ${p.color}`,
            animationDelay: `${p.delay}s`,
            opacity: 0.6,
          }}
        />
      ))}

      {/* Arcade machine frame top */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-purple-500 via-cyan-400 to-pink-500" />

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* INSERT COIN indicator */}
        <div className="mb-6 blink">
          <span className="font-pixel text-[10px] text-yellow-400 neon-yellow border border-yellow-400 px-4 py-2 shadow-[0_0_10px_rgba(255,215,0,0.4)]">
            ▶ INSERT COIN TO START ◀
          </span>
        </div>

        {/* Logo */}
        <div className="mb-4">
          <div className="inline-block">
            <h1 className="font-pixel text-5xl md:text-7xl mb-2" style={{ lineHeight: '1.2' }}>
              <span className="text-purple-400 neon-purple">{titleText}</span>
              <span className={`text-cyan-400 neon-cyan ${showCursor ? 'opacity-100' : 'opacity-0'}`}>_</span>
            </h1>
          </div>
          <div className="font-pixel text-[10px] md:text-xs text-cyan-300 tracking-[0.3em] mt-2">
            ⚡ LEVEL UP YOUR CAREER ⚡
          </div>
        </div>

        {/* Subtitle */}
        <p className="font-rajdhani text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          The world's first <span className="text-yellow-400 font-bold">gamified job platform</span>. Complete quests, earn XP, unlock achievements, and land your dream career — all in one epic adventure!
        </p>

        {/* Hero Image */}
        <div className="flex justify-center mb-8">
          <img 
            src="/images/hero-character.png" 
            alt="Hero Character"
            className="h-32 md:h-48 float object-contain"
            style={{ imageRendering: 'pixelated' }}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>

        {/* Role Selection */}
        <div className="mb-8">
          <h2 className="font-pixel text-xs text-gray-400 mb-6 tracking-widest">— SELECT YOUR CLASS —</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Company Role */}
            <div
              className="group relative bg-[#0f0f2d] border-2 border-cyan-400 p-6 cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(0,245,255,0.5)] shadow-[0_0_15px_rgba(0,245,255,0.2)]"
              onClick={() => onSelectRole('company')}
            >
              {/* Corner decorations */}
              <div className="absolute top-0 left-0 w-3 h-3 bg-cyan-400" />
              <div className="absolute top-0 right-0 w-3 h-3 bg-cyan-400" />
              <div className="absolute bottom-0 left-0 w-3 h-3 bg-cyan-400" />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-cyan-400" />

              <div className="text-5xl mb-4 float" style={{ animationDelay: '0.5s' }}>🏢</div>
              <h3 className="font-pixel text-sm text-cyan-400 neon-cyan mb-2">COMPANY</h3>
              <p className="font-rajdhani text-gray-300 text-sm mb-4">Post quests & jobs, discover talent, manage your company's epic journey</p>
              
              <div className="space-y-1 text-left mb-4">
                {['Post Quests & Challenges', 'Manage Job Listings', 'Company Portfolio', 'Talent Discovery'].map(f => (
                  <div key={f} className="flex items-center gap-2">
                    <span className="text-cyan-400 text-xs">▶</span>
                    <span className="font-pixel text-[8px] text-gray-400">{f}</span>
                  </div>
                ))}
              </div>

              <button className="w-full pixel-btn pixel-btn-cyan text-[9px] group-hover:bg-cyan-400 group-hover:text-black">
                SELECT CLASS
              </button>
            </div>

            {/* Job Finder Role */}
            <div
              className="group relative bg-[#0f0f2d] border-2 border-purple-400 p-6 cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(180,79,255,0.5)] shadow-[0_0_15px_rgba(180,79,255,0.2)]"
              onClick={() => onSelectRole('jobfinder')}
            >
              <div className="absolute top-0 left-0 w-3 h-3 bg-purple-400" />
              <div className="absolute top-0 right-0 w-3 h-3 bg-purple-400" />
              <div className="absolute bottom-0 left-0 w-3 h-3 bg-purple-400" />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-purple-400" />

              <div className="text-5xl mb-4 float">⚡</div>
              <h3 className="font-pixel text-sm text-purple-400 neon-purple mb-2">ADVENTURER</h3>
              <p className="font-rajdhani text-gray-300 text-sm mb-4">Complete quests, earn XP, unlock achievements & level up your career</p>
              
              <div className="space-y-1 text-left mb-4">
                {['Complete Epic Quests', 'Earn XP & Coins', 'Unlock Achievements', 'Portfolio Builder'].map(f => (
                  <div key={f} className="flex items-center gap-2">
                    <span className="text-purple-400 text-xs">▶</span>
                    <span className="font-pixel text-[8px] text-gray-400">{f}</span>
                  </div>
                ))}
              </div>

              <button className="w-full pixel-btn pixel-btn-purple text-[9px] group-hover:bg-purple-500 group-hover:text-white">
                SELECT CLASS
              </button>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="flex flex-wrap justify-center gap-6 text-center">
          {[
            { label: 'ACTIVE PLAYERS', value: '50,000+', icon: '👥', color: 'text-purple-400' },
            { label: 'QUESTS POSTED', value: '2,300+', icon: '⚔️', color: 'text-cyan-400' },
            { label: 'COMPANIES', value: '500+', icon: '🏢', color: 'text-yellow-400' },
            { label: 'XP AWARDED', value: '10M+', icon: '⚡', color: 'text-pink-400' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <div className="text-xl">{stat.icon}</div>
              <div className={`font-orbitron font-bold text-xl ${stat.color}`}>{stat.value}</div>
              <div className="font-pixel text-[7px] text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom arcade border */}
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400" />
    </div>
  );
}
