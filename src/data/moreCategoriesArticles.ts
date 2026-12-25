import { NewsArticle } from '../types/news';

export const MORE_CATEGORIES_ARTICLES: NewsArticle[] = [
  // ==========================================
  // 7. WORLD / GEOPOLITICS (10 Articles)
  // ==========================================
  {
    id: 'art-world-global-south-summit',
    title: 'India Leads Landmark Global South Dialogue on Ethical AI Governance and Digital Public Goods',
    slug: 'india-global-south-ai-governance-summit',
    summary: 'Delegates from 54 nations endorse the New Delhi Declaration on Open Digital Public Infrastructure (DPI), rejecting monopoly AI silos in favor of accessible, open-source technology frameworks.',
    content: [
      'The international summit concluded with unanimous agreement among participating Global South democracies to build collaborative open-source AI models and interoperable identity frameworks modeled after India’s UPI and Aadhaar architectures.',
      'Speaking at the plenary session, external affairs leaders emphasized that the fruits of generative intelligence must not be hoarded by a handful of mega-corporations.',
      'Participating nations will establish a joint sovereign fund for cross-border multilingual dataset collection, disaster response modeling, and agricultural climate intelligence.'
    ],
    category: 'World',
    secondaryCategory: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'International diplomatic delegates gathered at the Global Digital Governance Summit in New Delhi.',
    author: {
      name: 'Aditya S. Varma',
      role: 'Chief International Editor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Diplomatic Desk, New Delhi',
    },
    publishedAt: '30m ago',
    publishedTimestamp: Date.now() - 30 * 60 * 1000,
    readTimeMinutes: 5,
    isTrending: true,
    views: 24300,
    aiSummary: {
      keyPoints: [
        '54 nations ratify New Delhi Declaration on democratized AI governance.',
        'Focus on DPI models like UPI and DigiLocker as global digital commons.',
        'Joint sovereign fund established for climate and agricultural AI models.'
      ],
      credibilityScore: 99,
      sentiment: 'Objective',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['World', 'Geopolitics', 'Global South', 'DPI', 'Foreign Policy'],
    location: 'New Delhi / Geneva'
  },
  {
    id: 'art-world-un-climate-loss-fund',
    title: 'UN Climate Summit Operationalizes $100 Billion Loss and Damage Fund for Vulnerable Developing States',
    slug: 'un-climate-loss-and-damage-fund-operationalized',
    summary: 'Global environmental negotiators finalize governance rules in Geneva, ensuring rapid grant payouts to island nations and vulnerable coastal communities recovering from severe climate events.',
    content: [
      'In a milestone for climate justice, the United Nations Framework Convention on Climate Change has finalized operational protocols for the multilateral Loss and Damage Fund.',
      'Developing nations will receive direct sovereign grants without adding to external debt burdens.',
      'Climate scientists emphasized the urgent necessity of combining mitigation finance with early warning satellite infrastructure.'
    ],
    category: 'World',
    secondaryCategory: 'Science',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Earth viewed from space with swirling storm weather systems.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Global Affairs Analyst',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Geneva Bureau',
    },
    publishedAt: '1h ago',
    publishedTimestamp: Date.now() - 60 * 60 * 1000,
    readTimeMinutes: 4,
    views: 18700,
    aiSummary: {
      keyPoints: [
        '$100 Billion UN Loss and Damage Fund finalized in Geneva negotiations.',
        'Direct grant access for climate-vulnerable island and coastal nations.',
        'Prioritizes rapid disaster recovery and early warning radar tech.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['World', 'Climate', 'UN', 'Environment', 'Global Affairs'],
    location: 'Geneva'
  },
  {
    id: 'art-world-semiconductor-pact',
    title: 'Quad Democracies Sign Resilient High-Tech Semiconductor Supply Chain Early Warning Agreement',
    slug: 'quad-semiconductor-supply-chain-early-warning-agreement',
    summary: 'India, US, Japan, and Australia establish joint data monitoring mechanisms to prevent critical chip shortages and rare earth mineral bottlenecks in automotive and defense lines.',
    content: [
      'Diplomatic leaders from the Quad nations have inked a strategic accord establishing an automated early-warning telemetry system for raw semiconductor supply chains.',
      'The agreement covers joint exploration of critical lithium, gallium, and germanium minerals across member nations.',
      'The initiative seeks to protect democratic industrial supply chains from unilateral trade disruptions and geopolitical chokepoints.'
    ],
    category: 'World',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Macro photograph of high-tech silicon wafer circuit traces.',
    author: {
      name: 'Aditya S. Varma',
      role: 'Strategic Affairs Editor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Tokyo / New Delhi',
    },
    publishedAt: '2h ago',
    publishedTimestamp: Date.now() - 120 * 60 * 1000,
    readTimeMinutes: 4,
    views: 15400,
    aiSummary: {
      keyPoints: [
        'Quad alliance formalizes early warning mechanism for semiconductor supply chains.',
        'Joint exploration of critical minerals including lithium, gallium, and germanium.',
        'Guarantees industrial supply chain resilience against geopolitical disruption.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['World', 'Quad', 'Semiconductors', 'Geopolitics', 'Diplomacy'],
    location: 'Tokyo'
  },
  {
    id: 'art-world-fusion-energy-iter',
    title: 'ITER International Fusion Reactor in France Powers Up Magnetic Tokamak Coil Systems',
    slug: 'iter-fusion-reactor-powers-magnetic-tokamak-coils',
    summary: 'Scientists from 35 collaborating nations celebrate major cryogenic cooling milestone, setting the stage for controlled plasma generation mimicking the power of stars.',
    content: [
      'The International Thermonuclear Experimental Reactor (ITER) in Saint-Paul-lez-Durance, France, has achieved cryogenic supercooling across its massive toroidal field coils.',
      'India’s critical contribution—the world’s largest stainless steel cryostat vessel manufactured by Indian engineers—held vacuum integrity under extreme thermal gradients.',
      'Fusion energy promises safe, limitless, zero-carbon baseload electricity without long-lived radioactive waste.'
    ],
    category: 'World',
    secondaryCategory: 'Science',
    imageUrl: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Advanced scientific research facility and vacuum chamber equipment.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Nuclear Physics Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Paris Bureau',
    },
    publishedAt: '3h ago',
    publishedTimestamp: Date.now() - 180 * 60 * 1000,
    readTimeMinutes: 4,
    views: 13200,
    aiSummary: {
      keyPoints: [
        'ITER achieves cryogenic supercooling of toroidal magnetic coils.',
        'Indian-manufactured world-record cryostat vessel passes structural tests.',
        'Major milestone toward achieving net-positive fusion energy generation.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Deep Dive'
    },
    tags: ['World', 'ITER', 'Fusion Energy', 'Science', 'Physics'],
    location: 'Paris'
  },
  {
    id: 'art-world-space-station-treaty',
    title: 'New International Moon & Mars Artemis Accords Add 8 Signatory Democracies',
    slug: 'artemis-accords-lunar-mars-exploration-pact',
    summary: 'Global space agencies formalize peaceful resource utilization, heritage preservation, and interoperable lunar rescue protocols for upcoming crewed South Pole expeditions.',
    content: [
      'Multilateral space cooperation reached a new high as eight additional nations signed the Artemis Accords for transparent lunar exploration.',
      'The treaty establishes deconfliction zones around historic landing sites and creates open standards for lunar oxygen extraction and water-ice processing.',
      'Collaborative missions to establish permanent scientific habitats at the lunar South Pole are scheduled to begin in 2027.'
    ],
    category: 'World',
    secondaryCategory: 'Science',
    imageUrl: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'High-resolution surface photograph of the Moon cratered landscape.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Space Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Washington / New Delhi',
    },
    publishedAt: '4h ago',
    publishedTimestamp: Date.now() - 240 * 60 * 1000,
    readTimeMinutes: 3,
    views: 16900,
    aiSummary: {
      keyPoints: [
        'Eight new democratic nations sign Artemis Accords for lunar exploration.',
        'Establishes safety zones and shared standards for water-ice extraction.',
        'Prepares for permanent manned scientific research base at Moon South Pole.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['World', 'Space', 'Moon', 'Artemis', 'NASA', 'ISRO'],
    location: 'Washington DC'
  },
  {
    id: 'art-world-antarctic-marine-reserve',
    title: 'International Antarctic Commission Creates World’s Largest Protected Marine Sanctuary in Southern Ocean',
    slug: 'antarctic-southern-ocean-marine-protected-sanctuary',
    summary: 'A treaty covering 2.2 million square kilometers bans commercial industrial krill trawling, protecting vital foraging corridors for blue whales, emperor penguins, and seals.',
    content: [
      'In a historic victory for marine biodiversity conservation, the Commission for the Conservation of Antarctic Marine Living Resources (CCAMLR) has established the East Antarctic Marine Protected Area.',
      'The sanctuary acts as a critical biological buffer zone against rising ocean acidification and warming currents.',
      'Marine biologists emphasized that preserving Antarctic krill biomass is essential to sustaining global marine food webs.'
    ],
    category: 'World',
    secondaryCategory: 'Science',
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Scenic turquoise icebergs floating in pristine Antarctic glacial waters.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Marine Sciences Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hobart Bureau',
    },
    publishedAt: '5h ago',
    publishedTimestamp: Date.now() - 300 * 60 * 1000,
    readTimeMinutes: 3,
    views: 12100,
    aiSummary: {
      keyPoints: [
        '2.2 Million sq km marine sanctuary designated in East Antarctica.',
        'Bans commercial krill trawling to preserve marine mammals and penguins.',
        'Crucial global climate buffer against ocean warming and acidification.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['World', 'Antarctica', 'Oceans', 'Conservation', 'Marine Biology'],
    location: 'Hobart'
  },
  {
    id: 'art-world-global-ai-treaty',
    title: 'Council of Europe AI Framework Convention Signed by 30 Global Nations with Human Rights Protections',
    slug: 'council-of-europe-ai-treaty-human-rights',
    summary: 'The legally binding international treaty establishes strict safeguards against unauthorized automated surveillance, biometric discrimination, and deceptive algorithmic manipulation.',
    content: [
      'The first-ever legally binding global treaty on Artificial Intelligence has been signed in Strasbourg, establishing shared legal accountability for generative AI systems.',
      'Signatory nations must guarantee transparent algorithmic appeal mechanisms for citizens impacted by automated public decision-making.',
      'Civil society organizations lauded the treaty’s balanced framework that preserves technological innovation while protecting fundamental civil liberties.'
    ],
    category: 'World',
    secondaryCategory: 'AI',
    imageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Legal volumes and diplomatic treaty signing podium in international hall.',
    author: {
      name: 'Aditya S. Varma',
      role: 'International Legal Editor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Strasbourg Bureau',
    },
    publishedAt: '6h ago',
    publishedTimestamp: Date.now() - 360 * 60 * 1000,
    readTimeMinutes: 4,
    views: 14700,
    aiSummary: {
      keyPoints: [
        '30 nations sign first legally binding global treaty governing AI ethics.',
        'Mandates human rights impact assessments for automated government systems.',
        'Provides legal recourse against deceptive synthetic media and bias.'
      ],
      credibilityScore: 98,
      sentiment: 'Objective',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['World', 'AI Treaty', 'Human Rights', 'Europe', 'Ethics'],
    location: 'Strasbourg'
  },
  {
    id: 'art-world-clean-energy-trade-corridor',
    title: 'India-Middle East-Europe Economic Corridor (IMEC) Green Hydrogen Cable Roadmap Finalized',
    slug: 'imec-corridor-green-hydrogen-cable-roadmap',
    summary: 'Participating governments announce joint feasibility studies for underwater high-voltage direct current (HVDC) power lines and digital data cables linking Mumbai to Piraeus.',
    content: [
      'The multi-modal IMEC economic corridor has reached a key engineering milestone with the finalization of subsea energy and data connectivity routes.',
      'The corridor will transport clean solar power generated in Indian and Arabian solar fields directly to European industrial centers.',
      'High-speed digital cables will cut internet ping latency between Asian financial centers and European exchanges by 35%.'
    ],
    category: 'World',
    secondaryCategory: 'Business',
    imageUrl: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Global maritime route visualization map and undersea telecommunications cabling.',
    author: {
      name: 'Rohan Deshmukh',
      role: 'International Trade Analyst',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Dubai / New Delhi',
    },
    publishedAt: '7h ago',
    publishedTimestamp: Date.now() - 420 * 60 * 1000,
    readTimeMinutes: 3,
    views: 16500,
    aiSummary: {
      keyPoints: [
        'IMEC corridor finalizes subsea HVDC power and fiber optic cable blueprints.',
        'Direct transport of green electricity from Indian solar fields to Europe.',
        'Reduces digital communication latency between Asia and Europe by 35%.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['World', 'IMEC', 'Trade Corridor', 'Clean Energy', 'Geopolitics'],
    location: 'Dubai'
  },
  {
    id: 'art-world-who-pandemic-accord',
    title: 'World Health Assembly Passes Universal Pandemic Accord for Global Genomic Surveillance & Vaccine Equity',
    slug: 'who-universal-pandemic-accord-passed',
    summary: '194 member states agree on rapid sample sharing protocols, intellectual property pooling for emergency therapeutics, and localized vaccine manufacturing in developing continents.',
    content: [
      'The World Health Organization (WHO) has concluded historical negotiations, adopting the Universal Pandemic Agreement with broad consensus.',
      'Developing countries will receive guaranteed access to 20% of life-saving medical counter-measures produced during health emergencies.',
      'India’s Genome Valley and global biomedical hubs are designated regional training centers for rapid vaccine manufacturing.'
    ],
    category: 'World',
    secondaryCategory: 'Health',
    imageUrl: 'https://images.unsplash.com/photo-1584483766114-2cea6facdf57?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Biomedical research scientists examining viral molecular culture specimens.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Global Health Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Geneva Bureau',
    },
    publishedAt: '8h ago',
    publishedTimestamp: Date.now() - 480 * 60 * 1000,
    readTimeMinutes: 4,
    views: 11400,
    aiSummary: {
      keyPoints: [
        '194 countries adopt WHO Universal Pandemic Accord.',
        'Guarantees 20% emergency vaccine and therapeutic quotas for developing nations.',
        'Global genomic sequencing network established for rapid pathogen detection.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['World', 'WHO', 'Health', 'Vaccines', 'Global Health'],
    location: 'Geneva'
  },
  {
    id: 'art-world-sustainable-aviation-fuel',
    title: 'International Aviation Body Mandates 10% Sustainable Aviation Fuel (SAF) Blend by 2030',
    slug: 'icao-sustainable-aviation-fuel-mandate-2030',
    summary: 'Airlines worldwide accelerate bio-refinery supply contracts, producing jet fuel from agricultural waste and non-edible cooking oils to slash flight carbon emissions.',
    content: [
      'The International Civil Aviation Organization (ICAO) has passed binding decarbonization targets for commercial airlines operating international flight routes.',
      'Bio-refineries in India, Brazil, and Europe are scaling up enzymatic refining to transform municipal and agricultural residue into drop-in aviation fuel.',
      'Major global carriers completed cross-continental demonstration flights powered by 100% pure SAF with zero flight engine anomalies.'
    ],
    category: 'World',
    secondaryCategory: 'Business',
    imageUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Commercial aircraft flying above majestic white cloud formations.',
    author: {
      name: 'Rohan Deshmukh',
      role: 'Aviation Analyst',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Montreal Bureau',
    },
    publishedAt: '9h ago',
    publishedTimestamp: Date.now() - 540 * 60 * 1000,
    readTimeMinutes: 3,
    views: 12800,
    aiSummary: {
      keyPoints: [
        'ICAO mandates 10% sustainable aviation fuel blend across international aviation by 2030.',
        'Bio-jet fuel produced from agrarian straw and used cooking oils.',
        'Cuts aviation greenhouse emissions by 80% compared to fossil kerosene.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['World', 'Aviation', 'SAF', 'Sustainability', 'Climate'],
    location: 'Montreal'
  },

  // ==========================================
  // 8. POLITICS & GOVERNANCE (10 Articles)
  // ==========================================
  {
    id: 'art-pol-parliament-digital-bill',
    title: 'Parliament Passes Landmark Digital Competition & Fair Marketplace Legislation',
    slug: 'parliament-passes-digital-competition-bill',
    summary: 'The new law prohibits anti-competitive self-preferencing by dominant big-tech digital gatekeepers, ensuring equal market discovery for regional developers and Indian startups.',
    content: [
      'In a decisive bipartisan legislative vote, Parliament passed the Digital Competition Bill establishing ex-ante regulations for Systemically Significant Digital Enterprises (SSDEs).',
      'The law prohibits platform gatekeepers from bundling proprietary apps or restricting third-party payment gateways and alternative app stores.',
      'Indian startup founders hailed the legislation as a historic victory for open innovation and fair consumer choice.'
    ],
    category: 'Politics',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Illuminated Parliament House complex framed by evening gardens in New Delhi.',
    author: {
      name: 'Aditya S. Varma',
      role: 'Parliamentary Affairs Editor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Parliament House Bureau, New Delhi',
    },
    publishedAt: '40m ago',
    publishedTimestamp: Date.now() - 40 * 60 * 1000,
    readTimeMinutes: 4,
    isFeatured: true,
    views: 17400,
    aiSummary: {
      keyPoints: [
        'Digital Competition Bill passed by Parliament to regulate big-tech gatekeepers.',
        'Prohibits self-preferencing algorithms and opens app marketplace competition.',
        'Provides legal backing for domestic Indian app developers and startups.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['Politics', 'Parliament', 'Digital Competition', 'Startups', 'Governance'],
    location: 'New Delhi'
  },
  {
    id: 'art-pol-women-reservation-act',
    title: 'Delimitation Commission Finalizes Blueprint for 33% Women Reservation in Lok Sabha & State Assemblies',
    slug: 'delimitation-commission-women-reservation-act',
    summary: 'The statutory commission outlines rotation methodology across electoral constituencies, ensuring historic female representation in legislative lawmaking from 2029 polls.',
    content: [
      'The Nari Shakti Vandan Adhiniyam implementation roadmap is proceeding on schedule with the publication of draft constituency allocation rules.',
      'The system ensures fair representation for women candidates across urban, rural, and reserved constituencies through transparent lottery rotations.',
      'Political parties across the ideological spectrum are conducting state-level training programs for women civic leaders and panchayat heads.'
    ],
    category: 'Politics',
    secondaryCategory: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Women civic leaders and parliamentarians conferring at national governance conference.',
    author: {
      name: 'Pooja Reddy',
      role: 'Senior Bureau Chief',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Bureau',
    },
    publishedAt: '1h ago',
    publishedTimestamp: Date.now() - 75 * 60 * 1000,
    readTimeMinutes: 3,
    views: 14600,
    aiSummary: {
      keyPoints: [
        'Delimitation commission publishes roadmap for 33% women parliamentary reservation.',
        'Constituency rotation framework ensures balanced representation across regions.',
        'Major political parties launch grassroots candidate mentoring programs.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Politics', 'Women Reservation', 'Lok Sabha', 'Democracy', 'Elections'],
    location: 'New Delhi'
  },
  {
    id: 'art-pol-election-commission-voting',
    title: 'Election Commission Expands Home Voting & Multi-Constituency Remote EVMs for Senior Citizens',
    slug: 'election-commission-home-voting-remote-evm',
    summary: 'Chief Election Commissioner announces seamless ballot access for citizens aged 80+ and persons with disabilities, achieving 99.2% voter participation in pilot district elections.',
    content: [
      'The Election Commission of India has institutionalized doorstep voting protocols, deploying mobile polling teams accompanied by security and video surveillance to eligible citizens.',
      'Remote Electronic Voting Machines (R-EVMs) designed to allow domestic migrant workers to vote in their home constituencies without traveling are entering phase-2 field trials.',
      'Electoral observers noted the significant jump in voter satisfaction and civic engagement among elderly voters.'
    ],
    category: 'Politics',
    secondaryCategory: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Voter casting democratic ballot during national general elections.',
    author: {
      name: 'Aditya S. Varma',
      role: 'Governance Editor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Bureau',
    },
    publishedAt: '2h ago',
    publishedTimestamp: Date.now() - 135 * 60 * 1000,
    readTimeMinutes: 3,
    views: 11900,
    aiSummary: {
      keyPoints: [
        'Doorstep home voting formalized nationwide for senior citizens aged 80+ and PwD.',
        'Remote EVM trials underway to allow migrant labor to vote from workplace cities.',
        'Transparent video recording ensures absolute ballot integrity.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Politics', 'Election Commission', 'Voting', 'Democracy', 'Elections'],
    location: 'New Delhi'
  },
  {
    id: 'art-pol-telangana-assembly-welfare',
    title: 'Telangana Legislative Assembly Passes Landmark ₹50,000 Crore Rythu Bharosa & Crop Loan Waiver Act',
    slug: 'telangana-assembly-rythu-bharosa-loan-waiver',
    summary: 'Unanimous legislative approval ensures direct cash transfers of ₹15,000 per acre to verified farmers while clearing outstanding institutional crop loans up to ₹2 lakh.',
    content: [
      'The Telangana Legislative Assembly concluded its budget session with the formal enactment of the Agricultural Debt Relief and Input Support Bill.',
      'Direct Benefit Transfer (DBT) funds were credited directly to 4.2 million farmer bank accounts, verified against digital land title registers without intermediary leakage.',
      'Speaker of the Assembly lauded members for constructive debates focusing on agricultural sustainability and micro-irrigation subsidies.'
    ],
    category: 'Politics',
    secondaryCategory: 'Telangana',
    imageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Legislative assembly chamber with marble pillars and speaker podium.',
    author: {
      name: 'Pooja Reddy',
      role: 'Senior Bureau Chief',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Telangana Assembly Bureau, Hyderabad',
    },
    publishedAt: '3h ago',
    publishedTimestamp: Date.now() - 195 * 60 * 1000,
    readTimeMinutes: 3,
    views: 15800,
    aiSummary: {
      keyPoints: [
        'Telangana Assembly passes ₹50,000 Crore Rythu Bharosa and loan waiver legislation.',
        'Direct bank transfers of ₹15,000 per acre credited to 4.2 million farmers.',
        'Bank loans up to ₹2 Lakh waived to alleviate agrarian debt burdens.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Politics', 'Telangana', 'Rythu Bharosa', 'Farmers', 'Assembly'],
    location: 'Hyderabad'
  },
  {
    id: 'art-pol-ap-panchayat-e-governance',
    title: 'Andhra Pradesh Grama Sachivalayam Network Wins National E-Governance Platinum Award',
    slug: 'andhra-pradesh-grama-sachivalayam-e-governance-award',
    summary: 'The decentralized village secretariat model delivers 540 public government certificates and welfare benefits at citizens’ doorsteps within guaranteed 72-hour SLAs.',
    content: [
      'The Ministry of Personnel, Public Grievances and Pensions has conferred the National Platinum Award on Andhra Pradesh’s village and ward secretariat system.',
      'Over 15,000 secretariats staffed by local village volunteers process pension disbursements, caste certificates, and land mutation records using biometric authentication.',
      'Citizen satisfaction indices collected via automated IVR reached an all-time high of 96.8%.'
    ],
    category: 'Politics',
    secondaryCategory: 'Andhra Pradesh',
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Citizen receiving e-governance service verification at modern digital public service kiosk.',
    author: {
      name: 'N. Chandrasekhar Rao',
      role: 'Regional Editor',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Vijayawada Bureau',
    },
    publishedAt: '4h ago',
    publishedTimestamp: Date.now() - 255 * 60 * 1000,
    readTimeMinutes: 3,
    views: 12700,
    aiSummary: {
      keyPoints: [
        'Andhra Pradesh village secretariats win National E-Governance Platinum Award.',
        '540 public services delivered at doorsteps within guaranteed 72-hour timeline.',
        'Citizen satisfaction ratings touch 96.8% across rural mandals.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Politics', 'Andhra Pradesh', 'E-Governance', 'Public Service', 'Decentralization'],
    location: 'Vijayawada'
  },
  {
    id: 'art-pol-inter-state-water-tribunal',
    title: 'Inter-State Water Dispute Tribunal Adopts Real-Time AI Telemetry for River Basin Releases',
    slug: 'inter-state-water-tribunal-ai-telemetry-river-releases',
    summary: 'Automated satellite river discharge sensors on Godavari and Krishna reservoirs eliminate data disputes, ensuring fair, algorithmically calibrated seasonal water shares.',
    content: [
      'In a breakthrough for cooperative federalism, the Central Water Commission has linked all major reservoir sluice gates in the Krishna and Godavari basins to automated telemetry.',
      'Real-time river stage and rainfall sensors transmit encrypted data directly to a public dashboard, preventing disputes over recorded inflow figures.',
      'State irrigation ministers commended the transparent data sharing that safeguards standing crops across riparian states.'
    ],
    category: 'Politics',
    secondaryCategory: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Massive dam spillway releasing controlled surge of river water through open floodgates.',
    author: {
      name: 'N. Chandrasekhar Rao',
      role: 'Regional Editor',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '5h ago',
    publishedTimestamp: Date.now() - 315 * 60 * 1000,
    readTimeMinutes: 3,
    views: 10400,
    aiSummary: {
      keyPoints: [
        'Real-time satellite sensors monitor Krishna and Godavari reservoir inflows.',
        'Transparent public dashboard eliminates inter-state water measurement disputes.',
        'Ensures algorithmically balanced water distribution during drought spells.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Politics', 'Water Security', 'Federalism', 'Krishna', 'Godavari'],
    location: 'New Delhi / Hyderabad'
  },
  {
    id: 'art-pol-urban-local-body-reforms',
    title: 'Ministry of Housing Releases ₹18,000 Crore Municipal Reform Grants Linked to Green Performance',
    slug: 'municipal-reform-grants-green-performance-cities',
    summary: 'Urban local bodies in Tier-1 and Tier-2 cities receive fiscal incentives for 100% municipal solid waste segregation, sewage water recycling, and municipal green bond ratings.',
    content: [
      'Under the Urban Reform Incentive Scheme, municipal corporations across India are adopting credit rating improvements to issue municipal bonds for urban infrastructure.',
      'Hyderabad, Pune, Visakhapatnam, and Surat topped the green municipal rankings with automated tertiary sewage treatment plants that sell recycled water to industrial units.',
      'The ministry stated that future grants will be tied to open geospatial mapping of urban tree canopies.'
    ],
    category: 'Politics',
    secondaryCategory: 'Business',
    imageUrl: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Modern cityscape with green parks and wide transit boulevards.',
    author: {
      name: 'Aditya S. Varma',
      role: 'Urban Governance Analyst',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Bureau',
    },
    publishedAt: '6h ago',
    publishedTimestamp: Date.now() - 375 * 60 * 1000,
    readTimeMinutes: 3,
    views: 9600,
    aiSummary: {
      keyPoints: [
        '₹18,000 Crore municipal fiscal incentives released for green urban reforms.',
        'Hyderabad, Pune, and Vizag lead in sewage recycling and municipal bond credit ratings.',
        'Ties future funding directly to environmental sustainability benchmarks.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Politics', 'Urban Governance', 'Cities', 'Municipal Bonds', 'Sustainability'],
    location: 'New Delhi'
  },
  {
    id: 'art-pol-rti-portal-faceless',
    title: 'Central Information Commission Launches Faceless Digital RTI Appeal Portal with 15-Day Resolution',
    slug: 'faceless-digital-rti-appeal-portal-launched',
    summary: 'The new system leverages AI document indexing to assign second appeals to randomized appellate benches, cutting average pendency times from 18 months to 15 days.',
    content: [
      'The Central Information Commission (CIC) has transitioned its entire dispute resolution mechanism to a paperless, faceless digital appellate workflow.',
      'Appellants and public information officers attend hearings via encrypted video conferencing, while AI transcription generates court order drafts in real time.',
      'Transparency advocates commended the rapid reduction of backlog in public interest disclosures.'
    ],
    category: 'Politics',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Digital tablet displaying legal documents and electronic signatures.',
    author: {
      name: 'Aditya S. Varma',
      role: 'Legal Affairs Correspondent',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Bureau',
    },
    publishedAt: '7h ago',
    publishedTimestamp: Date.now() - 435 * 60 * 1000,
    readTimeMinutes: 3,
    views: 11100,
    aiSummary: {
      keyPoints: [
        'Faceless digital RTI appeals system reduces case backlog by 85%.',
        'Appeals resolved within 15-day timeframe via video hearings and AI document sorting.',
        'Eliminates physical paperwork and travel hurdles for transparency petitioners.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Politics', 'RTI', 'Transparency', 'Judiciary', 'Governance'],
    location: 'New Delhi'
  },
  {
    id: 'art-pol-tribal-forest-rights',
    title: 'Title Deeds for 1.2 Million Acres of Community Forest Land Formally Transferred to Indigenous Panchayats',
    slug: 'title-deeds-community-forest-rights-transferred',
    summary: 'The Ministry of Tribal Affairs completes historical demarcation of community forest resource rights under FRA 2006, empowering Gram Sabhas to sustainably harvest and sell minor forest produce.',
    content: [
      'In a historic celebration of indigenous autonomy, title deeds for 1.2 million acres of pristine community forest land were handed over to Gram Sabhas across Telangana, Andhra Pradesh, Odisha, and Chhattisgarh.',
      'Tribal cooperatives have integrated mobile e-auctions for honey, tendu leaves, and organic spices, securing 100% of retail sale proceeds without middleman commissions.',
      'The initiative combines traditional ecological knowledge with forest wildfire prevention satellite patrols.'
    ],
    category: 'Politics',
    secondaryCategory: 'Lifestyle',
    imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Sunlight filtering through dense community forest canopy.',
    author: {
      name: 'Pooja Reddy',
      role: 'Senior Bureau Chief',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Bhadradri Bureau',
    },
    publishedAt: '8h ago',
    publishedTimestamp: Date.now() - 495 * 60 * 1000,
    readTimeMinutes: 3,
    views: 13400,
    aiSummary: {
      keyPoints: [
        '1.2 Million acres of community forest rights granted to indigenous Gram Sabhas.',
        'E-auctions ensure 100% retail profit realization for minor forest produce.',
        'Empowers tribal youth with sustainable agro-forestry livelihoods.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Politics', 'Forest Rights', 'Tribal Affairs', 'Community', 'Environment'],
    location: 'Bhadradri Kothagudem'
  },
  {
    id: 'art-pol-civil-services-reform',
    title: 'Mission Karmayogi Digital Competency Framework Implemented for 3 Million Central & State Civil Servants',
    slug: 'mission-karmayogi-civil-services-competency-framework',
    summary: 'Bureaucrats across ministries complete competency-based modules in data-driven policymaking, citizen grievance redressal, and empathetic public administration.',
    content: [
      'The Capacity Building Commission announced that over 3 million civil servants have enrolled on the iGOT Karmayogi digital learning platform.',
      'The curriculum replaces outdated rote procedures with modern courses on public project financing, cyber hygiene, and rapid disaster response.',
      'Senior administrators noted a 40% improvement in inter-departmental file clearance speeds.'
    ],
    category: 'Politics',
    secondaryCategory: 'Education',
    imageUrl: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Civil service administrative complex in government secretariat precinct.',
    author: {
      name: 'Aditya S. Varma',
      role: 'Governance Editor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Bureau',
    },
    publishedAt: '9h ago',
    publishedTimestamp: Date.now() - 555 * 60 * 1000,
    readTimeMinutes: 3,
    views: 8900,
    aiSummary: {
      keyPoints: [
        'Mission Karmayogi trains 3 million civil servants in modern public governance.',
        'Focus on digital data-driven policymaking and rapid grievance redressal.',
        'Inter-ministerial project clearance turnaround times improve by 40%.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Politics', 'Civil Services', 'Governance', 'Mission Karmayogi', 'Reforms'],
    location: 'New Delhi'
  }
];
