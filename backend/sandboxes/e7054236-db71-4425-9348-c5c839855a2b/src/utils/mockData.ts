import { SocialData } from '../types';

export const mockSocialData: SocialData = {
  stats: {
    totalFollowers: 125880,
    followerChange: 5.2,
    engagementRate: 2.7,
    engagementChange: -0.3,
    totalReach: 785120,
    reachChange: 12.1,
    totalImpressions: 1230450,
    impressionsChange: 8.9,
  },
  followerGrowth: [
    { month: 'Jan', followers: 5000 },
    { month: 'Feb', followers: 5500 },
    { month: 'Mar', followers: 6200 },
    { month: 'Apr', followers: 7100 },
    { month: 'May', followers: 8000 },
    { month: 'Jun', followers: 8900 },
    { month: 'Jul', followers: 9500 },
    { month: 'Aug', followers: 10200 },
  ],
  contentPerformance: [
    { id: 'p1', content: 'Exciting product launch announcement!...', platform: 'Instagram', likes: 1200, comments: 250, shares: 80, date: '2023-08-15' },
    { id: 'p2', content: 'Our team just won an award! #TeamSpirit...', platform: 'LinkedIn', likes: 850, comments: 120, shares: 45, date: '2023-08-14' },
    { id: 'p3', content: 'Quick thoughts on the new industry trends...', platform: 'Twitter', likes: 350, comments: 80, shares: 150, date: '2023-08-12' },
    { id: 'p4', content: 'Behind the scenes look at our office...', platform: 'Facebook', likes: 980, comments: 180, shares: 60, date: '2023-08-10' },
    { id: 'p5', content: 'Celebrating 100k followers! Thank you!...', platform: 'Instagram', likes: 2500, comments: 800, shares: 120, date: '2023-08-08' },
  ],
  hashtagAnalysis: [
    { tag: '#Innovation', mentions: 120 },
    { tag: '#Tech', mentions: 98 },
    { tag: '#FutureOfWork', mentions: 85 },
    { tag: '#DigitalTransformation', mentions: 72 },
    { tag: '#Marketing', mentions: 65 },
  ],
  platformPerformance: [
    { name: 'Instagram', followers: 65000, engagement: 3.5 },
    { name: 'Twitter', followers: 25000, engagement: 1.8 },
    { name: 'Facebook', followers: 20880, engagement: 2.1 },
    { name: 'LinkedIn', followers: 15000, engagement: 4.2 },
  ],
};