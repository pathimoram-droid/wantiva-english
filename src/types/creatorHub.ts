export type CreatorHubTab = 
  | 'dashboard'
  | 'create'
  | 'upload'
  | 'my-content'
  | 'drafts'
  | 'published'
  | 'analytics'
  | 'earnings'
  | 'saved'
  | 'profile'
  | 'settings';

export type ContentType = 'Article' | 'AI Video' | 'AI Audio Brief' | 'Infographic' | 'Newsletter Deep Dive';

export type ContentStatus = 'Published' | 'Draft' | 'Under Review' | 'Scheduled';

export interface CreatorItem {
  id: string;
  title: string;
  type: ContentType;
  status: ContentStatus;
  publishedDate: string;
  publishedTimestamp: number;
  views: number;
  viewsFormatted: string;
  engagementRate: string;
  readTime: string;
  thumbnailUrl: string;
  category: string;
  summary: string;
  likes: number;
  commentsCount: number;
  sharesCount: number;
  estimatedEarnings: string;
  tags: string[];
}

export interface CreatorProfile {
  id: string;
  name: string;
  handle: string;
  role: string;
  category: string;
  avatar: string;
  coverImage: string;
  bio: string;
  location: string;
  website: string;
  twitterHandle: string;
  linkedinHandle: string;
  followersCount: number;
  followersFormatted: string;
  followingCount: number;
  totalArticlesCount: number;
  totalViewsFormatted: string;
  avgEngagementRate: string;
  statusBadge: string;
  revSharePercentage: number;
  joinedDate: string;
  verified: boolean;
  bankDetails: {
    accountHolder: string;
    bankName: string;
    accountNumberMasked: string;
    ifsc: string;
    upiId: string;
    payoutFrequency: string;
    nextPayoutDate: string;
  };
}

export interface CreatorStatMetric {
  id: string;
  label: string;
  value: string;
  rawNumeric: number;
  change: string;
  isPositive: boolean;
  timeframe: string;
  iconName: string;
}

export interface AnalyticsDataPoint {
  date: string;
  views: number;
  readers: number;
  engagement: number;
  earnings: number;
}

export interface FeaturedCreator {
  id: string;
  name: string;
  handle: string;
  role: string;
  category: string;
  avatar: string;
  followers: string;
  followersNum: number;
  isFollowing: boolean;
  articlesCount: number;
  topBadge: string;
  verified: boolean;
}

export interface CreatorNotification {
  id: string;
  title: string;
  message: string;
  timeAgo: string;
  type: 'earning' | 'milestone' | 'editorial' | 'comment';
  isRead: boolean;
  actionUrl?: string;
}

export interface EarningsRecord {
  id: string;
  month: string;
  grossAmount: number;
  grossFormatted: string;
  netPayout: number;
  netFormatted: string;
  adRevShare: number;
  subscriptionsShare: number;
  qualityBonus: number;
  status: 'Paid' | 'Processing' | 'Scheduled';
  payoutDate: string;
  transactionRef: string;
}
