/**
 * WANTIVA Automated Data Ingestion - Source Definitions & Category Registry
 * Standardized configuration for Current News, Regional Bureaus, and Future Content Types.
 */

import { CategoryType, LanguageCode } from '../../src/types/news';

export interface NewsSourceDefinition {
  id: string;
  name: string;
  category: CategoryType;
  subCategories: string[];
  region?: 'Telangana' | 'Andhra Pradesh' | 'India' | 'Global';
  language: LanguageCode;
  primarySearchQueries: string[];
  fallbackQueries: string[];
  authoritativeDomains: string[];
  freshnessMaxHours: number; // Maximum age in hours to qualify as "Recent/Current News"
  isRealTimeBreaking: boolean;
  priority: number; // 1 (highest) to 10
}

export interface FutureContentSourceDefinition {
  id: string;
  name: string;
  contentType: 'Food/Recipes' | 'Stories' | 'Education/Information' | 'Facts' | 'Quiz/Games';
  language: LanguageCode;
  discoveryQueries: string[];
  cadence: 'daily' | 'weekly' | 'on_demand';
  outputSchemaType: string;
}

/**
 * 1. Current News Source Registries
 * Configured with dynamic query templates and authority domains
 */
export const CURRENT_NEWS_SOURCES: NewsSourceDefinition[] = [
  {
    id: 'src-breaking-india',
    name: 'India Real-Time Breaking Dispatch',
    category: 'India',
    subCategories: ['National', 'Governance', 'Supreme Court', 'Parliament', 'Security'],
    region: 'India',
    language: 'en',
    primarySearchQueries: [
      'India breaking news today headlines',
      'PIB India government official press release today',
      'India national top news latest developments today'
    ],
    fallbackQueries: ['India news latest updates today PTI ANI'],
    authoritativeDomains: ['pib.gov.in', 'thehindu.com', 'indianexpress.com', 'timesofindia.indiatimes.com', 'ndtv.com'],
    freshnessMaxHours: 4,
    isRealTimeBreaking: true,
    priority: 1
  },
  {
    id: 'src-telangana-regional',
    name: 'Telangana State & Hyderabad Bureau',
    category: 'Telangana',
    subCategories: ['Hyderabad IT Corridor', 'Telangana Cabinet Decisions', 'ORR Life Sciences', 'Irrigation & Agriculture', 'T-Hub Startups'],
    region: 'Telangana',
    language: 'en',
    primarySearchQueries: [
      'Telangana government latest orders announcements today',
      'Hyderabad IT corridor life sciences infrastructure news today',
      'Telangana state master plan development today'
    ],
    fallbackQueries: ['Hyderabad Telangana latest news updates today'],
    authoritativeDomains: ['telangana.gov.in', 'telanganatoday.com', 'thehindu.com', 'deccanchronicle.com'],
    freshnessMaxHours: 12,
    isRealTimeBreaking: true,
    priority: 1
  },
  {
    id: 'src-andhra-regional',
    name: 'Andhra Pradesh & Amaravati Bureau',
    category: 'Andhra Pradesh',
    subCategories: ['Amaravati Capital City', 'Visakhapatnam Port & IT', 'AP Capital Region Development Authority', 'Tirupati & Rayalaseema', 'AP Cabinet'],
    region: 'Andhra Pradesh',
    language: 'en',
    primarySearchQueries: [
      'Andhra Pradesh government Amaravati infrastructure news today',
      'APCRDA Amaravati capital city latest works updates today',
      'Andhra Pradesh cabinet decisions Visakhapatnam port today'
    ],
    fallbackQueries: ['Andhra Pradesh latest news Amaravati Vizag today'],
    authoritativeDomains: ['ap.gov.in', 'thehindu.com', 'deccanchronicle.com', 'newindianexpress.com'],
    freshnessMaxHours: 12,
    isRealTimeBreaking: true,
    priority: 1
  },
  {
    id: 'src-tech-ai',
    name: 'Technology & AI Intelligence Desk',
    category: 'AI',
    subCategories: ['India AI Mission', 'Compute & GPU Hubs', 'Semiconductor Fabs', 'Indic LLMs', 'Cybersecurity', 'T-Hub Ecosystem'],
    region: 'India',
    language: 'en',
    primarySearchQueries: [
      'India AI Mission GPU compute cluster semiconductor news today',
      'India generative AI startups LLM models announcement today',
      'Global artificial intelligence breakthroughs models tech news today'
    ],
    fallbackQueries: ['AI tech news India and global latest updates'],
    authoritativeDomains: ['indiaai.gov.in', 'techcrunch.com', 'venturebeat.com', 'thehindu.com', 'economictimes.indiatimes.com'],
    freshnessMaxHours: 24,
    isRealTimeBreaking: false,
    priority: 2
  },
  {
    id: 'src-business-markets',
    name: 'Indian Markets & Economy Desk',
    category: 'Business',
    subCategories: ['BSE Sensex', 'NSE Nifty', 'RBI Monetary Policy', 'FDI Inflows', 'Corporate Earnings', 'Forex & Gold'],
    region: 'India',
    language: 'en',
    primarySearchQueries: [
      'BSE Sensex NSE Nifty market closing opening trends today',
      'RBI monetary policy inflation GDP growth India news today',
      'India corporate earnings FDI investment announcements today'
    ],
    fallbackQueries: ['India business news share market updates today'],
    authoritativeDomains: ['rbi.org.in', 'economictimes.indiatimes.com', 'livemint.com', 'business-standard.com', 'moneycontrol.com'],
    freshnessMaxHours: 8,
    isRealTimeBreaking: true,
    priority: 2
  },
  {
    id: 'src-science-isro',
    name: 'ISRO & Deep Science Desk',
    category: 'Science',
    subCategories: ['ISRO Space Missions', 'Gaganyaan Program', 'Cryogenic Propulsion', 'Astronomy & Physics', 'Clean Energy'],
    region: 'India',
    language: 'en',
    primarySearchQueries: [
      'ISRO space mission launch Gaganyaan rocket testing today',
      'India scientific research innovation energy breakthrough today'
    ],
    fallbackQueries: ['ISRO latest mission space news update'],
    authoritativeDomains: ['isro.gov.in', 'pib.gov.in', 'thehindu.com', 'nature.com'],
    freshnessMaxHours: 24,
    isRealTimeBreaking: false,
    priority: 3
  },
  {
    id: 'src-sports-cricket',
    name: 'Sports & Cricket Arena',
    category: 'Sports',
    subCategories: ['Team India Cricket', 'IPL Updates', 'Pro Kabaddi', 'Indian Badminton', 'Olympics & Athletics'],
    region: 'India',
    language: 'en',
    primarySearchQueries: [
      'Team India cricket match score tournament results today',
      'BCCI IPL schedule team news sports India today'
    ],
    fallbackQueries: ['India sports cricket latest results news'],
    authoritativeDomains: ['espncricinfo.com', 'bcci.tv', 'thehindu.com', 'olympics.com'],
    freshnessMaxHours: 6,
    isRealTimeBreaking: true,
    priority: 3
  },
  {
    id: 'src-entertainment-cinema',
    name: 'Tollywood & Indian Cinema',
    category: 'Entertainment',
    subCategories: ['Telugu Cinema (Tollywood)', 'Pan-India Box Office', 'OTT Releases', 'Film Industry & Awards'],
    region: 'Telangana',
    language: 'en',
    primarySearchQueries: [
      'Telugu cinema Tollywood box office releases news today',
      'Indian cinema pan-India movies announcements reviews today'
    ],
    fallbackQueries: ['Tollywood Telugu movie news box office today'],
    authoritativeDomains: ['idlebrain.com', 'greatandhra.com', 'thehindu.com', 'variety.com'],
    freshnessMaxHours: 24,
    isRealTimeBreaking: false,
    priority: 4
  },
  {
    id: 'src-world-global',
    name: 'World & Geopolitics Desk',
    category: 'World',
    subCategories: ['Global Geopolitics', 'United Nations', 'International Trade', 'Global Tech & Climate'],
    region: 'Global',
    language: 'en',
    primarySearchQueries: [
      'World top breaking headlines global summit diplomacy today',
      'International economy geopolitical developments today'
    ],
    fallbackQueries: ['World news today top international headlines'],
    authoritativeDomains: ['reuters.com', 'apnews.com', 'bbc.com', 'aljazeera.com'],
    freshnessMaxHours: 8,
    isRealTimeBreaking: true,
    priority: 3
  },
  {
    id: 'src-telugu-edition',
    name: 'WANTIVA తెలుగు న్యూస్ డెస్క్ (Telugu Edition)',
    category: 'Telangana',
    subCategories: ['తెలంగాణ తాజా వార్తలు', 'ఆంధ్రప్రదేశ్ వార్తలు', 'జాతీయ వార్తలు', 'సాంకేతిక పరిజ్ఞానం'],
    region: 'Telangana',
    language: 'te',
    primarySearchQueries: [
      'తెలంగాణ ఆంధ్రప్రదేశ్ తాజా వార్తలు ముఖ్యాంశాలు ఈరోజు',
      'హైదరాబాద్ అమరావతి ప్రభుత్వం తాజా ప్రకటనలు'
    ],
    fallbackQueries: ['తెలుగు తాజా వార్తలు ఈరోజు'],
    authoritativeDomains: ['eenadu.net', 'sakshi.com', 'andhrajyothy.com', 'namasthetelangaana.com'],
    freshnessMaxHours: 12,
    isRealTimeBreaking: true,
    priority: 2
  }
];

/**
 * 2. Future Content Sources Definitions (Food, Stories, Education, Facts, Quiz)
 */
export const FUTURE_CONTENT_SOURCES: FutureContentSourceDefinition[] = [
  {
    id: 'src-future-food-recipes',
    name: 'Indian & Regional Culinary Desk',
    contentType: 'Food/Recipes',
    language: 'en',
    discoveryQueries: [
      'Authentic Telangana and Andhra traditional recipes and culinary heritage',
      'Healthy Indian millet recipes and modern nutrition cooking methods'
    ],
    cadence: 'daily',
    outputSchemaType: 'CulinaryRecipeRecord'
  },
  {
    id: 'src-future-stories',
    name: 'Ground Cultural & Human Stories',
    contentType: 'Stories',
    language: 'en',
    discoveryQueries: [
      'Inspiring Indian rural entrepreneurs innovators grassroots stories',
      'Telangana and Andhra Pradesh cultural heritage untold stories'
    ],
    cadence: 'weekly',
    outputSchemaType: 'HumanStoryRecord'
  },
  {
    id: 'src-future-education',
    name: 'Education, Careers & Exam Insights',
    contentType: 'Education/Information',
    language: 'en',
    discoveryQueries: [
      'UPSC TPSC APPSC examination notifications syllabus updates India',
      'Tech career AI upskilling engineering entrance guidance India'
    ],
    cadence: 'daily',
    outputSchemaType: 'EducationGuidanceRecord'
  },
  {
    id: 'src-future-facts',
    name: 'Verified Facts & Curiosities',
    contentType: 'Facts',
    language: 'en',
    discoveryQueries: [
      'Fascinating verified scientific historical facts India and world',
      'Indian space technology geography unknown verified facts'
    ],
    cadence: 'daily',
    outputSchemaType: 'VerifiedFactRecord'
  },
  {
    id: 'src-future-quiz',
    name: 'Daily Interactive News & Knowledge Quiz',
    contentType: 'Quiz/Games',
    language: 'en',
    discoveryQueries: [
      'Daily current affairs quiz questions India Telangana AP politics tech',
      'General knowledge trivia Indian history science sports'
    ],
    cadence: 'daily',
    outputSchemaType: 'InteractiveQuizRecord'
  }
];
