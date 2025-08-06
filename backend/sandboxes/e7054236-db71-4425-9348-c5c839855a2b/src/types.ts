export interface Stats {
  totalFollowers: number;
  followerChange: number;
  engagementRate: number;
  engagementChange: number;
  totalReach: number;
  reachChange: number;
  totalImpressions: number;
  impressionsChange: number;
}

export interface FollowerDataPoint {
  month: string;
  followers: number;
}

export interface Post {
  id: string;
  content: string;
  platform: 'Instagram' | 'Twitter' | 'Facebook' | 'LinkedIn';
  likes: number;
  comments: number;
  shares: number;
  date: string;
}

export interface Hashtag {
  tag: string;
  mentions: number;
}

export interface PlatformPerformance {
  name: 'Instagram' | 'Twitter' | 'Facebook' | 'LinkedIn';
  followers: number;
  engagement: number;
}

export interface SocialData {
  stats: Stats;
  followerGrowth: FollowerDataPoint[];
  contentPerformance: Post[];
  hashtagAnalysis: Hashtag[];
  platformPerformance: PlatformPerformance[];
}