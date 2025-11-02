export interface UserProfile {
  name: string;
  username: string;
  bio: string;
  profilePicture: string;
}

export interface Link {
  id: string;
  title: string;
  url: string;
  clicks: number;
}

export interface Theme {
  id:string;
  name: string;
  gradient: string;
  animated: boolean;
  backgroundUrl?: string;
  textColor: string;
  buttonColor: string;
  buttonTextColor: string;
  buttonHoverColor: string;
  containerClass?: string; // For special animations on the main container
  specialComponent?: 'matrix' | 'particles' | 'smileys'; // For JS/React-based effects
}

export enum ViewMode {
    Mobile = 'mobile',
    Desktop = 'desktop',
}

export type UserType = 'creator' | 'developer' | 'personal';

export interface AnalyticsData {
  totalViews: number;
  totalClicks: number;
  clickThroughRate: number;
  linkClicks: { name: string; clicks: number }[];
  trafficSources: { name: string; value: number }[];
}