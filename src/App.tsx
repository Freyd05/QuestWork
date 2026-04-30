import { useState } from 'react';
import { UserRole, ActiveView } from './types';
import LandingPage from './components/LandingPage';
import Navbar from './components/Navbar';
import CompanyDashboard from './components/company/CompanyDashboard';
import CompanyQuests from './components/company/CompanyQuests';
import CompanyJobs from './components/company/CompanyJobs';
import CompanyProfile from './components/company/CompanyProfile';
import JobFinderDashboard from './components/jobfinder/JobFinderDashboard';
import JobFinderQuests from './components/jobfinder/JobFinderQuests';
import JobFinderAchievements from './components/jobfinder/JobFinderAchievements';
import JobFinderProfile from './components/jobfinder/JobFinderProfile';
import JobFinderJobs from './components/jobfinder/JobFinderJobs';

export default function App() {
  const [role, setRole] = useState<UserRole | null>(null);
  const [activeView, setActiveView] = useState<ActiveView>('landing');

  const handleSelectRole = (selectedRole: UserRole) => {
    setRole(selectedRole);
    setActiveView(selectedRole === 'company' ? 'company-dashboard' : 'jobfinder-dashboard');
  };

  const handleRoleSwitch = () => {
    if (role === 'company') {
      setRole('jobfinder');
      setActiveView('jobfinder-dashboard');
    } else {
      setRole('company');
      setActiveView('company-dashboard');
    }
  };

  // Landing page
  if (!role || activeView === 'landing') {
    return <LandingPage onSelectRole={handleSelectRole} />;
  }

  const renderView = () => {
    switch (activeView) {
      // Company views
      case 'company-dashboard':
        return <CompanyDashboard setActiveView={setActiveView} />;
      case 'company-quests':
        return <CompanyQuests />;
      case 'company-jobs':
        return <CompanyJobs />;
      case 'company-profile':
        return <CompanyProfile />;
      // Job Finder views
      case 'jobfinder-dashboard':
        return <JobFinderDashboard setActiveView={setActiveView} />;
      case 'jobfinder-quests':
        return <JobFinderQuests />;
      case 'jobfinder-jobs':
        return <JobFinderJobs />;
      case 'jobfinder-achievements':
        return <JobFinderAchievements />;
      case 'jobfinder-profile':
        return <JobFinderProfile />;
      default:
        return <JobFinderDashboard setActiveView={setActiveView} />;
    }
  };

  return (
    <div className="min-h-screen stars-bg grid-bg">
      {/* Scanlines effect */}
      <div
        className="fixed inset-0 pointer-events-none z-[9999]"
        style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.05) 2px, rgba(0,0,0,0.05) 4px)',
        }}
      />

      {/* Ambient glow corners */}
      <div className="fixed top-0 left-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-64 h-64 bg-pink-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-64 h-64 bg-yellow-500/5 rounded-full blur-3xl pointer-events-none" />

      <Navbar
        role={role}
        activeView={activeView}
        setActiveView={setActiveView}
        onRoleSwitch={handleRoleSwitch}
      />

      {/* Main content */}
      <main className="pt-24 md:pt-20 pb-8 px-4 max-w-7xl mx-auto">
        {/* Page transition wrapper */}
        <div key={activeView} className="pop-in">
          {renderView()}
        </div>
      </main>

      {/* Bottom arcade border */}
      <div className="fixed bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-cyan-400 to-pink-500 z-50" />

      {/* Version tag */}
      <div className="fixed bottom-2 right-4 font-pixel text-[7px] text-gray-700 pointer-events-none">
        QUESTWORK v1.0.0
      </div>
    </div>
  );
}
