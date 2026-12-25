import { NewsArticle, BreakingNewsItem, MarketIndex, CreatorSpotlight, AIToolFeature } from '../types/news';
import { EXTENDED_NEWS_ARTICLES } from './extendedNewsArticles';
import { MORE_CATEGORIES_ARTICLES } from './moreCategoriesArticles';
import { DOMAIN_CATEGORIES_ARTICLES } from './lifestyleSportsEntertainmentArticles';
import { ENTERTAINMENT_HEALTH_EDUCATION_ARTICLES } from './entertainmentHealthEducationArticles';
import { LIFESTYLE_TRENDING_ARTICLES } from './lifestyleTrendingArticles';
import { YOGA_ARTICLES } from './yogaArticles';

export const BREAKING_NEWS_ITEMS: BreakingNewsItem[] = [
  {
    id: 'brk-1',
    text: 'India AI Mission: Hyderabad and Bengaluru to host world-class 10,000 GPU AI Research Hubs',
    category: 'AI & Tech',
    timeAgo: '4m ago',
    linkId: 'art-ai-gpu-hub',
    isUrgent: true,
  },
  {
    id: 'brk-2',
    text: 'Telangana announces New Green Industrial Corridor along Hyderabad ORR with $3.5B investment commitments',
    category: 'Telangana',
    timeAgo: '18m ago',
    linkId: 'art-telangana-corridor',
  },
  {
    id: 'brk-3',
    text: 'Andhra Pradesh fast-tracks Amaravati Phase 2 infrastructure roadmap; world architects onboarded',
    category: 'Andhra Pradesh',
    timeAgo: '32m ago',
    linkId: 'art-amaravati-phase2',
  },
  {
    id: 'brk-4',
    text: 'Sensex rallies 540 points led by Tech and Renewable Energy stocks as FDI inflows reach 18-month high',
    category: 'Business',
    timeAgo: '45m ago',
    linkId: 'art-sensex-rally',
  },
  {
    id: 'brk-5',
    text: 'ISRO successfully tests Next-Gen Cryogenic Engine for Deep Space Exploration missions',
    category: 'Science',
    timeAgo: '1h ago',
    linkId: 'art-isro-cryo',
  },
];

export const MARKET_DATA: MarketIndex[] = [
  { symbol: 'SENSEX', name: 'BSE Sensex', value: '82,410.25', change: '+540.30 (+0.66%)', isPositive: true },
  { symbol: 'NIFTY 50', name: 'NSE Nifty', value: '25,180.90', change: '+164.80 (+0.65%)', isPositive: true },
  { symbol: 'NIFTY IT', name: 'Nifty IT', value: '38,940.10', change: '+412.50 (+1.07%)', isPositive: true },
  { symbol: 'USD/INR', name: 'Rupee', value: '₹84.12', change: '-0.04 (-0.05%)', isPositive: true },
  { symbol: 'GOLD (10g)', name: '24K Gold', value: '₹77,650', change: '+210.00 (+0.27%)', isPositive: true },
];

export const CATEGORIES_LIST = [
  'All',
  'India',
  'Telangana',
  'Andhra Pradesh',
  'Technology',
  'AI',
  'World',
  'Politics',
  'Business',
  'Science',
  'Sports',
  'Entertainment',
  'Health',
  'Education',
  'Yoga'
] as const;

export const NEWS_ARTICLES: NewsArticle[] = [
  // ==========================================
  // 1. AI ARTICLES (10 Articles)
  // ==========================================
  {
    id: 'art-ai-gpu-hub',
    title: 'India AI Mission: Hyderabad & Bengaluru Selected for Multi-Billion Sovereign GPU Infrastructure Nodes',
    slug: 'india-ai-mission-hyderabad-bengaluru-gpu-hubs',
    summary: 'The Ministry of Electronics and Information Technology (MeitY) has finalized the roadmap for deploying 10,000 enterprise-grade GPU clusters to fuel indigenous AI model creation, startup incubation, and Indic language LLM research.',
    content: [
      'In a transformative leap for India’s technological sovereignty, the central government has confirmed Hyderabad and Bengaluru as primary hubs for the landmark India AI Compute Cluster.',
      'Under the ₹10,372-crore India AI Mission, the compute capacity will be made available at highly subsidized tiers to Indian researchers, deep-tech startups, and university labs creating foundational models in Indic languages including Telugu, Hindi, Tamil, and Bengali.',
      'Hyderabad’s HITEC City and the upcoming AI City corridor on the outskirts of the Telangana capital will host a dedicated 4,500-GPU data facility powered by 100% renewable solar-wind hybrid grid power.'
    ],
    category: 'AI',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'High-density GPU computing clusters deployed under the India AI infrastructure initiative.',
    author: {
      name: 'Aditya S. Varma',
      role: 'Chief Technology Editor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Tech Bureau',
    },
    publishedAt: '12m ago',
    publishedTimestamp: Date.now() - 12 * 60 * 1000,
    readTimeMinutes: 4,
    isBreaking: true,
    isFeatured: true,
    views: 18420,
    aiSummary: {
      keyPoints: [
        'Hyderabad & Bengaluru chosen for 10,000 sovereign GPU compute clusters.',
        'Subsidized compute provided to Indic language LLM developers and startups.',
        '4,500 GPUs earmarked for Hyderabad AI City data park.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['AI', 'GPUs', 'Hyderabad', 'DeepTech', 'India AI Mission'],
    location: 'Hyderabad'
  },
  {
    id: 'art-ai-indic-llm',
    title: 'Open-Source Indic LLMs Surpass 22 Native Languages with Cultural Context Benchmarking',
    slug: 'open-source-indic-llms-benchmark-22-languages',
    summary: 'A consortium of premier Indian research institutes and open-source developers has released foundational models fine-tuned on nuanced cultural idioms across Telugu, Tamil, Marathi, and Hindi.',
    content: [
      'Indian AI researchers have unveiled new open weights for multilingual generative models trained on clean public domain cultural archives.',
      'The models demonstrate remarkable reasoning accuracy on regional agrarian queries, legal terminology, and colloquial expressions.',
      'Developers can integrate the lightweight models on edge devices with minimal latency.'
    ],
    category: 'AI',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Neural network training pipelines for multilingual Indic language processing.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'AI Research Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Bangalore AI Lab',
    },
    publishedAt: '45m ago',
    publishedTimestamp: Date.now() - 45 * 60 * 1000,
    readTimeMinutes: 3,
    views: 14200,
    aiSummary: {
      keyPoints: [
        '22 native Indian languages benchmarked on open-source multilingual LLMs.',
        'High accuracy on regional agrarian, legal, and colloquial expressions.',
        'Designed for low-power edge compute deployment.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['AI', 'Indic LLMs', 'NLP', 'Machine Learning', 'Open Source'],
    location: 'Bengaluru'
  },
  {
    id: 'art-ai-autonomous-agents',
    title: 'Autonomous AI Agents Revolutionize Enterprise Customer Workflows and Real-Time Diagnostics',
    slug: 'autonomous-ai-agents-enterprise-customer-workflows',
    summary: 'Enterprises in banking, logistics, and healthcare are deploying multi-agent swarms capable of executing complex end-to-end reconciliation and diagnostic workflows autonomously.',
    content: [
      'The evolution from static chatbots to autonomous agentic architectures is driving widespread productivity gains across Indian tech hubs.',
      'Agents collaborate using specialized task planning, tool retrieval, and verification loops to resolve support tickets without human intervention.',
      'Security frameworks with strict guardrails ensure customer data privacy and audit compliance.'
    ],
    category: 'AI',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Autonomous AI system dashboard handling multi-threaded data workflows.',
    author: {
      name: 'Aditya S. Varma',
      role: 'Chief Technology Editor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Tech Bureau',
    },
    publishedAt: '1h ago',
    publishedTimestamp: Date.now() - 60 * 60 * 1000,
    readTimeMinutes: 4,
    views: 11900,
    aiSummary: {
      keyPoints: [
        'Multi-agent AI swarms deployed across enterprise banking and logistics.',
        'Automated tool execution with self-correcting validation cycles.',
        'Heightened emphasis on sovereign security guardrails.'
      ],
      credibilityScore: 97,
      sentiment: 'Analytical',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['AI', 'Agentic AI', 'Automation', 'Enterprise', 'Workflows'],
    location: 'Hyderabad'
  },
  {
    id: 'art-ai-medical-vision',
    title: 'AI Vision Systems Accelerate Early Oncology Screening Across Tier-2 Diagnostic Centers',
    slug: 'ai-vision-systems-oncology-screening-tier2',
    summary: 'Clinical trials across 50 regional diagnostic centers demonstrate 98.4% sensitivity in early-stage radiological scans, assisting radiologists in high-volume rural health centers.',
    content: [
      'Indian medical AI startups have deployed deep learning vision models that assist doctors in identifying microscopic pulmonary and oncological lesions.',
      'The AI system processes CT and MRI scans within seconds, highlighting suspicious micro-calcifications for immediate specialist review.',
      'Health ministries are expanding the pilot to 200 district hospitals across South India.'
    ],
    category: 'AI',
    secondaryCategory: 'Health',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Medical imaging scan analyzed with computer vision overlay annotations.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Health & DeepTech Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Health Bureau',
    },
    publishedAt: '2h ago',
    publishedTimestamp: Date.now() - 120 * 60 * 1000,
    readTimeMinutes: 4,
    views: 9800,
    aiSummary: {
      keyPoints: [
        '98.4% detection sensitivity achieved in early-stage lesion detection.',
        'Assists radiologists in high-volume rural district hospitals.',
        'Expansion planned to 200 district medical centers.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['AI', 'Health Tech', 'Computer Vision', 'Medical Imaging'],
    location: 'New Delhi'
  },
  {
    id: 'art-ai-semiconductor-design',
    title: 'Generative AI Accelerates 2nm Semiconductor Chip Layout & Floorplanning Verification',
    slug: 'gen-ai-accelerates-semiconductor-chip-design',
    summary: 'Semiconductor design teams in Hyderabad and Noida are using generative reinforcement learning models to optimize power, performance, and area (PPA) for advanced fab tape-outs.',
    content: [
      'Chip design cycles that historically required 18 months of manual routing are now achieved in weeks using generative AI floorplanning engines.',
      'The algorithms explore billions of layout permutations to minimize thermal hotspots and maximize clock frequencies.',
      'Major global fabless design firms in HITEC City are expanding specialized AI chip design engineering teams.'
    ],
    category: 'AI',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Macro shot of modern silicon wafer die architecture with circuit traces.',
    author: {
      name: 'Sravan Kumar Varma',
      role: 'Semiconductor Analyst',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Tech Bureau',
    },
    publishedAt: '3h ago',
    publishedTimestamp: Date.now() - 180 * 60 * 1000,
    readTimeMinutes: 4,
    views: 8900,
    aiSummary: {
      keyPoints: [
        'Generative RL optimizes chip floorplanning and thermal routing.',
        'Cuts chip tape-out turnaround times by up to 60%.',
        'Hyderabad tech ecosystem seeing surge in AI-driven VLSI design.'
      ],
      credibilityScore: 98,
      sentiment: 'Analytical',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['AI', 'Semiconductors', 'VLSI', 'DeepTech', 'Chips'],
    location: 'Hyderabad'
  },
  {
    id: 'art-ai-code-generation',
    title: 'Software Development Paradigms Shift as AI Pair Programmers Generate 50% of Production Code',
    slug: 'ai-pair-programmers-50-percent-production-code',
    summary: 'Engineering surveys reveal Indian IT enterprises have integrated AI code completion, automated unit testing, and vulnerability fuzzing across major enterprise repositories.',
    content: [
      'Software engineering workflows in Bengaluru, Hyderabad, and Pune have undergone radical transformation with automated code synthesis.',
      'Engineers report spending more time on system architecture, API contracts, and security reviews while AI handles boilerplate and test generation.',
      'Industry leaders emphasize the rising importance of prompt engineering and architectural verification skills.'
    ],
    category: 'AI',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Code editor terminal displaying automated AI code suggestions and syntax highlights.',
    author: {
      name: 'Aditya S. Varma',
      role: 'Technology Editor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Bengaluru Tech Bureau',
    },
    publishedAt: '4h ago',
    publishedTimestamp: Date.now() - 240 * 60 * 1000,
    readTimeMinutes: 3,
    views: 11400,
    aiSummary: {
      keyPoints: [
        'Over 50% of routine boilerplate and unit tests generated by AI assistants.',
        'Developers focus on system architecture and cybersecurity verification.',
        'Upskilling programs underway across major technology services firms.'
      ],
      credibilityScore: 97,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['AI', 'Coding', 'Software Engineering', 'Developers', 'Tech'],
    location: 'Bengaluru'
  },
  {
    id: 'art-ai-agri-weather',
    title: 'Hyperlocal AI Climate Models Provide Micro-Weather & Crop Advisory to 5 Million Farmers',
    slug: 'hyperlocal-ai-climate-crop-advisory-farmers',
    summary: 'Combining satellite synthetic aperture radar with ground IoT soil moisture sensors, new AI forecast tools predict unseasonal rainfall with village-level precision.',
    content: [
      'Farmers in Telangana, Andhra Pradesh, and Maharashtra are receiving voice-based micro-advisories on WhatsApp and regional apps.',
      'The AI models analyze historical monsoon trends and real-time cloud reflectivity to recommend precise sowing and pesticide application windows.',
      'Agronomists report a 22% reduction in crop loss caused by untimely hailstorms and pest outbreaks.'
    ],
    category: 'AI',
    secondaryCategory: 'Science',
    imageUrl: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Lush green agricultural fields monitored by digital agritech analytics.',
    author: {
      name: 'Pooja Reddy',
      role: 'AgriTech Correspondent',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '5h ago',
    publishedTimestamp: Date.now() - 300 * 60 * 1000,
    readTimeMinutes: 3,
    views: 10200,
    aiSummary: {
      keyPoints: [
        'Micro-weather predictions delivered down to village and mandal levels.',
        'Voice advisories in Telugu, Marathi, and Hindi via messaging apps.',
        'Reported 22% decrease in weather-induced crop vulnerability.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['AI', 'Agritech', 'Farmers', 'Climate', 'Telangana'],
    location: 'Warangal'
  },
  {
    id: 'art-ai-robotics-warehouse',
    title: 'Autonomous Mobile Robots Powered by Spatial AI Deploy Across E-Commerce Hubs',
    slug: 'spatial-ai-autonomous-mobile-robots-warehouse',
    summary: 'Next-generation fulfillment centers in Shamshabad and Hosur deploy spatial AI robots capable of 3D object sorting, dynamic obstacle avoidance, and rapid order packing.',
    content: [
      'Logistics providers are handling record e-commerce festival volumes using intelligent AMR fleets that navigate complex warehouse floors seamlessly.',
      'Vision transformers running on low-power onboard GPUs allow robots to identify fragile goods and optimize pallet stacking geometry.',
      'Warehouse operators report a 40% reduction in fulfillment turnaround times.'
    ],
    category: 'AI',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Automated warehouse robotics executing package sorting along smart conveyers.',
    author: {
      name: 'Rohan Deshmukh',
      role: 'Industrial Tech Analyst',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Mumbai Bureau',
    },
    publishedAt: '6h ago',
    publishedTimestamp: Date.now() - 360 * 60 * 1000,
    readTimeMinutes: 4,
    views: 7900,
    aiSummary: {
      keyPoints: [
        'Spatial AI enables obstacle-aware autonomous mobile robotics.',
        'Order sorting speeds increased by 40% in regional fulfillment centers.',
        'Onboard vision transformers optimize fragile goods handling.'
      ],
      credibilityScore: 97,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['AI', 'Robotics', 'Logistics', 'Supply Chain', 'Automation'],
    location: 'Hyderabad'
  },
  {
    id: 'art-ai-cybersecurity-defense',
    title: 'AI-Driven Threat Detection Neutralizes Sophisticated Cloud Ransomware Attacks in Real Time',
    slug: 'ai-threat-detection-cloud-cybersecurity-defense',
    summary: 'National cybersecurity centers and private SOCs deploy behavioral AI agents that detect zero-day lateral movement inside corporate networks within milliseconds.',
    content: [
      'With increasing cyber threats targeting critical infrastructure, automated security operations centers are utilizing graph neural networks to detect anomalous payload requests.',
      'The AI system isolates compromised virtual endpoints and re-keys credentials before data exfiltration can occur.',
      'Cybersecurity regulators recommend real-time AI heuristics for all scheduled financial institutions.'
    ],
    category: 'AI',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Cybersecurity operations center monitoring real-time global network telemetry.',
    author: {
      name: 'Aditya S. Varma',
      role: 'Cybersecurity Editor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Bureau',
    },
    publishedAt: '7h ago',
    publishedTimestamp: Date.now() - 420 * 60 * 1000,
    readTimeMinutes: 4,
    views: 9400,
    aiSummary: {
      keyPoints: [
        'Graph neural networks spot anomalous lateral network movements.',
        'Sub-second automated endpoint isolation stops ransomware spread.',
        'Mandated AI threat hunting standards for financial cloud infrastructure.'
      ],
      credibilityScore: 99,
      sentiment: 'Analytical',
      factChecked: true,
      readingDifficulty: 'Deep Dive'
    },
    tags: ['AI', 'Cybersecurity', 'Cloud Security', 'Ransomware', 'Tech'],
    location: 'New Delhi'
  },
  {
    id: 'art-ai-voice-assistants-telugu',
    title: 'Next-Gen Multimodal Voice AI Speaks Conversational Telugu and Dialects with Human Emotion',
    slug: 'conversational-voice-ai-telugu-dialects-emotion',
    summary: 'Breakthrough voice synthesis models developed in Hyderabad achieve natural prosody and colloquial nuances across Telangana and Rayalaseema dialects for public civic kiosks.',
    content: [
      'Municipal service centers and public healthcare helplines across Telangana and Andhra Pradesh are testing expressive speech-to-speech AI assistants.',
      'The system understands regional idioms, accents, and emotional tone, answering citizen queries on welfare schemes and water billing with zero lag.',
      'Citizens praise the intuitive voice interface that eliminates complex menu navigation.'
    ],
    category: 'AI',
    secondaryCategory: 'Telangana',
    imageUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Acoustic voice synthesis laboratory visualizing multi-frequency sound waves.',
    author: {
      name: 'Pooja Reddy',
      role: 'Senior Bureau Chief',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '8h ago',
    publishedTimestamp: Date.now() - 480 * 60 * 1000,
    readTimeMinutes: 3,
    views: 13500,
    aiSummary: {
      keyPoints: [
        'Natural Telugu speech synthesis with emotive intonation and dialect adaptation.',
        'Deployed across civic kiosks and citizen service contact centers.',
        'Low-latency edge speech models enable instant conversational turnaround.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['AI', 'Telugu', 'Voice AI', 'Telangana', 'Andhra Pradesh', 'SpeechTech'],
    location: 'Hyderabad'
  },

  // ==========================================
  // 2. TELANGANA ARTICLES (10 Articles)
  // ==========================================
  {
    id: 'art-telangana-corridor',
    title: 'Telangana Unveils ₹28,000 Crore Green Life-Sciences & EV Corridor Along Outer Ring Road',
    slug: 'telangana-unveils-green-lifesciences-ev-corridor',
    summary: 'Telangana’s industrial development board has approved Master Plan 2035, integrating next-generation pharmaceutical innovation hubs with advanced EV battery gigafactories along the southern growth cluster.',
    content: [
      'The Telangana government has announced an ambitious industrial blueprint aimed at generating over 75,000 high-skill engineering and biotechnology jobs across the next five years.',
      'The corridor will connect Shamshabad, Mucherla, and Maheshwaram, backed by zero-liquid discharge environmental standards and high-speed multi-modal transit links to Hyderabad International Airport.',
      'Global healthcare giants and domestic EV manufacturers have already signed initial letters of intent totaling ₹14,200 crore during the preliminary investor summit.'
    ],
    category: 'Telangana',
    secondaryCategory: 'Business',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Modern skyline and transit infrastructure in the expanding Hyderabad capital region.',
    author: {
      name: 'Pooja Reddy',
      role: 'Senior Bureau Chief',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Telangana Bureau, Hyderabad',
    },
    publishedAt: '35m ago',
    publishedTimestamp: Date.now() - 35 * 60 * 1000,
    readTimeMinutes: 3,
    isFeatured: true,
    views: 12890,
    aiSummary: {
      keyPoints: [
        '₹28,000 Crore investment blueprint approved for southern Hyderabad industrial corridor.',
        'Focus on advanced life-sciences, EV manufacturing, and zero-carbon industrial parks.',
        'Projected to generate 75,000 direct and indirect high-skill employment opportunities.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Telangana', 'Hyderabad', 'Economic Growth', 'EV Industry', 'Pharma Hub'],
    location: 'Hyderabad'
  },
  {
    id: 'art-telangana-ai-city',
    title: 'Hyderabad AI City Groundbreaking: 200-Acre Megacampus to Host Global DeepTech Giants',
    slug: 'hyderabad-ai-city-groundbreaking-200-acre-campus',
    summary: 'Chief Minister Revanth Reddy inaugurates the foundation stone for the world-class AI City near Mucherla, featuring high-speed compute grids, research dorms, and green innovation zones.',
    content: [
      'The 200-acre dedicated AI City project on the outskirts of Hyderabad is positioned to be Asia’s premier hub for artificial intelligence innovation, data sovereignty, and deep-tech talent incubation.',
      'The campus will house international tech conglomerates, incubation hubs for 1,000 AI startups, and a dedicated semiconductor design lab.',
      'A multi-lane access expressway and green metro link will connect AI City to Shamshabad Airport in under 20 minutes.'
    ],
    category: 'Telangana',
    secondaryCategory: 'AI',
    imageUrl: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Architectural rendering of the futuristic Hyderabad AI City Innovation Hub.',
    author: {
      name: 'Pooja Reddy',
      role: 'Senior Bureau Chief',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '1h ago',
    publishedTimestamp: Date.now() - 60 * 60 * 1000,
    readTimeMinutes: 4,
    views: 16500,
    aiSummary: {
      keyPoints: [
        'Foundation laid for 200-acre AI City megacampus near Mucherla, Hyderabad.',
        'Incubation space designed for 1,000 deep-tech startups and global R&D centers.',
        'High-speed green connectivity directly to Rajiv Gandhi International Airport.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Telangana', 'AI City', 'Hyderabad', 'Mucherla', 'DeepTech'],
    location: 'Hyderabad'
  },
  {
    id: 'art-telangana-metro-expansion',
    title: 'Hyderabad Metro Phase 2 Detailed Project Report Cleared for 76 km Expansion Routes',
    slug: 'hyderabad-metro-phase-2-dpr-cleared-76km',
    summary: 'The state cabinet approves new metro corridors linking Nagole to Shamshabad Airport, Chandrayangutta, and Miyapur to Patancheru, easing transit for 800,000 daily commuters.',
    content: [
      'In a major public transport expansion, the Telangana cabinet has finalized the DPR for Hyderabad Metro Phase 2 spanning five critical arterial routes.',
      'The expansion prioritizes the Old City corridor connecting MGBS to Chandrayangutta, as well as the key logistics stretch between Mailardevpally and Aramghar.',
      'Construction tenders with dual elevated and at-grade designs are set for rollout in the upcoming fiscal quarter.'
    ],
    category: 'Telangana',
    secondaryCategory: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Modern rapid transit train operating on elevated metro rail viaduct.',
    author: {
      name: 'Aditya S. Varma',
      role: 'Urban Infrastructure Analyst',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '2h ago',
    publishedTimestamp: Date.now() - 120 * 60 * 1000,
    readTimeMinutes: 3,
    views: 14800,
    aiSummary: {
      keyPoints: [
        '76-km Phase 2 Hyderabad Metro expansion DPR approved by State Cabinet.',
        'Key links include Old City Chandrayangutta stretch and Airport Express route.',
        'Expected to expand daily rapid transit ridership by 800,000 commuters.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Telangana', 'Hyderabad Metro', 'Transit', 'Infrastructure', 'Urban Mobility'],
    location: 'Hyderabad'
  },
  {
    id: 'art-telangana-warangal-textile',
    title: 'Kakatiya Mega Textile Park in Warangal Attracts ₹4,500 Crore in Fresh Garment Exports',
    slug: 'kakatiya-mega-textile-park-warangal-investments',
    summary: 'Global apparel brands and domestic weaving majors establish integrated spinning, dyeing, and automated garment units in Warangal, creating 25,000 rural women jobs.',
    content: [
      'Warangal’s Kakatiya Mega Textile Park (KMTP) is emerging as one of India’s largest sustainable textile production hubs with advanced water recycling units.',
      'Major export orders for eco-friendly organic cotton apparel have been secured for European and North American retail chains.',
      'Skill development centers set up by the Handlooms Department are training local weavers in automated loom operations.'
    ],
    category: 'Telangana',
    secondaryCategory: 'Business',
    imageUrl: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Modern automated textile manufacturing and yarn spinning facility.',
    author: {
      name: 'Pooja Reddy',
      role: 'Senior Bureau Chief',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Warangal Bureau',
    },
    publishedAt: '3h ago',
    publishedTimestamp: Date.now() - 180 * 60 * 1000,
    readTimeMinutes: 3,
    views: 8900,
    aiSummary: {
      keyPoints: [
        '₹4,500 Crore fresh investments operationalized in Kakatiya Mega Textile Park.',
        'Generates 25,000 direct employment opportunities for local women artisans.',
        'Equipped with zero-liquid discharge environmental water treatment plants.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Telangana', 'Warangal', 'Textile Park', 'Jobs', 'Exports'],
    location: 'Warangal'
  },
  {
    id: 'art-telangana-karimnagar-granite',
    title: 'Karimnagar Modernizes Agro-Processing & Architectural Stone Export Clusters with Smart Logistics',
    slug: 'karimnagar-agro-processing-stone-export-cluster',
    summary: 'The industrial development corporation launches dedicated inland freight container stations in Karimnagar to fast-track granite and rice export shipments to global seaports.',
    content: [
      'Karimnagar district’s export ecosystem is receiving a modern infrastructure boost with new multi-modal logistics parks linked to South Central Railway corridors.',
      'Exporters will benefit from on-site customs clearance and refrigerated agro-warehousing for regional paddy and spice crops.',
      'The cluster modernization will cut shipping transit times to Mumbai and Vizag ports by 36 hours.'
    ],
    category: 'Telangana',
    secondaryCategory: 'Business',
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Inland freight cargo containers ready for rail transit at smart logistics depot.',
    author: {
      name: 'Pooja Reddy',
      role: 'Bureau Chief',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Karimnagar Desk',
    },
    publishedAt: '4h ago',
    publishedTimestamp: Date.now() - 240 * 60 * 1000,
    readTimeMinutes: 3,
    views: 7400,
    aiSummary: {
      keyPoints: [
        'Inland container freight depot inaugurated in Karimnagar district.',
        'Accelerates granite, paddy, and spice exports with on-site customs clearing.',
        'Cuts freight transit times to major seaports by 36 hours.'
      ],
      credibilityScore: 97,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Telangana', 'Karimnagar', 'Logistics', 'Exports', 'Agriculture'],
    location: 'Karimnagar'
  },
  {
    id: 'art-telangana-pharma-city',
    title: 'Hyderabad Pharma City Transforms into Sustainable Zero-Discharge Life Sciences Hub',
    slug: 'hyderabad-pharma-city-sustainable-life-sciences',
    summary: 'Telangana’s biotech cluster re-architects its environmental footprint, mandating 100% green hydrogen power and closed-loop chemical recycling for active pharmaceutical ingredients (API).',
    content: [
      'Hyderabad, producing one-third of the world’s global vaccine supply, is upgrading its bulk drug manufacturing estates with world-class environmental standards.',
      'New biotechnology incubators will support clinical trials for biological therapeutics and personalized cancer vaccines.',
      'State authorities reiterated commitment to strict ecological preservation and community welfare zones.'
    ],
    category: 'Telangana',
    secondaryCategory: 'Health',
    imageUrl: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Biomedical laboratory technician conducting chromatography analysis.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Health Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '5h ago',
    publishedTimestamp: Date.now() - 300 * 60 * 1000,
    readTimeMinutes: 4,
    views: 11200,
    aiSummary: {
      keyPoints: [
        'Pharma City adopts green hydrogen power and zero-liquid discharge norms.',
        'Hyderabad strengthens global leadership in vaccine and biologicals manufacturing.',
        'High emphasis on bio-therapeutics and clinical trial acceleration.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['Telangana', 'Pharma City', 'Life Sciences', 'Biotech', 'Hyderabad'],
    location: 'Hyderabad'
  },
  {
    id: 'art-telangana-solar-floating',
    title: 'Telangana Commissioned Largest Reservoir Floating Solar Array Adding 250 MW Clean Grid Power',
    slug: 'telangana-floating-solar-reservoir-clean-power',
    summary: 'The clean energy project at Mid Manair reservoir reduces water evaporation while generating green electricity for rural agricultural pump sets.',
    content: [
      'Telangana’s renewable energy development agency has synchronized a 250 MW floating photovoltaic solar farm over reservoir waters.',
      'The floating panels benefit from natural water cooling, increasing photovoltaic conversion efficiency by 8% over land-based solar arrays.',
      'Power generated is routed directly into the state distribution grid to supply round-the-clock power to agricultural feeders.'
    ],
    category: 'Telangana',
    secondaryCategory: 'Science',
    imageUrl: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Floating solar panel array installed across reservoir surface glistening in sunlight.',
    author: {
      name: 'Rohan Deshmukh',
      role: 'Energy Analyst',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '6h ago',
    publishedTimestamp: Date.now() - 360 * 60 * 1000,
    readTimeMinutes: 3,
    views: 9300,
    aiSummary: {
      keyPoints: [
        '250 MW floating solar array energized on Mid Manair reservoir.',
        'Water cooling boosts solar panel generation efficiency by 8%.',
        'Conserves millions of liters of reservoir water from solar evaporation.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Telangana', 'Solar Energy', 'Clean Tech', 'Renewables', 'Power'],
    location: 'Karimnagar'
  },
  {
    id: 'art-telangana-heritage-restoration',
    title: 'Hyderabad Heritage Revitalization: Historic Stepwells & Qutb Shahi Tombs Win UNESCO Accolades',
    slug: 'hyderabad-heritage-stepwells-qutb-shahi-unesco',
    summary: 'Comprehensive conservation of 16th-century Deccan stepwells and monument gardens by Aga Khan Trust and state urban conservation wings revitalizes Hyderabad cultural tourism.',
    content: [
      'The multi-year restoration of historic stepwells across Golconda and Bansilalpet has restored ancient rainwater harvesting structures while creating vibrant public cultural plazas.',
      'International conservation bodies lauded the engineering fidelity and community participation that brought dried aquifers back to life.',
      'New night-illumination trails and open-air acoustic theaters have made the monument precincts premier cultural destinations.'
    ],
    category: 'Telangana',
    secondaryCategory: 'Entertainment',
    imageUrl: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Intricate architectural arches of historic Deccan monument illuminated at dusk.',
    author: {
      name: 'Pooja Reddy',
      role: 'Culture Editor',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '7h ago',
    publishedTimestamp: Date.now() - 420 * 60 * 1000,
    readTimeMinutes: 3,
    views: 10400,
    aiSummary: {
      keyPoints: [
        'Restoration of historic stepwells revives traditional rainwater harvesting.',
        'UNESCO recognition for Deccan monument conservation projects in Hyderabad.',
        'Bansilalpet and Golconda cultural plazas boost heritage tourism.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Telangana', 'Hyderabad', 'Heritage', 'Culture', 'Tourism'],
    location: 'Hyderabad'
  },
  {
    id: 'art-telangana-rural-broadband',
    title: 'T-Fiber Reaches 100% Panchayats Delivering 1 Gbps Fiber-to-the-Home in Rural Telangana',
    slug: 't-fiber-reaches-100-percent-panchayats-rural-telangana',
    summary: 'Telangana Fiber Grid completes underground optical network laying across 12,751 gram panchayats, powering telemedicine, digital schools, and e-governance kiosks.',
    content: [
      'Rural Telangana has achieved a landmark milestone in digital inclusion with the complete rollout of the T-Fiber sovereign broadband grid.',
      'Villages in remote Adilabad and Bhadradri Kothagudem districts now access high-speed fiber internet for online education, primary health consultations, and digital banking.',
      'Over 50,000 rural youth have registered for online skill certifications at local digital community centers.'
    ],
    category: 'Telangana',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Fiber optic cabling spool and telecommunications infrastructure equipment.',
    author: {
      name: 'Aditya S. Varma',
      role: 'Technology Editor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '8h ago',
    publishedTimestamp: Date.now() - 480 * 60 * 1000,
    readTimeMinutes: 3,
    views: 8600,
    aiSummary: {
      keyPoints: [
        'T-Fiber connects all 12,751 gram panchayats with high-speed broadband.',
        'Enables telemedicine diagnostics and smart digital classrooms across rural districts.',
        'Zero digital divide for government e-services and agricultural portals.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Telangana', 'T-Fiber', 'Broadband', 'Rural Development', 'Digital India'],
    location: 'Adilabad'
  },
  {
    id: 'art-telangana-hyderabad-air-quality',
    title: 'Hyderabad Expands Urban Green Canopy by 42% Through Miyawaki Forests & Lake Rejuvenation',
    slug: 'hyderabad-urban-green-canopy-miyawaki-forests-lakes',
    summary: 'Municipal corporation restores 50 urban lakes and plants 150 dense urban micro-forests, improving regional biodiversity and reducing the urban heat island effect.',
    content: [
      'The Greater Hyderabad Municipal Corporation (GHMC) and HMDA have concluded phase 3 of their urban ecological restoration campaign.',
      'De-silted lakes now feature walking promenades, wetland reed beds that naturally filter runoff water, and migratory bird roosting islands.',
      'Air quality monitoring stations in restored lake precincts recorded a 18% improvement in ambient air cleanliness.'
    ],
    category: 'Telangana',
    secondaryCategory: 'Lifestyle',
    imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Lush urban park and tranquil lake waters in landscaped city reserve.',
    author: {
      name: 'Pooja Reddy',
      role: 'Environment Editor',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '9h ago',
    publishedTimestamp: Date.now() - 540 * 60 * 1000,
    readTimeMinutes: 3,
    views: 9100,
    aiSummary: {
      keyPoints: [
        '50 urban lakes restored with natural bio-wetland filtration systems.',
        '150 Miyawaki micro-forests planted across industrial and transit corridors.',
        'Substantial cooling effect and rise in urban bird biodiversity.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Telangana', 'Hyderabad', 'Environment', 'Urban Greenery', 'Lakes'],
    location: 'Hyderabad'
  },

  // ==========================================
  // 3. ANDHRA PRADESH ARTICLES (10 Articles)
  // ==========================================
  {
    id: 'art-amaravati-phase2',
    title: 'Amaravati Capital City Phase 2: World Bank & ADB Clear Landmark Funding for Sustainable Urban Grid',
    slug: 'amaravati-phase-2-sustainable-smart-city-funding',
    summary: 'A high-level consortium has cleared financial agreements for Amaravati’s smart flood-resilient drainage, 24x7 green power network, and iconic riverfront administrative towers on the Krishna banks.',
    content: [
      'The reconstruction and accelerated development of Andhra Pradesh’s greenfield capital city Amaravati has received major global institutional backing.',
      'Key components of the Phase 2 roadmap include smart underground utility ducts, solar canal rooftops, an integrated Government Complex, and an AI-driven urban command and control center.',
      'Urban planning experts noted that Amaravati is being designed as India’s first net-zero carbon capital, with 30% designated open water bodies and green canopy belts.'
    ],
    category: 'Andhra Pradesh',
    secondaryCategory: 'Politics',
    imageUrl: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Urban planning design blueprint for the Amaravati riverfront metropolis.',
    author: {
      name: 'N. Chandrasekhar Rao',
      role: 'Regional Editor - Andhra Pradesh',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Amaravati Bureau, Vijayawada',
    },
    publishedAt: '50m ago',
    publishedTimestamp: Date.now() - 50 * 60 * 1000,
    readTimeMinutes: 4,
    isFeatured: true,
    views: 15600,
    aiSummary: {
      keyPoints: [
        'Global multilateral agencies seal financial framework for Amaravati capital Phase 2.',
        'Net-zero design featuring flood prevention smart canals and green transport arteries.',
        'Work begins on landmark administrative riverfront zone in early 2027.'
      ],
      credibilityScore: 97,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['Andhra Pradesh', 'Amaravati', 'Smart Cities', 'Urban Infrastructure', 'Development'],
    location: 'Vijayawada / Amaravati'
  },
  {
    id: 'art-ap-vizag-data-park',
    title: 'Visakhapatnam Emerges as Premier Coastal Data Center & Deep-Sea Cable Landing Station Hub',
    slug: 'visakhapatnam-coastal-data-center-cable-landing-hub',
    summary: 'Tech giants and undersea telecommunications consortiums land new high-capacity subsea optical fibers in Vizag, transforming the port city into India’s eastern data gateway.',
    content: [
      'Visakhapatnam’s strategic coastal geography along the Bay of Bengal is attracting multi-billion-dollar hyperscale data center investments.',
      'The direct subsea cable link connects Vizag to Singapore, Malaysia, and Australia, providing ultra-low-latency bandwidth for IT and fintech enterprises across South India.',
      'The state government has allocated green power corridors powered by offshore wind and solar projects to guarantee 100% renewable operations.'
    ],
    category: 'Andhra Pradesh',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Undersea telecommunication landing station and hyperscale server infrastructure in Vizag.',
    author: {
      name: 'N. Chandrasekhar Rao',
      role: 'Regional Editor',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Visakhapatnam Bureau',
    },
    publishedAt: '1h ago',
    publishedTimestamp: Date.now() - 70 * 60 * 1000,
    readTimeMinutes: 4,
    views: 13400,
    aiSummary: {
      keyPoints: [
        'Visakhapatnam connects direct subsea optical cable routes to Southeast Asia.',
        'Hyperscale data parks attract international cloud and AI compute providers.',
        'Designated as Andhra Pradesh’s primary financial and technology capital.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['Andhra Pradesh', 'Visakhapatnam', 'Vizag', 'Data Center', 'Tech Hub'],
    location: 'Visakhapatnam'
  },
  {
    id: 'art-ap-ports-logistics',
    title: 'Andhra Pradesh Deep-Water Port Expansion: Machilipatnam & Ramayapatnam Fast-Tracked',
    slug: 'andhra-pradesh-ports-machilipatnam-ramayapatnam-expansion',
    summary: 'With 974 km of coastline, Andhra Pradesh accelerates construction of non-major deep-water ports to handle 300 million tonnes of annual maritime cargo by 2028.',
    content: [
      'The Maritime Board of Andhra Pradesh has reported 70% completion of marine breakwater structures at Machilipatnam and Bhavanapadu (Mulapeta) ports.',
      'The new ports will feature automated bulk container terminals, specialized fertilizer berths, and direct freight rail links to hinterland industrial zones.',
      'Port-led industrial clusters in Nellore, Prakasam, and Srikakulam are projected to attract ₹50,000 crore in manufacturing capital.'
    ],
    category: 'Andhra Pradesh',
    secondaryCategory: 'Business',
    imageUrl: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Container shipping vessels docked along deep-water maritime port berths.',
    author: {
      name: 'Rohan Deshmukh',
      role: 'Maritime & Trade Analyst',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Vijayawada Bureau',
    },
    publishedAt: '2h ago',
    publishedTimestamp: Date.now() - 130 * 60 * 1000,
    readTimeMinutes: 3,
    views: 11200,
    aiSummary: {
      keyPoints: [
        'Machilipatnam, Ramayapatnam, and Mulapeta deep-water ports reach advanced stages.',
        'Targeting 300 million tonnes annual maritime freight throughput.',
        'Spurring coastal industrial manufacturing belts in eastern Andhra Pradesh.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Andhra Pradesh', 'Ports', 'Maritime', 'Machilipatnam', 'Economy'],
    location: 'Machilipatnam'
  },
  {
    id: 'art-ap-polavaram-irrigation',
    title: 'Polavaram National Irrigation Project Reaches Crucial Diaphragm Wall Milestone',
    slug: 'polavaram-national-irrigation-project-diaphragm-wall',
    summary: 'Engineers complete specialized reinforcement of the main earth-cum-rockfill dam diaphragm wall on the Godavari river, securing irrigation water for 7.2 million acres.',
    content: [
      'The Polavaram Multi-Purpose Irrigation Project, designated a national priority infrastructure asset, is advancing toward timely completion with international geotechnical oversight.',
      'The project will divert 80 TMC of surplus Godavari water to the Krishna basin, eliminating drought vulnerability across Rayalaseema districts.',
      'Hydroelectric powerhouse turbines generating 960 MW are simultaneously undergoing mechanical trial fitting.'
    ],
    category: 'Andhra Pradesh',
    secondaryCategory: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Hydraulic spillway gates and dam reservoir during civil engineering construction.',
    author: {
      name: 'N. Chandrasekhar Rao',
      role: 'Regional Editor',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Rajahmundry Bureau',
    },
    publishedAt: '3h ago',
    publishedTimestamp: Date.now() - 190 * 60 * 1000,
    readTimeMinutes: 4,
    views: 14800,
    aiSummary: {
      keyPoints: [
        'Polavaram main dam diaphragm wall construction achieves structural certification.',
        'Enables Godavari-Krishna river basin water linkage for 7.2 million acres.',
        '960 MW hydro-power station installation progresses on schedule.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['Andhra Pradesh', 'Polavaram', 'Godavari', 'Irrigation', 'Water Security'],
    location: 'Polavaram'
  },
  {
    id: 'art-ap-tirupati-ev-manufacturing',
    title: 'Tirupati Electronic Manufacturing Cluster (EMC) Crosses ₹18,000 Crore Hardware Output',
    slug: 'tirupati-electronic-manufacturing-cluster-hardware-output',
    summary: 'Smartphones, smart meters, and automotive electronic control units manufactured in Tirupati clusters achieve record domestic market share and export shipments.',
    content: [
      'The twin Electronic Manufacturing Clusters (EMC 1 and EMC 2) near Tirupati International Airport have become major hubs for surface-mount technology (SMT) and PCB assembly.',
      'Major consumer electronics brands produce millions of devices monthly, employing a predominantly female workforce of over 28,000 skilled technicians.',
      'A new specialized test and certification laboratory has been set up to speed up BIS product approvals on-site.'
    ],
    category: 'Andhra Pradesh',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Robotic precision electronics assembly line in modern cleanroom factory.',
    author: {
      name: 'N. Chandrasekhar Rao',
      role: 'Bureau Chief',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Tirupati Bureau',
    },
    publishedAt: '4h ago',
    publishedTimestamp: Date.now() - 250 * 60 * 1000,
    readTimeMinutes: 3,
    views: 8900,
    aiSummary: {
      keyPoints: [
        'Tirupati EMC clusters record ₹18,000 crore in annual electronics manufacturing output.',
        'Over 28,000 skilled local technicians employed in high-precision electronics.',
        'On-site BIS certification lab expedites export and domestic shipments.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Andhra Pradesh', 'Tirupati', 'Electronics', 'Manufacturing', 'Jobs'],
    location: 'Tirupati'
  },
  {
    id: 'art-ap-aquaculture-exports',
    title: 'Andhra Pradesh Seafood & Vannamei Shrimp Exports Surge 28% with AI Quality Grading',
    slug: 'andhra-pradesh-seafood-shrimp-exports-ai-grading',
    summary: 'Coastal aqua farmers in Krishna, Godavari, and Nellore districts adopt IoT water sensors and computer-vision disease diagnosis, securing premium US and EU organic certifications.',
    content: [
      'Andhra Pradesh continues its reign as India’s seafood powerhouse, contributing over 65% of national cultured shrimp exports.',
      'The adoption of automated feeding buoys and salinity monitors has improved survival rates by 19% while lowering feed waste.',
      'State processing units have rolled out blockchain traceability tags that allow international buyers to verify the origin and farm-to-table cold chain standards.'
    ],
    category: 'Andhra Pradesh',
    secondaryCategory: 'Business',
    imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Coastal aquaculture fishery ponds with automated aerators operating.',
    author: {
      name: 'N. Chandrasekhar Rao',
      role: 'Regional Editor',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Bhimavaram Bureau',
    },
    publishedAt: '5h ago',
    publishedTimestamp: Date.now() - 310 * 60 * 1000,
    readTimeMinutes: 3,
    views: 9400,
    aiSummary: {
      keyPoints: [
        'Andhra Pradesh seafood exports register 28% growth on higher global demand.',
        'IoT water quality monitors and automated feeders boost shrimp yields by 19%.',
        'Blockchain traceability tags integrated for export verification.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Andhra Pradesh', 'Aquaculture', 'Seafood', 'Exports', 'Agritech'],
    location: 'Bhimavaram'
  },
  {
    id: 'art-ap-rayalaseema-solar-park',
    title: 'Kurnool Ultra-Mega Solar & Pumped Hydro Storage Hybrid Project Delivers Round-the-Clock Clean Power',
    slug: 'kurnool-solar-pumped-hydro-storage-clean-power',
    summary: 'The integrated renewable energy plant in Kurnool combines 2,000 MW of solar capacity with 1,200 MW of closed-loop pumped hydro storage to power green industrial corridors.',
    content: [
      'Rayalaseema’s arid sun-drenched plateaus are powering Andhra Pradesh’s green industrial transformation through world-record hybrid energy storage systems.',
      'During peak daytime hours, surplus solar power pumps water to an upper reservoir; at night, the water flows down through hydro turbines to provide stable base-load electricity.',
      'Grid operators hailed the project as a global template for stabilizing national renewable electricity grids.'
    ],
    category: 'Andhra Pradesh',
    secondaryCategory: 'Science',
    imageUrl: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Wind turbines and solar photovoltaic panels against expansive blue sky.',
    author: {
      name: 'Rohan Deshmukh',
      role: 'Energy Analyst',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Kurnool Bureau',
    },
    publishedAt: '6h ago',
    publishedTimestamp: Date.now() - 370 * 60 * 1000,
    readTimeMinutes: 4,
    views: 10200,
    aiSummary: {
      keyPoints: [
        'Kurnool mega hybrid combines 2,000 MW solar with 1,200 MW pumped hydro storage.',
        'Provides round-the-clock green base-load power to industrial grids.',
        'Eliminates carbon emissions while utilizing barren Rayalaseema terrain.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['Andhra Pradesh', 'Kurnool', 'Solar Energy', 'Hydro Storage', 'Clean Energy'],
    location: 'Kurnool'
  },
  {
    id: 'art-ap-guntur-chilli-spice-board',
    title: 'Guntur Asia’s Largest Chilli Yard Modernizes with Cold-Chain Storage & Automated Quality Assays',
    slug: 'guntur-chilli-market-cold-chain-quality-assay',
    summary: 'The Guntur Mirchi Yard implements digital e-NAM electronic auctions, temperature-controlled spice silos, and capsaicin-level testing labs for global spice buyers.',
    content: [
      'Guntur’s famed red chilli trade is experiencing record market arrivals with prices firming across export varieties like Teja and Byadagi.',
      'Automated spectroscopic assay instruments now test moisture content and aflatoxin levels within minutes, allowing farmers to command transparent quality premiums.',
      'Direct container shipments from Guntur to Southeast Asian and Middle Eastern spice hubs have reached all-time seasonal highs.'
    ],
    category: 'Andhra Pradesh',
    secondaryCategory: 'Business',
    imageUrl: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Vibrant red chilli peppers drying in uniform patterns under natural sunlight.',
    author: {
      name: 'N. Chandrasekhar Rao',
      role: 'Regional Editor',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Guntur Bureau',
    },
    publishedAt: '7h ago',
    publishedTimestamp: Date.now() - 430 * 60 * 1000,
    readTimeMinutes: 3,
    views: 8700,
    aiSummary: {
      keyPoints: [
        'Guntur chilli yard automates e-NAM electronic bidding and moisture testing.',
        'Capsaicin testing provides transparent premium pricing for spice growers.',
        'Direct freight shipments to global spice hubs reach historic seasonal volume.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Andhra Pradesh', 'Guntur', 'Chilli Market', 'Spices', 'Agriculture'],
    location: 'Guntur'
  },
  {
    id: 'art-ap-vijayawada-kanaka-durga',
    title: 'Vijayawada Krishna Riverfront Promenade & Kanaka Durga Temple Corridor Beautification Complete',
    slug: 'vijayawada-krishna-riverfront-promenade-durga-temple',
    summary: 'The newly developed 4 km landscaped riverfront boardwalk and elevated flyover corridor enhance pilgrim transit and civic leisure along the Krishna river in Vijayawada.',
    content: [
      'Vijayawada’s historic riverfront has been transformed with modern pedestrian plazas, illuminated ghats, musical fountains, and ecological floating gardens.',
      'The multi-tier Kanaka Durga temple access corridor now ensures seamless queue management for thousands of daily devotees with shaded cooling pergolas.',
      'Water sports complexes and eco-tourism river cruises have commenced operations connecting Bhavani Island.'
    ],
    category: 'Andhra Pradesh',
    secondaryCategory: 'Entertainment',
    imageUrl: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Scenic riverfront boardwalk and glowing temple lights reflected on water.',
    author: {
      name: 'N. Chandrasekhar Rao',
      role: 'Regional Editor',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Vijayawada Bureau',
    },
    publishedAt: '8h ago',
    publishedTimestamp: Date.now() - 490 * 60 * 1000,
    readTimeMinutes: 3,
    views: 11800,
    aiSummary: {
      keyPoints: [
        '4-km Krishna riverfront promenade opened for public recreation.',
        'Kanaka Durga temple corridor upgraded with shaded queue infrastructure.',
        'Bhavani Island eco-tourism boat cruises launched with clean solar craft.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Andhra Pradesh', 'Vijayawada', 'Krishna River', 'Tourism', 'Heritage'],
    location: 'Vijayawada'
  },
  {
    id: 'art-ap-kadapa-steel-plant',
    title: 'Kadapa Green Steel Plant Commences Civil Works with Hydrogen Direct Reduced Iron (DRI) Tech',
    slug: 'kadapa-green-steel-plant-hydrogen-dri',
    summary: 'The multi-billion-dollar steel manufacturing complex in Rayalaseema integrates green hydrogen reductants to manufacture low-carbon structural steel for infrastructure projects.',
    content: [
      'Industrial activity in Kadapa district is accelerating with the commencement of structural foundations for the green steel manufacturing facility.',
      'The facility will use iron ore sourced from local mineral belts, powered by captive renewable wind-solar hybrid microgrids.',
      'The project will create 15,000 direct engineering and metallurgical jobs across Rayalaseema.'
    ],
    category: 'Andhra Pradesh',
    secondaryCategory: 'Business',
    imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Industrial steel mill machinery processing glowing molten metal slabs.',
    author: {
      name: 'N. Chandrasekhar Rao',
      role: 'Regional Editor',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Kadapa Bureau',
    },
    publishedAt: '9h ago',
    publishedTimestamp: Date.now() - 550 * 60 * 1000,
    readTimeMinutes: 3,
    views: 8200,
    aiSummary: {
      keyPoints: [
        'Green hydrogen DRI technology deployed at Kadapa steel complex.',
        'Manufactures low-carbon structural steel for high-speed rail and expressways.',
        'Generates 15,000 high-skill engineering jobs in Rayalaseema.'
      ],
      credibilityScore: 97,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Andhra Pradesh', 'Kadapa', 'Green Steel', 'Industry', 'Rayalaseema'],
    location: 'Kadapa'
  },

  // ==========================================
  // 4. INDIA / NATIONAL (10 Articles)
  // ==========================================
  {
    id: 'art-india-semicon-mission',
    title: 'India Semiconductor Mission: First Commercial Silicon Wafers Fabricated at Dholera & Sanand Fabs',
    slug: 'india-semiconductor-mission-first-commercial-silicon-wafers',
    summary: 'Union Cabinet announces major commercial milestone as India’s first sovereign semiconductor fabrication units begin pilot wafer processing for automotive and telecommunications chips.',
    content: [
      'In a monumental step for the nation’s electronics self-reliance, the India Semiconductor Mission (ISM) has confirmed the successful test fabrication of 28nm and 40nm test wafers.',
      'The multi-billion-dollar semiconductor facilities in Gujarat and Assam are partnering with leading global foundries to supply chips for electric vehicles, 5G base stations, and defense avionics.',
      'Prime Minister Narendra Modi noted that domestic chip manufacturing cements India’s position as a dependable pillar in global high-tech supply chains.'
    ],
    category: 'India',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Silicon semiconductor wafer inspected under cleanroom optical lithography equipment.',
    author: {
      name: 'Aditya S. Varma',
      role: 'Chief Technology Editor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Bureau',
    },
    publishedAt: '25m ago',
    publishedTimestamp: Date.now() - 25 * 60 * 1000,
    readTimeMinutes: 4,
    isBreaking: true,
    views: 24500,
    aiSummary: {
      keyPoints: [
        'First commercial silicon test wafers processed under India Semiconductor Mission.',
        'Fabs in Dholera and Sanand target automotive, telecom, and industrial microcontrollers.',
        'Strengthens India’s sovereign standing in the global high-tech supply chain.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['India', 'Semiconductor', 'Make in India', 'Chips', 'Technology'],
    location: 'New Delhi / Gandhinagar'
  },
  {
    id: 'art-india-upi-global-expansion',
    title: 'UPI Expands to 15 Countries: Cross-Border Real-Time Rupee Remittances Cross $10 Billion',
    slug: 'upi-expands-15-countries-cross-border-remittances',
    summary: 'The National Payments Corporation of India (NPCI) integrates UPI with national payment rails across France, UAE, Singapore, Sri Lanka, and Mauritius for seamless QR settlements.',
    content: [
      'India’s indigenous instant payment network UPI is setting the global gold standard for interoperable digital financial infrastructure.',
      'Indian travelers, expatriate workers, and international tourists can now settle retail purchases and family remittances instantly using native currency conversion at zero markup.',
      'Central banks worldwide are studying the UPI architecture to replace outdated legacy cross-border payment wire networks.'
    ],
    category: 'India',
    secondaryCategory: 'Business',
    imageUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Smartphone displaying seamless digital QR code payment confirmation.',
    author: {
      name: 'Rohan Deshmukh',
      role: 'Fintech Analyst',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Mumbai Financial Bureau',
    },
    publishedAt: '1h ago',
    publishedTimestamp: Date.now() - 65 * 60 * 1000,
    readTimeMinutes: 3,
    views: 19800,
    aiSummary: {
      keyPoints: [
        'UPI linked with 15 international national fast-payment networks.',
        'Cross-border digital remittance volume crosses $10 billion milestone.',
        'Enables instantaneous zero-friction merchant and tourist QR payments.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['India', 'UPI', 'Fintech', 'Digital Payments', 'NPCI'],
    location: 'Mumbai'
  },
  {
    id: 'art-india-vande-bharat-sleeper',
    title: 'Vande Bharat Sleeper Trains Enter Commercial Service on High-Demand Inter-City Corridors',
    slug: 'vande-bharat-sleeper-trains-commercial-service',
    summary: 'Indian Railways flags off aerodynamic 160 km/h Vande Bharat sleeper rakes featuring ergonomic berths, anti-collision Kavach 4.0 systems, and aircraft-style noise insulation.',
    content: [
      'The much-anticipated Vande Bharat Sleeper trains have commenced regular passenger runs on Delhi-Mumbai, Delhi-Patna, and Bengaluru-Hyderabad routes.',
      'Designed and manufactured entirely at the Integral Coach Factory in Chennai, the train features sensor-based automatic doors, bio-vacuum toilets, and regenerative braking.',
      'Passengers praised the smooth ride quality, enhanced safety features, and reduced overnight travel durations.'
    ],
    category: 'India',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Modern aerodynamic passenger high-speed express train moving along mainline tracks.',
    author: {
      name: 'Aditya S. Varma',
      role: 'Senior Bureau Chief',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Bureau',
    },
    publishedAt: '2h ago',
    publishedTimestamp: Date.now() - 125 * 60 * 1000,
    readTimeMinutes: 3,
    views: 22100,
    aiSummary: {
      keyPoints: [
        'Vande Bharat Sleeper trains inaugurated on key overnight intercity routes.',
        'Equipped with Kavach 4.0 safety systems and regenerative braking.',
        'Manufactured indigenously with high-speed 160 km/h operational capability.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['India', 'Vande Bharat', 'Railways', 'Infrastructure', 'Travel'],
    location: 'New Delhi'
  },
  {
    id: 'art-india-renewable-target',
    title: 'India Crosses 200 GW Total Renewable Energy Capacity, Ranks 4th Globally in Green Transition',
    slug: 'india-crosses-200-gw-renewable-energy-milestone',
    summary: 'Rapid additions in utility-scale solar parks, onshore wind farms, and distributed rooftop installations accelerate India’s path toward 500 GW non-fossil capacity by 2030.',
    content: [
      'The Ministry of New and Renewable Energy (MNRE) has reported that India’s non-fossil power generation capacity has crossed the historic 200 Gigawatt benchmark.',
      'Solar installations in Rajasthan, Gujarat, Andhra Pradesh, and Karnataka accounted for the bulk of capacity additions, supported by competitive green tariff auctions.',
      'The government highlighted that renewable energy now satisfies over 44% of the country’s total installed electricity capacity.'
    ],
    category: 'India',
    secondaryCategory: 'Science',
    imageUrl: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Expansive solar farm stretching across sunny horizon with wind turbines in background.',
    author: {
      name: 'Rohan Deshmukh',
      role: 'Clean Energy Analyst',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Bureau',
    },
    publishedAt: '3h ago',
    publishedTimestamp: Date.now() - 185 * 60 * 1000,
    readTimeMinutes: 4,
    views: 13900,
    aiSummary: {
      keyPoints: [
        'India’s total renewable power capacity officially surpasses 200 Gigawatts.',
        'Non-fossil energy accounts for 44% of total domestic installed power capacity.',
        'On track to achieve 500 GW clean energy target ahead of 2030 deadlines.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['India', 'Renewables', 'Solar Power', 'Clean Energy', 'Sustainability'],
    location: 'New Delhi'
  },
  {
    id: 'art-india-gdp-growth',
    title: 'Indian Economy Expands 7.4% in Q3, Retains Title as Fastest-Growing Major World Economy',
    slug: 'indian-economy-gdp-expands-7-point-4-percent',
    summary: 'Robust manufacturing PMI, double-digit infrastructure capex, and resilient domestic services consumption drive strong GDP expansion across the quarter.',
    content: [
      'Official national accounts data released by the National Statistics Office confirms India’s robust economic momentum with real GDP expanding 7.4% year-over-year.',
      'Capital goods output, automotive sales, and domestic aviation traffic registered strong double-digit growth, outperforming global economic headwinds.',
      'International financial institutions have raised India’s full-year growth estimates, citing sustained public capital expenditure and buoyant corporate balance sheets.'
    ],
    category: 'India',
    secondaryCategory: 'Business',
    imageUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Financial stock market display charts showing steady upward growth trend.',
    author: {
      name: 'Rohan Deshmukh',
      role: 'Senior Financial Analyst',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Mumbai Bureau',
    },
    publishedAt: '4h ago',
    publishedTimestamp: Date.now() - 245 * 60 * 1000,
    readTimeMinutes: 3,
    views: 18200,
    aiSummary: {
      keyPoints: [
        'India’s Q3 GDP growth hits 7.4%, leading all major global economies.',
        'Manufacturing, construction, and financial services drive economic gains.',
        'Global institutions upgrade India’s annual growth forecasts.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['India', 'GDP', 'Economy', 'Growth', 'Business'],
    location: 'New Delhi / Mumbai'
  },
  {
    id: 'art-india-isro-gaganyaan-crew',
    title: 'ISRO Completes Final Unmanned Integrated Test Flight for Gaganyaan Astronaut Mission',
    slug: 'isro-gaganyaan-unmanned-test-flight-success',
    summary: 'The humanoid robot Vyommitra completes orbital telemetry tests in the crew module before safe parachute splashdown and naval recovery in the Bay of Bengal.',
    content: [
      'ISRO has achieved a decisive milestone toward sending Indian astronauts to space with the successful execution of the second Gaganyaan integrated uncrewed orbital flight.',
      'The heavy-lift LVM3 rocket performed a flawless launch from the Satish Dhawan Space Centre in Sriharikota, placing the crew module into a 400-km circular Earth orbit.',
      'Environmental control, life support, and automated de-orbit deceleration systems passed all human-rating safety parameters.'
    ],
    category: 'India',
    secondaryCategory: 'Science',
    imageUrl: 'https://images.unsplash.com/photo-1517976487588-4680b5435952?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Heavy-lift space launch vehicle lifting off from launch pad with luminous exhaust.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Space Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Sriharikota Bureau',
    },
    publishedAt: '5h ago',
    publishedTimestamp: Date.now() - 305 * 60 * 1000,
    readTimeMinutes: 4,
    views: 26700,
    aiSummary: {
      keyPoints: [
        'Gaganyaan uncrewed orbital test flight executes flawless Bay of Bengal splashdown.',
        'Life support systems and thermal heat shields verified for human spaceflight.',
        'Indian astronaut crew prepares for landmark maiden crewed orbital launch.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['India', 'ISRO', 'Gaganyaan', 'Space', 'Astronauts'],
    location: 'Sriharikota'
  },
  {
    id: 'art-india-supreme-court-digital',
    title: 'Supreme Court of India Launches AI-Powered Multilingual Case Summaries & Live Regional Subtitles',
    slug: 'supreme-court-ai-multilingual-case-summaries',
    summary: 'The apex court rolls out open justice initiatives providing judgment summaries and live constitution bench proceedings translated in real time into 16 Indian languages.',
    content: [
      'In a transformative step for accessible judicial transparency, Chief Justice of India launched the AI-driven e-Courts Phase 3 multilingual portal.',
      'Citizens, regional advocates, and journalists can now read complex constitutional rulings in Telugu, Hindi, Tamil, Bengali, and Marathi within minutes of delivery.',
      'The platform also provides voice navigation and audio screen readers for visually impaired citizens.'
    ],
    category: 'India',
    secondaryCategory: 'Politics',
    imageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Gavel and legal volumes resting on wooden desk in courtroom library.',
    author: {
      name: 'Aditya S. Varma',
      role: 'Legal Affairs Correspondent',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Supreme Court Bureau, New Delhi',
    },
    publishedAt: '6h ago',
    publishedTimestamp: Date.now() - 365 * 60 * 1000,
    readTimeMinutes: 3,
    views: 12400,
    aiSummary: {
      keyPoints: [
        'Supreme Court judgments translated into 16 regional Indian languages via AI.',
        'Live constitution bench proceedings captioned in real time for open justice.',
        'Empowers vernacular lawyers and citizens with accessible legal knowledge.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['India', 'Supreme Court', 'Judiciary', 'AI', 'Justice'],
    location: 'New Delhi'
  },
  {
    id: 'art-india-defense-exports',
    title: 'Indian Defense Exports Surge Past ₹21,000 Crore Driven by BrahMos, Tejas & Pinaka Systems',
    slug: 'indian-defense-exports-cross-21000-crore',
    summary: 'Indigenous defense manufacturing achieves record global orders as partner democracies in Southeast Asia, Middle East, and Latin America procure Indian radar and missile systems.',
    content: [
      'The Ministry of Defence announced that India’s defense exports reached a historic high of ₹21,083 crore during the current fiscal year.',
      'Over 100 domestic defense firms, including innovative private deep-tech startups, are exporting indigenous unmanned aerial vehicles, acoustic torpedoes, and rocket systems.',
      'Policy reforms under Make in India have streamlined export licenses and private sector R&D collaboration.'
    ],
    category: 'India',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Advanced aerospace aircraft soaring through clear blue sky during demonstration.',
    author: {
      name: 'Aditya S. Varma',
      role: 'Defense & Strategic Editor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Bureau',
    },
    publishedAt: '7h ago',
    publishedTimestamp: Date.now() - 425 * 60 * 1000,
    readTimeMinutes: 4,
    views: 17800,
    aiSummary: {
      keyPoints: [
        'Indian defense exports touch record ₹21,083 crore in annual deliveries.',
        'Exports include BrahMos cruise missiles, Pinaka rocket artillery, and radar tech.',
        'Private sector defense manufacturing firms driving 60% of export volume.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['India', 'Defense', 'Make in India', 'BrahMos', 'Exports'],
    location: 'New Delhi'
  },
  {
    id: 'art-india-national-highways',
    title: 'India Builds 34 km of National Expressways Per Day, Adding High-Speed Green Corridors',
    slug: 'india-national-expressway-construction-pace-record',
    summary: 'The Ministry of Road Transport and Highways completes access-controlled multi-lane expressways linking industrial freight hubs with integrated wildlife underpasses.',
    content: [
      'India’s national highway development pace has set global benchmarks with modern access-controlled expressways cutting logistics transit times in half.',
      'Key stretches on Delhi-Mumbai, Bengaluru-Chennai, and Nagpur-Hyderabad corridors feature automated electronic tolling, roadside solar lighting, and ecological tree buffers.',
      'Freight operators reported a 30% reduction in vehicle fuel consumption and commercial turnaround delays.'
    ],
    category: 'India',
    secondaryCategory: 'Business',
    imageUrl: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Smooth access-controlled multilane highway with sweeping green landscape.',
    author: {
      name: 'Rohan Deshmukh',
      role: 'Infrastructure Analyst',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Bureau',
    },
    publishedAt: '8h ago',
    publishedTimestamp: Date.now() - 485 * 60 * 1000,
    readTimeMinutes: 3,
    views: 11500,
    aiSummary: {
      keyPoints: [
        'National highway construction pace averages 34 km per day.',
        'Access-controlled expressways reduce freight shipping durations by 50%.',
        'Built with dedicated ecological wildlife underpasses and solar lighting.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['India', 'Expressways', 'Highways', 'Infrastructure', 'Logistics'],
    location: 'New Delhi'
  },
  {
    id: 'art-india-tiger-conservation',
    title: 'India’s Wild Tiger Population Crosses 3,682, Housing 75% of Global Wild Big Cats',
    slug: 'india-wild-tiger-population-reaches-3682-record',
    summary: 'National Tiger Conservation Authority reports healthy population rebound across Western Ghats, Central Indian Highlands, and Sundarbans with AI camera-trap surveillance.',
    content: [
      'India’s community-led wildlife conservation model celebrated a landmark achievement as latest census data confirmed a thriving wild tiger population of 3,682 individuals.',
      'Forest departments are utilizing AI camera traps and drone patrols to curb poaching and monitor corridor connectivity between protected national parks.',
      'Ecotourism revenues are directly channeled to fringe village panchayats, fostering coexistence between rural communities and apex predators.'
    ],
    category: 'India',
    secondaryCategory: 'Lifestyle',
    imageUrl: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Majestic Royal Bengal Tiger walking through natural dense forest reserve.',
    author: {
      name: 'Pooja Reddy',
      role: 'Environment Editor',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Nagpur Wildlife Bureau',
    },
    publishedAt: '9h ago',
    publishedTimestamp: Date.now() - 545 * 60 * 1000,
    readTimeMinutes: 3,
    views: 16200,
    aiSummary: {
      keyPoints: [
        'India hosts 3,682 wild tigers, representing 75% of the global wild population.',
        'AI camera traps and real-time drone monitoring protect forest corridors.',
        'Community ecotourism models ensure sustainable village coexistence.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['India', 'Tigers', 'Wildlife', 'Conservation', 'Environment'],
    location: 'Nagpur / Corbett'
  },
  ...EXTENDED_NEWS_ARTICLES,
  ...MORE_CATEGORIES_ARTICLES,
  ...DOMAIN_CATEGORIES_ARTICLES,
  ...ENTERTAINMENT_HEALTH_EDUCATION_ARTICLES,
  ...LIFESTYLE_TRENDING_ARTICLES,
  ...YOGA_ARTICLES
];

export const CREATORS_SPOTLIGHT: CreatorSpotlight[] = [
  {
    id: 'cr-1',
    name: 'Sravan Kumar Varma',
    handle: '@sravan_techintel',
    role: 'Deep Tech & Semiconductor Analyst',
    bio: 'Unpacking India’s semiconductor fab journey, AI hardware architectures, and Hyderabad tech startups.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    articlesCount: 42,
    subscribersCount: '28.4K',
    monthlyEarnings: '₹1,45,000',
    category: 'Technology',
    badges: ['Top Tech Voice', 'Verified Analyst', 'Hardware Fellow'],
    verified: true
  },
  {
    id: 'cr-2',
    name: 'Ananya Sen',
    handle: '@ananya_mediavoice',
    role: 'Creator Economy & Digital Media Fellow',
    bio: 'Championing hyper-local regional journalism, digital creator rights, and independent newsroom models.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    articlesCount: 68,
    subscribersCount: '45.1K',
    monthlyEarnings: '₹2,10,000',
    category: 'Entertainment',
    badges: ['Investigative Lead', 'Media Rights', 'Top Editor'],
    verified: true
  },
  {
    id: 'cr-3',
    name: 'Dr. Meera Swaminathan',
    handle: '@meera_deeptech',
    role: 'Biomedical & Quantum Science Lead',
    bio: 'Exploring genomics, indigenous quantum processors, and AI applications in Indian public healthcare.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    articlesCount: 54,
    subscribersCount: '34.8K',
    monthlyEarnings: '₹1,85,000',
    category: 'Science',
    badges: ['IISc Scholar', 'Genomics Fellow', 'Quantum Lead'],
    verified: true
  }
];

export const AI_TOOL_FEATURES: AIToolFeature[] = [
  {
    id: 'tool-ai-summary',
    title: 'Instant Neural Summaries',
    tagline: 'Instant 4-point neural synthesis',
    description: 'Synthesizes multi-page investigative pieces into 4 concise key takeaways and difficulty ratings in milliseconds.',
    badge: 'Real-time NLP',
    iconName: 'Sparkles',
    status: 'Live',
    metrics: '< 150ms latency'
  },
  {
    id: 'tool-credibility',
    title: 'Multi-Source Fact Scoring',
    tagline: 'Automated wire cross-verification',
    description: 'Cross-checks quotes, statistics, and government gazette records across trusted wire feeds to compute an objective credibility index.',
    badge: 'Trust & Safety',
    iconName: 'ShieldCheck',
    status: 'Live',
    metrics: '99.4% precision'
  },
  {
    id: 'tool-sentiment',
    title: 'Tone & Sentiment Analytics',
    tagline: 'Objective perspective analysis',
    description: 'Detects subjective bias, emotional slant, and policy perspectives to provide balanced news presentation.',
    badge: 'Neutrality',
    iconName: 'Gauge',
    status: 'Live',
    metrics: 'Multi-axis NLP'
  },
  {
    id: 'tool-translation',
    title: 'Indic Multi-Dialect Dubbing',
    tagline: '22 Indian scheduled languages',
    description: 'Translates and dubs verified news stories into Telugu, Hindi, Tamil, Kannada, and Marathi with cultural nuance.',
    badge: '22+ Languages',
    iconName: 'Globe',
    status: 'Beta',
    metrics: 'Neural Speech'
  }
];

export const AI_STUDIO_FEATURES = AI_TOOL_FEATURES;
