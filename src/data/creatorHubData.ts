import { 
  CreatorProfile, 
  CreatorItem, 
  CreatorStatMetric, 
  AnalyticsDataPoint, 
  FeaturedCreator, 
  EarningsRecord, 
  CreatorNotification 
} from '../types/creatorHub';

export const CURRENT_CREATOR_PROFILE: CreatorProfile = {
  id: 'cr-meera-01',
  name: 'Dr. Meera Swaminathan',
  handle: '@meera_deeptech',
  role: 'Senior HealthTech & Quantum Systems Fellow',
  category: 'Science & DeepTech',
  avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
  coverImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=80',
  bio: 'Investigating India’s indigenous quantum computing roadmaps, AI diagnostics in Tier-2 hospitals, and bio-semiconductor innovations for WANTIVA.',
  location: 'Hyderabad / New Delhi',
  website: 'https://wantiva.in/creators/meera-swaminathan',
  twitterHandle: '@meera_swami_sci',
  linkedinHandle: 'meera-swaminathan-phd',
  followersCount: 34820,
  followersFormatted: '34.8K',
  followingCount: 142,
  totalArticlesCount: 48,
  totalViewsFormatted: '842.6K',
  avgEngagementRate: '8.4%',
  statusBadge: 'Verified Pro Creator',
  revSharePercentage: 70,
  joinedDate: 'Joined March 2024',
  verified: true,
  bankDetails: {
    accountHolder: 'Dr. Meera Swaminathan',
    bankName: 'HDFC Bank - HITEC City Branch',
    accountNumberMasked: '•••• •••• •••• 8492',
    ifsc: 'HDFC0001429',
    upiId: 'meeraswami@hdfcbank',
    payoutFrequency: '5th of Every Month (Auto-NEFT)',
    nextPayoutDate: 'Sep 5, 2026'
  }
};

export const CREATOR_STATS_METRICS: CreatorStatMetric[] = [
  {
    id: 'stat-total-content',
    label: 'Total Content',
    value: '48',
    rawNumeric: 48,
    change: '+4 this month',
    isPositive: true,
    timeframe: 'Lifetime assets',
    iconName: 'FileText'
  },
  {
    id: 'stat-published',
    label: 'Published',
    value: '42',
    rawNumeric: 42,
    change: '87.5% live rate',
    isPositive: true,
    timeframe: 'Live on WANTIVA',
    iconName: 'CheckCircle2'
  },
  {
    id: 'stat-drafts',
    label: 'Drafts',
    value: '6',
    rawNumeric: 6,
    change: '2 ready to review',
    isPositive: false,
    timeframe: 'In editorial pipeline',
    iconName: 'Clock'
  },
  {
    id: 'stat-views',
    label: 'Total Views',
    value: '842.6K',
    rawNumeric: 842600,
    change: '+18.4% vs last mo',
    isPositive: true,
    timeframe: 'Last 30 days',
    iconName: 'Eye'
  },
  {
    id: 'stat-engagement',
    label: 'Engagement',
    value: '8.4%',
    rawNumeric: 8.4,
    change: '+1.2% benchmark',
    isPositive: true,
    timeframe: 'Avg read completion',
    iconName: 'Flame'
  },
  {
    id: 'stat-followers',
    label: 'Followers',
    value: '34.8K',
    rawNumeric: 34820,
    change: '+2,140 new',
    isPositive: true,
    timeframe: 'Active subscribers',
    iconName: 'Users'
  }
];

export const RECENT_CREATOR_ITEMS: CreatorItem[] = [
  {
    id: 'cr-item-01',
    title: 'AI Vision Systems Accelerate Early Oncology Screening Across Tier-2 Diagnostic Centers',
    type: 'Article',
    status: 'Published',
    publishedDate: 'Aug 30, 2026',
    publishedTimestamp: Date.now() - 2 * 24 * 3600 * 1000,
    views: 48920,
    viewsFormatted: '48.9K',
    engagementRate: '9.4%',
    readTime: '5 min read',
    thumbnailUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
    category: 'Health & DeepTech',
    summary: 'Clinical trials across 50 regional diagnostic centers demonstrate 98.4% sensitivity in early-stage radiological scans.',
    likes: 3420,
    commentsCount: 184,
    sharesCount: 940,
    estimatedEarnings: '₹14,800',
    tags: ['AI Vision', 'Healthcare', 'Radiology', 'Telangana']
  },
  {
    id: 'cr-item-02',
    title: 'Inside India’s Sovereign 64-Qubit Quantum Processor: What It Means for Cryptography & Defense',
    type: 'Article',
    status: 'Published',
    publishedDate: 'Aug 26, 2026',
    publishedTimestamp: Date.now() - 6 * 24 * 3600 * 1000,
    views: 89400,
    viewsFormatted: '89.4K',
    engagementRate: '11.2%',
    readTime: '7 min read',
    thumbnailUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=600&q=80',
    category: 'Quantum Science',
    summary: 'An exclusive laboratory breakdown of the superconducting qubits fabricated at TIFR and IISc Bengaluru.',
    likes: 6810,
    commentsCount: 392,
    sharesCount: 1850,
    estimatedEarnings: '₹28,600',
    tags: ['Quantum', 'DeepTech', 'IISc', 'Hardware']
  },
  {
    id: 'cr-item-03',
    title: 'The AI Radiologist: How High-Res Neural Networks Assist Rural Doctors (Telugu & English Script)',
    type: 'AI Video',
    status: 'Published',
    publishedDate: 'Aug 21, 2026',
    publishedTimestamp: Date.now() - 11 * 24 * 3600 * 1000,
    views: 62100,
    viewsFormatted: '62.1K',
    engagementRate: '8.8%',
    readTime: '3 min watch',
    thumbnailUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
    category: 'AI Video Breakdown',
    summary: 'Cinematic 3D animation detailing neural convolutional filters processing lung scan micro-densities.',
    likes: 4900,
    commentsCount: 215,
    sharesCount: 1120,
    estimatedEarnings: '₹19,200',
    tags: ['AI Video', 'Medical AI', 'Animation']
  },
  {
    id: 'cr-item-04',
    title: 'Genomic Data Sovereignty in India: The National Genome Sequencing Database Policy Deep Dive',
    type: 'Article',
    status: 'Under Review',
    publishedDate: 'Sep 01, 2026',
    publishedTimestamp: Date.now() - 2 * 3600 * 1000,
    views: 0,
    viewsFormatted: '0',
    engagementRate: '—',
    readTime: '6 min read',
    thumbnailUrl: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=600&q=80',
    category: 'Biotechnology',
    summary: 'Investigation into proposed data escrow rules safeguarding 100,000 sequenced Indian genomes.',
    likes: 0,
    commentsCount: 0,
    sharesCount: 0,
    estimatedEarnings: 'Pending Review',
    tags: ['Genomics', 'Data Privacy', 'Policy']
  },
  {
    id: 'cr-item-05',
    title: 'Synthetic Biology & Cell Agriculture: Lab-Grown Proteins Gaining Regulatory Approvals in 2027',
    type: 'Newsletter Deep Dive',
    status: 'Draft',
    publishedDate: 'Drafted Today',
    publishedTimestamp: Date.now() - 4 * 3600 * 1000,
    views: 0,
    viewsFormatted: '—',
    engagementRate: '—',
    readTime: '4 min draft',
    thumbnailUrl: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=600&q=80',
    category: 'Biotech',
    summary: 'Draft interview with researchers at CCMB Hyderabad on precision fermentation bioreactors.',
    likes: 0,
    commentsCount: 0,
    sharesCount: 0,
    estimatedEarnings: 'Draft',
    tags: ['BioTech', 'CCMB', 'Proteins']
  },
  {
    id: 'cr-item-06',
    title: '60-Second Audio Brief: Breakthrough in Room-Temperature Superconductor Claims from IISc',
    type: 'AI Audio Brief',
    status: 'Published',
    publishedDate: 'Aug 15, 2026',
    publishedTimestamp: Date.now() - 17 * 24 * 3600 * 1000,
    views: 31400,
    viewsFormatted: '31.4K',
    engagementRate: '12.8%',
    readTime: '1:15 min audio',
    thumbnailUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
    category: 'Science Audio',
    summary: 'Neural voiceover synthesis breaking down the crystallography and magnetic levitation proof data.',
    likes: 2180,
    commentsCount: 94,
    sharesCount: 650,
    estimatedEarnings: '₹9,800',
    tags: ['Superconductors', 'Audio Brief', 'IISc']
  }
];

export const ANALYTICS_TREND_DATA: AnalyticsDataPoint[] = [
  { date: 'Aug 10', views: 18400, readers: 14200, engagement: 7.8, earnings: 5400 },
  { date: 'Aug 13', views: 22600, readers: 17800, engagement: 8.1, earnings: 6800 },
  { date: 'Aug 16', views: 31200, readers: 24500, engagement: 8.9, earnings: 9500 },
  { date: 'Aug 19', views: 28900, readers: 22100, engagement: 8.4, earnings: 8700 },
  { date: 'Aug 22', views: 42100, readers: 33400, engagement: 9.6, earnings: 13200 },
  { date: 'Aug 25', views: 58400, readers: 46200, engagement: 10.4, earnings: 18400 },
  { date: 'Aug 28', views: 64200, readers: 51100, engagement: 11.2, earnings: 20100 },
  { date: 'Aug 31', views: 78900, readers: 62800, engagement: 11.8, earnings: 24600 }
];

export const AUDIENCE_REGIONS = [
  { region: 'Telangana & Hyderabad', share: '38%', count: '320.2K readers' },
  { region: 'Andhra Pradesh (Vizag & Vijayawada)', share: '24%', count: '202.1K readers' },
  { region: 'Karnataka & Bengaluru', share: '16%', count: '134.8K readers' },
  { region: 'Delhi-NCR & Northern Hubs', share: '12%', count: '101.1K readers' },
  { region: 'Global NRI Readers (USA / UAE)', share: '10%', count: '84.4K readers' }
];

export const EARNINGS_HISTORY: EarningsRecord[] = [
  {
    id: 'earn-aug-2026',
    month: 'August 2026',
    grossAmount: 68857,
    grossFormatted: '₹68,857',
    netPayout: 48200,
    netFormatted: '₹48,200',
    adRevShare: 24600,
    subscriptionsShare: 18600,
    qualityBonus: 5000,
    status: 'Processing',
    payoutDate: 'Sep 05, 2026',
    transactionRef: 'UPI-WAN-20260831-9821'
  },
  {
    id: 'earn-jul-2026',
    month: 'July 2026',
    grossAmount: 64570,
    grossFormatted: '₹64,570',
    netPayout: 45200,
    netFormatted: '₹45,200',
    adRevShare: 22400,
    subscriptionsShare: 17800,
    qualityBonus: 5000,
    status: 'Paid',
    payoutDate: 'Aug 05, 2026',
    transactionRef: 'NEFT-HDFC-9821039841'
  },
  {
    id: 'earn-jun-2026',
    month: 'June 2026',
    grossAmount: 58850,
    grossFormatted: '₹58,850',
    netPayout: 41200,
    netFormatted: '₹41,200',
    adRevShare: 19800,
    subscriptionsShare: 16400,
    qualityBonus: 5000,
    status: 'Paid',
    payoutDate: 'Jul 05, 2026',
    transactionRef: 'NEFT-HDFC-8721903411'
  },
  {
    id: 'earn-may-2026',
    month: 'May 2026',
    grossAmount: 51710,
    grossFormatted: '₹51,710',
    netPayout: 36200,
    netFormatted: '₹36,200',
    adRevShare: 18100,
    subscriptionsShare: 13100,
    qualityBonus: 5000,
    status: 'Paid',
    payoutDate: 'Jun 05, 2026',
    transactionRef: 'NEFT-HDFC-7612093842'
  }
];

export const FEATURED_CREATORS_LIST: FeaturedCreator[] = [
  {
    id: 'cr-sravan-01',
    name: 'Sravan Kumar Varma',
    handle: '@sravan_techintel',
    role: 'DeepTech & Semiconductor Analyst',
    category: 'Technology & Hardware',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    followers: '28.4K',
    followersNum: 28400,
    isFollowing: true,
    articlesCount: 42,
    topBadge: 'Top Tech Voice',
    verified: true
  },
  {
    id: 'cr-ananya-02',
    name: 'Ananya Sen',
    handle: '@ananya_mediavoice',
    role: 'Digital Media & Policy Fellow',
    category: 'Media & Economy',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    followers: '45.1K',
    followersNum: 45100,
    isFollowing: false,
    articlesCount: 68,
    topBadge: 'Investigative Lead',
    verified: true
  },
  {
    id: 'cr-raghav-03',
    name: 'Raghavendra Rao',
    handle: '@raghav_geoindia',
    role: 'National Geopolitics & Defense Bureau',
    category: 'Defense & Strategy',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    followers: '52.9K',
    followersNum: 52900,
    isFollowing: false,
    articlesCount: 84,
    topBadge: 'Defense Fellow',
    verified: true
  },
  {
    id: 'cr-priya-04',
    name: 'Priya Nambiar',
    handle: '@priya_greenecon',
    role: 'Renewables & Clean Energy Analyst',
    category: 'Green Tech & Markets',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    followers: '19.8K',
    followersNum: 19800,
    isFollowing: true,
    articlesCount: 31,
    topBadge: 'Clean Energy Lead',
    verified: true
  }
];

export const CREATOR_NOTIFICATIONS: CreatorNotification[] = [
  {
    id: 'notif-1',
    title: 'August Payout Initiated',
    message: 'Your net payout of ₹48,200 for August 2026 is scheduled for bank transfer on Sep 5.',
    timeAgo: '15m ago',
    type: 'earning',
    isRead: false
  },
  {
    id: 'notif-2',
    title: 'Editorial Highlight: Front Page Feature',
    message: 'Your deep dive on 64-Qubit Quantum Processors was featured on the WANTIVA national front page.',
    timeAgo: '2h ago',
    type: 'editorial',
    isRead: false
  },
  {
    id: 'notif-3',
    title: 'Milestone: 800K Lifetime Views',
    message: 'Congratulations! Your stories crossed 800,000 verified readers across South Asia.',
    timeAgo: '1d ago',
    type: 'milestone',
    isRead: true
  },
  {
    id: 'notif-4',
    title: 'Reader Discussion Spike',
    message: 'Over 120 comments logged on your AI Radiology Screening story in the last 6 hours.',
    timeAgo: '2d ago',
    type: 'comment',
    isRead: true
  }
];
