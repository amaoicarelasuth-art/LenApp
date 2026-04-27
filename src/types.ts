export type UserRole = 'participant' | 'nurse' | 'doctor' | 'peer_navigator' | 'researcher';
export type InjectionSite = 'GH-Gbagada' | 'GH-Ikorodu' | 'Yaba Youth Clinic';
export type RetentionStatus = 'active' | 'at_risk' | 'disengaged';
export type Tier = 'Bronze' | 'Silver' | 'Gold';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  baselineCompleted: boolean;
  consented: boolean;
  appIcon: 'default' | 'circle' | 'square' | 'abstract';
  peerNavigatorId?: string;
  injectionSite?: InjectionSite;

  // New Research Tracking Fields
  retentionStatus?: RetentionStatus;
  adherenceRate?: number;
  tier?: Tier;
  points?: number;
  streak?: number;
  lowDataMode?: boolean;
  theme?: 'light' | 'dark';
}

export interface Assessment {
  id: string;
  userId: string;
  type: 'baseline' | 'gad7' | 'phq9' | 'risk_barrier';
  score?: number;
  result: any;
  dateCompleted: string;
}

export interface Visit {
  id: string;
  userId: string;
  date: string;
  type: 'injection' | 'follow-up' | 'counseling';
  status: 'scheduled' | 'completed' | 'missed' | 'upcoming';
  location?: InjectionSite;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: string;
  isAudio?: boolean;
  status?: 'pending' | 'sent';
}

export interface PeerNavigator {
  id: string;
  name: string;
  location: string;
}
