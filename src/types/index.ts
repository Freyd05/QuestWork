export type UserRole = 'company' | 'jobfinder';
export type ActiveView = 
  | 'landing'
  | 'company-dashboard'
  | 'company-quests'
  | 'company-jobs'
  | 'company-profile'
  | 'jobfinder-dashboard'
  | 'jobfinder-quests'
  | 'jobfinder-achievements'
  | 'jobfinder-profile'
  | 'jobfinder-jobs';

export interface Quest {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  coinReward: number;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Legendary';
  category: string;
  deadline: string;
  status: 'active' | 'completed' | 'expired';
  participants: number;
  maxParticipants: number;
  tags: string[];
  companyName?: string;
  companyLogo?: string;
  progress?: number;
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Freelance' | 'Contract';
  salary: string;
  xpRequired: number;
  level: number;
  tags: string[];
  description: string;
  posted: string;
  applicants: number;
  badge?: string;
  remote: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  unlocked: boolean;
  unlockedDate?: string;
  xpReward: number;
  progress?: number;
  maxProgress?: number;
}

export interface PlayerStats {
  level: number;
  xp: number;
  maxXp: number;
  coins: number;
  rank: string;
  questsCompleted: number;
  applicationsSubmitted: number;
  profileCompletion: number;
  badges: string[];
  streak: number;
}

export interface CompanyStats {
  level: number;
  xp: number;
  maxXp: number;
  rating: number;
  questsPosted: number;
  jobsPosted: number;
  totalHires: number;
  reputation: number;
  badges: string[];
}
