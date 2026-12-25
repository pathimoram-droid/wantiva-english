import { NewsArticle } from '../types/news';

export const EXTENDED_NEWS_ARTICLES: NewsArticle[] = [
  // ==========================================
  // 5. TECHNOLOGY (10 Articles)
  // ==========================================
  {
    id: 'art-tech-quantum-supremacy',
    title: 'Indian Researchers Achieve Quantum Entanglement Record with 64-Qubit Superconducting Processor',
    slug: 'quantum-entanglement-record-64-qubit-processor',
    summary: 'A team of physicists and computer scientists at TIFR and IISc demonstrates high-fidelity quantum error correction, paving the path for fault-tolerant quantum computing in cryptographic defense.',
    content: [
      'India’s National Quantum Mission achieved a historic milestone today with the demonstration of stable coherence times across a 64-qubit superconducting quantum array.',
      'The processor utilizes custom cryogenic dilution refrigerators engineered domestically in Hyderabad and Bengaluru.',
      'The research consortium is opening cloud access to Indian academic institutions and aerospace startups for quantum chemistry simulations.'
    ],
    category: 'Technology',
    secondaryCategory: 'Science',
    imageUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Cryogenic quantum computing chandelier apparatus operating near absolute zero.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Quantum Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'IISc Bengaluru Lab',
    },
    publishedAt: '40m ago',
    publishedTimestamp: Date.now() - 40 * 60 * 1000,
    readTimeMinutes: 4,
    views: 16400,
    aiSummary: {
      keyPoints: [
        '64-qubit superconducting processor achieves record quantum coherence.',
        'Domestic cryogenic hardware developed under National Quantum Mission.',
        'Cloud access opened for academic drug discovery and cryptographic research.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Deep Dive'
    },
    tags: ['Technology', 'Quantum', 'Physics', 'Computing', 'DeepTech'],
    location: 'Bengaluru'
  },
  {
    id: 'art-tech-6g-telecom',
    title: 'Bharat 6G Alliance Finalizes Terahertz Spectrum Standards & Ultra-Low Latency Mesh Protocols',
    slug: 'bharat-6g-alliance-terahertz-spectrum-standards',
    summary: 'India’s telecom standards bodies submit sovereign patent proposals to ITU, focusing on non-terrestrial satellite integration and intelligent reflective surfaces.',
    content: [
      'Building on India’s record 5G rollout, the Bharat 6G consortium has published foundational specifications for sub-terahertz radio interfaces.',
      'The technology promises sub-millisecond roundtrip latencies and holographic telepresence over wireless channels.',
      'Pilot testbeds in Hyderabad and Chennai will begin live field trials in early 2027.'
    ],
    category: 'Technology',
    secondaryCategory: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'High-frequency wireless telecommunication antenna and transceiver array.',
    author: {
      name: 'Aditya S. Varma',
      role: 'Chief Technology Editor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Bureau',
    },
    publishedAt: '1h ago',
    publishedTimestamp: Date.now() - 75 * 60 * 1000,
    readTimeMinutes: 3,
    views: 12800,
    aiSummary: {
      keyPoints: [
        'Bharat 6G alliance files international patents for Terahertz spectrum.',
        'Enables integrated satellite-terrestrial mesh networks.',
        'Live testbed trials commencing across Indian technical institutes.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['Technology', '6G', 'Telecom', '5G', 'Connectivity'],
    location: 'New Delhi'
  },
  {
    id: 'art-tech-cyber-cloud-sovereignty',
    title: 'India Mandates Sovereign Cloud Data Isolation for Critical Banking and Healthcare Infrastructure',
    slug: 'india-sovereign-cloud-mandate-banking-healthcare',
    summary: 'The Data Protection Board issues strict compliance deadlines requiring critical citizen telemetry to be stored exclusively within certified domestic data centres.',
    content: [
      'The Digital Personal Data Protection (DPDP) implementation rules have formalized strict isolation mandates for sensitive citizen records.',
      'Major global cloud providers have expanded local availability zones in Hyderabad, Mumbai, and Chennai to comply with encryption and residency rules.',
      'Financial regulators will conduct quarterly automated security audits across all digital lending platforms.'
    ],
    category: 'Technology',
    secondaryCategory: 'Politics',
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Row of illuminated high-security server racks inside enterprise data center.',
    author: {
      name: 'Aditya S. Varma',
      role: 'Cybersecurity Editor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Bureau',
    },
    publishedAt: '2h ago',
    publishedTimestamp: Date.now() - 135 * 60 * 1000,
    readTimeMinutes: 4,
    views: 10400,
    aiSummary: {
      keyPoints: [
        'DPDP rules mandate domestic cloud storage for vital healthcare and financial data.',
        'Cloud hyperscalers accelerate data center investments in Hyderabad and Mumbai.',
        'Continuous cryptographic compliance auditing enforced.'
      ],
      credibilityScore: 99,
      sentiment: 'Analytical',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['Technology', 'Cloud', 'Data Privacy', 'DPDP', 'Cybersecurity'],
    location: 'New Delhi'
  },
  {
    id: 'art-tech-riscv-processors',
    title: 'Shakti & Vega: Indigenous RISC-V Open-Source Processors Enter Mass Commercial Production',
    slug: 'shakti-vega-indigenous-riscv-processors-production',
    summary: 'IIT Madras and C-DAC processors power smart meters, industrial automation controllers, and defense IoT modules, reducing dependence on proprietary x86 and ARM architectures.',
    content: [
      'India’s open-source silicon revolution reached a decisive milestone as commercial fab partners delivered the first batch of 500,000 Shakti 64-bit processors.',
      'The chips deliver energy efficiency for edge computing while eliminating proprietary licensing royalties.',
      'State utilities across Telangana and Andhra Pradesh are deploying Shakti-powered smart electricity meters.'
    ],
    category: 'Technology',
    secondaryCategory: 'AI',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Semiconductor microcontroller board with embedded processing chip.',
    author: {
      name: 'Sravan Kumar Varma',
      role: 'Semiconductor Analyst',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Chennai / Hyderabad',
    },
    publishedAt: '3h ago',
    publishedTimestamp: Date.now() - 195 * 60 * 1000,
    readTimeMinutes: 3,
    views: 11900,
    aiSummary: {
      keyPoints: [
        'First commercial production run of 500,000 Shakti RISC-V chips completed.',
        'Eliminates proprietary licensing costs for IoT and industrial controllers.',
        'Integrated into smart power grids across southern states.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Technology', 'RISC-V', 'Semiconductors', 'Hardware', 'OpenSource'],
    location: 'Chennai'
  },
  {
    id: 'art-tech-solid-state-battery',
    title: 'Solid-State Battery Breakthrough: Indian Lab Achieves 1,000 km EV Range on Single 10-Minute Charge',
    slug: 'solid-state-battery-breakthrough-1000km-range',
    summary: 'Scientists at ARCI Hyderabad develop ceramic solid-state electrolytes that eliminate thermal runaway risks while doubling energy density compared to traditional lithium-ion cells.',
    content: [
      'The International Advanced Research Centre for Powder Metallurgy and New Materials (ARCI) in Hyderabad has filed patents for a new non-flammable solid-state battery architecture.',
      'The cells demonstrate 92% capacity retention after 2,500 rapid-charge cycles under extreme Indian summer temperatures.',
      'Automotive battery joint ventures have been formed to set up pilot manufacturing in Telangana.'
    ],
    category: 'Technology',
    secondaryCategory: 'Science',
    imageUrl: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'High-density electric vehicle battery pack modules in testing rig.',
    author: {
      name: 'Rohan Deshmukh',
      role: 'Clean Energy Analyst',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '4h ago',
    publishedTimestamp: Date.now() - 255 * 60 * 1000,
    readTimeMinutes: 4,
    views: 15300,
    aiSummary: {
      keyPoints: [
        'ARCI Hyderabad develops non-flammable ceramic solid-state EV battery.',
        'Enables 1,000 km driving range with 10-minute fast charging capability.',
        '92% capacity retention verified over 2,500 accelerated charge cycles.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['Technology', 'EV', 'Batteries', 'CleanTech', 'Innovation'],
    location: 'Hyderabad'
  },
  {
    id: 'art-tech-space-robotics',
    title: 'Autonomous In-Orbit Satellite Servicing & Refueling Robot Developed by Indian Space Startups',
    slug: 'autonomous-in-orbit-satellite-servicing-robotics',
    summary: 'Space robotics engineers in Hyderabad demonstrate robotic docking arms capable of extending active communication satellite lifespans by up to 8 years in geostationary orbit.',
    content: [
      'Private space-tech startups in Hyderabad and Bengaluru have unveiled specialized autonomous robotic servicing craft designed to rendezvous with aging satellites.',
      'The system uses stereo computer vision and cold-gas thrusters to align with docking rings with sub-millimeter precision.',
      'The commercial launch is scheduled aboard an ISRO PSLV mission in late 2026.'
    ],
    category: 'Technology',
    secondaryCategory: 'Science',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Orbital satellite orbiting above Earth atmosphere with solar panels deployed.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Space Tech Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Space Hub',
    },
    publishedAt: '5h ago',
    publishedTimestamp: Date.now() - 315 * 60 * 1000,
    readTimeMinutes: 3,
    views: 9700,
    aiSummary: {
      keyPoints: [
        'In-orbit robotic servicing craft extends communications satellite lifespan.',
        'Autonomous docking with millimeter precision using computer vision.',
        'Commercial demonstration mission booked on ISRO launcher.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Technology', 'SpaceTech', 'Robotics', 'Satellites', 'ISRO'],
    location: 'Hyderabad'
  },
  {
    id: 'art-tech-ar-hud-helmets',
    title: 'Augmented Reality Smart Helmets with Heads-Up HUDs Deployed for Industrial Safety',
    slug: 'augmented-reality-smart-helmets-industrial-safety',
    summary: 'Engineers at steel plants, refineries, and metro tunnel construction sites adopt AR helmets that overlay thermal telemetry, gas leak warnings, and 3D blueprints in real time.',
    content: [
      'Industrial wearable tech made in India is dramatically enhancing field worker safety in heavy engineering environments.',
      'The ruggedized helmets feature micro-OLED transparent visors and voice-command controls, allowing technicians to pull up wiring diagrams hands-free.',
      'Safety audits report a 60% decrease in operational maintenance errors.'
    ],
    category: 'Technology',
    secondaryCategory: 'Lifestyle',
    imageUrl: 'https://images.unsplash.com/photo-1508873696983-2df5293cb325?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Industrial engineer wearing protective equipment and augmented reality headset.',
    author: {
      name: 'Rohan Deshmukh',
      role: 'Industrial Tech Analyst',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Mumbai Bureau',
    },
    publishedAt: '6h ago',
    publishedTimestamp: Date.now() - 375 * 60 * 1000,
    readTimeMinutes: 3,
    views: 8400,
    aiSummary: {
      keyPoints: [
        'Augmented reality smart helmets deployed across major industrial plant floors.',
        'Real-time HUD displays thermal data, hazardous gas alerts, and 3D schematics.',
        'Reduces industrial maintenance errors by 60%.'
      ],
      credibilityScore: 97,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Technology', 'Augmented Reality', 'Wearables', 'Safety', 'Industry'],
    location: 'Mumbai'
  },
  {
    id: 'art-tech-drones-logistics',
    title: 'Autonomous Heavy-Lift Cargo Drones Commence Daily Deliveries to Remote Himalayan Clinics',
    slug: 'heavy-lift-cargo-drones-himalayan-medical-deliveries',
    summary: 'DGCA-certified beyond-visual-line-of-sight (BVLOS) drone corridors deliver temperature-sensitive vaccines, blood bags, and emergency antivenom across mountainous terrain in 20 minutes.',
    content: [
      'High-altitude drone logistics networks are overcoming treacherous road blockages and landslides across Uttarakhand and Himachal Pradesh.',
      'The electric VTOL drones carry 15 kg payloads through sub-zero blizzards with automated fail-safe return-to-base protocols.',
      'Health departments have expanded drone delivery stations to cover 85 remote primary healthcare outposts.'
    ],
    category: 'Technology',
    secondaryCategory: 'Health',
    imageUrl: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'High-altitude autonomous cargo drone flying over scenic mountain landscape.',
    author: {
      name: 'Aditya S. Varma',
      role: 'Aviation & Tech Editor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Dehradun Bureau',
    },
    publishedAt: '7h ago',
    publishedTimestamp: Date.now() - 435 * 60 * 1000,
    readTimeMinutes: 3,
    views: 11200,
    aiSummary: {
      keyPoints: [
        'BVLOS autonomous cargo drones deliver emergency medicines in high Himalayas.',
        'Cuts critical delivery transit times from 6 hours on mountain roads to 20 minutes.',
        'Expanded to 85 remote primary healthcare centers.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Technology', 'Drones', 'Logistics', 'Healthcare', 'Aviation'],
    location: 'Dehradun'
  },
  {
    id: 'art-tech-biometric-upi',
    title: 'Iris & Fingerprint Biometric UPI Kiosks Enable Cardless Cashless Transit Across Indian Metros',
    slug: 'biometric-upi-iris-cashless-transit-metros',
    summary: 'Commuters in Hyderabad, Bengaluru, and Delhi breeze through automated fare collection gates using Aadhaar-linked optical biometric authentication with sub-second gate opens.',
    content: [
      'Urban transit systems in India are testing frictionless biometric payment gates that eliminate physical smart cards and mobile barcode scanning.',
      'High-speed contactless 3D iris cameras authenticate passengers without requiring physical contact or slowing down rush-hour queues.',
      'User privacy is safeguarded through zero-knowledge cryptographic proof protocols.'
    ],
    category: 'Technology',
    secondaryCategory: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Modern biometric sensor interface scanning digital verification pattern.',
    author: {
      name: 'Aditya S. Varma',
      role: 'Technology Editor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '8h ago',
    publishedTimestamp: Date.now() - 495 * 60 * 1000,
    readTimeMinutes: 3,
    views: 9800,
    aiSummary: {
      keyPoints: [
        'Contactless iris biometric gates allow seamless subway ticketing.',
        'Sub-second gate clearing keeps rush hour footfall moving swiftly.',
        'Zero-knowledge encryption protects commuter privacy.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Technology', 'Biometrics', 'Transit', 'Fintech', 'UPI'],
    location: 'Hyderabad'
  },
  {
    id: 'art-tech-generative-3d-printing',
    title: '3D Concrete Printing Builds 1,000 Disaster-Resilient Modular Homes in Just 90 Days',
    slug: '3d-concrete-printing-disaster-resilient-homes',
    summary: 'Automated robotic gantry printers utilizing carbon-negative geo-polymer cement construct durable, insulated homes for coastal communities prone to tropical cyclones.',
    content: [
      'Construction tech startups in Chennai and Visakhapatnam are pioneering robotic 3D additive manufacturing for rapid affordable housing.',
      'The robotic arm deposits continuous layers of reinforced geopolymer mix, completing an entire 650-sq-ft structural envelope within 24 hours.',
      'The buildings offer superior thermal insulation and withstand 200 km/h cyclone gusts.'
    ],
    category: 'Technology',
    secondaryCategory: 'Science',
    imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Robotic automated 3D printing gantry constructing architectural wall layers.',
    author: {
      name: 'Rohan Deshmukh',
      role: 'Infrastructure Tech Analyst',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Chennai Bureau',
    },
    publishedAt: '9h ago',
    publishedTimestamp: Date.now() - 555 * 60 * 1000,
    readTimeMinutes: 3,
    views: 12100,
    aiSummary: {
      keyPoints: [
        'Robotic 3D printers erect complete house shells in 24 hours.',
        'Disaster-resilient design engineered to survive severe tropical cyclones.',
        'Uses carbon-negative geopolymer cement reducing footprint by 40%.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Technology', '3D Printing', 'Housing', 'Robotics', 'Sustainability'],
    location: 'Chennai / Vizag'
  },

  // ==========================================
  // 6. BUSINESS & MARKETS (10 Articles)
  // ==========================================
  {
    id: 'art-sensex-rally',
    title: 'Sensex Surges 540 Points, Nifty Breaches 25,180 on Massive Foreign Portfolio Inflows',
    slug: 'sensex-nifty-surge-fii-inflows-record-highs',
    summary: 'Indian benchmark indices rallied strongly led by IT, clean energy, and banking bellwethers as institutional global funds increased weightage on robust corporate earnings.',
    content: [
      'The Indian equity markets scaled fresh milestones today with the 30-share BSE Sensex leaping 540.30 points to touch 82,410.25.',
      'Market capitalization across all BSE-listed companies surged past the landmark $5.2 trillion mark, solidifying India’s ranking as the fourth largest global stock exchange.',
      'Sectoral gains were dominated by semiconductor packaging, IT services, renewable utilities, and private commercial lenders.'
    ],
    category: 'Business',
    secondaryCategory: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Trading room screens visualizing real-time financial market gains.',
    author: {
      name: 'Rohan Deshmukh',
      role: 'Senior Financial Analyst',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Dalal Street Bureau, Mumbai',
    },
    publishedAt: '45m ago',
    publishedTimestamp: Date.now() - 45 * 60 * 1000,
    readTimeMinutes: 3,
    isTrending: true,
    views: 21900,
    aiSummary: {
      keyPoints: [
        'Sensex rallies 540 points to 82,410; Nifty 50 comfortably crosses 25,180.',
        'Total BSE market capitalization crosses historic $5.2 Trillion threshold.',
        'Foreign portfolio investors pour $1.8 billion into domestic tech and green energy.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Business', 'Sensex', 'Stock Market', 'Nifty', 'Economy'],
    location: 'Mumbai'
  },
  {
    id: 'art-biz-rbi-monetary-policy',
    title: 'RBI Keeps Repo Rate Steady at 6.5%, Forecasts Resilient 7.2% Fiscal Growth with Tamed Inflation',
    slug: 'rbi-monetary-policy-repo-rate-steady-growth-outlook',
    summary: 'The Monetary Policy Committee unanimously votes to maintain policy stance, highlighting solid financial balance sheets and manageable food price indices.',
    content: [
      'Reserve Bank of India Governor announced the bi-monthly monetary policy resolution, noting that domestic macroeconomic fundamentals remain exceptionally strong.',
      'The central bank retained headline inflation projections at 4.5% while noting that core retail inflation has eased to multi-year lows.',
      'Bank credit growth continues at a healthy 15.4% clip, driven by corporate capacity expansions and retail housing mortgages.'
    ],
    category: 'Business',
    secondaryCategory: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Currency notes and financial documents on analyst desk.',
    author: {
      name: 'Rohan Deshmukh',
      role: 'Financial Analyst',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Mumbai Bureau',
    },
    publishedAt: '2h ago',
    publishedTimestamp: Date.now() - 120 * 60 * 1000,
    readTimeMinutes: 3,
    views: 14200,
    aiSummary: {
      keyPoints: [
        'RBI maintains repo rate at 6.5% with positive macro growth trajectory.',
        'Annual GDP expansion forecast pegged firmly at 7.2%.',
        'Bank lending growth stays robust at 15.4% across manufacturing and retail.'
      ],
      credibilityScore: 99,
      sentiment: 'Objective',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Business', 'RBI', 'Interest Rates', 'Banking', 'Economy'],
    location: 'Mumbai'
  },
  {
    id: 'art-biz-startup-unicorns',
    title: 'India Adds 14 New AI & ClimateTech Unicorns as Venture Funding Rebounds 65% in 2026',
    slug: 'india-adds-14-new-unicorns-venture-funding-rebounds',
    summary: 'Venture capital deals in Bengaluru, Hyderabad, and Delhi-NCR shift heavily toward deep-tech, space hardware, and clean-tech startups reaching billion-dollar valuations.',
    content: [
      'The Indian startup ecosystem has demonstrated remarkable maturity with venture capital deployments reaching $16.8 billion in the current calendar year.',
      'Unlike the e-commerce wave of earlier years, the current crop of unicorns consists of B2B generative AI infrastructure, battery chemistries, and autonomous aerospace firms.',
      'Founders highlighted stronger focus on positive operating cash flows and sustainable unit economics.'
    ],
    category: 'Business',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Modern startup workspace with entrepreneurs collaborating around interactive screens.',
    author: {
      name: 'Aditya S. Varma',
      role: 'Startups & Tech Editor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Bengaluru Bureau',
    },
    publishedAt: '3h ago',
    publishedTimestamp: Date.now() - 180 * 60 * 1000,
    readTimeMinutes: 4,
    views: 16800,
    aiSummary: {
      keyPoints: [
        '14 new deep-tech and climate startups cross $1 Billion unicorn valuation.',
        'Total venture funding rebounds 65% reaching $16.8 billion annually.',
        'High investor focus on operational profitability and B2B tech IP.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Business', 'Startups', 'Venture Capital', 'Unicorns', 'Tech'],
    location: 'Bengaluru'
  },
  {
    id: 'art-biz-fdi-manufacturing',
    title: 'Foreign Direct Investment (FDI) in Indian Manufacturing Jumps 48% to Record $42 Billion',
    slug: 'fdi-manufacturing-india-jumps-48-percent',
    summary: 'Global corporations accelerate China-Plus-One diversification, investing heavily in electronics assembly, specialty chemicals, and automotive engineering plants across South India.',
    content: [
      'Official Department for Promotion of Industry and Internal Trade (DPIIT) figures show industrial FDI hitting unprecedented highs.',
      'States offering streamlined single-window clearances like Telangana, Andhra Pradesh, Tamil Nadu, and Gujarat captured over 70% of fresh inflows.',
      'Global supply chain executives cited reliable logistics corridors and skilled technical talent as key drivers for long-term factory commitments.'
    ],
    category: 'Business',
    secondaryCategory: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Industrial precision automation manufacturing facility in operational swing.',
    author: {
      name: 'Rohan Deshmukh',
      role: 'Trade & Financial Analyst',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Bureau',
    },
    publishedAt: '4h ago',
    publishedTimestamp: Date.now() - 240 * 60 * 1000,
    readTimeMinutes: 3,
    views: 12500,
    aiSummary: {
      keyPoints: [
        'FDI in manufacturing surges 48% to $42 Billion in record inflow.',
        'Electronics, specialty chemicals, and renewable equipment lead investment.',
        'Southern industrial corridors account for majority of capital deployment.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Business', 'FDI', 'Manufacturing', 'Economy', 'Investments'],
    location: 'New Delhi'
  },
  {
    id: 'art-biz-gst-collections',
    title: 'Monthly GST Collections Touch All-Time Record ₹1.95 Lakh Crore Signaling Strong Consumer Demand',
    slug: 'gst-collections-record-1-point-95-lakh-crore',
    summary: 'Widened tax compliance, digital e-invoicing, and high retail festive sales across Tier-2 and Tier-3 cities power 12.8% year-on-year revenue growth.',
    content: [
      'The Ministry of Finance released gross Goods and Services Tax (GST) revenues, surpassing previous records to touch ₹1,95,400 crore.',
      'Inter-state commerce and domestic transactions registered healthy double-digit growth, reflecting robust consumer sentiment across both urban and rural markets.',
      'State revenue collections across Telangana and Andhra Pradesh expanded by 14% and 13% respectively.'
    ],
    category: 'Business',
    secondaryCategory: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Financial accounting calculator, receipts, and revenue charts.',
    author: {
      name: 'Rohan Deshmukh',
      role: 'Financial Analyst',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Bureau',
    },
    publishedAt: '5h ago',
    publishedTimestamp: Date.now() - 300 * 60 * 1000,
    readTimeMinutes: 3,
    views: 13800,
    aiSummary: {
      keyPoints: [
        'GST collections achieve record ₹1.95 Lakh Crore milestone.',
        '12.8% year-over-year expansion driven by domestic economic consumption.',
        'Both Telangana and Andhra Pradesh record over 13% tax revenue growth.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Business', 'GST', 'Tax Revenue', 'Economy', 'Finance'],
    location: 'New Delhi'
  },
  {
    id: 'art-biz-aviation-order-boom',
    title: 'Indian Airlines Induct 150 New Fuel-Efficient Aircraft to Meet 20% Surging Domestic Passenger Traffic',
    slug: 'indian-airlines-induct-150-aircraft-passenger-boom',
    summary: 'Aviation carriers expand fleets with new neo aircraft, opening 45 direct regional flight routes connecting Tier-2 cities like Visakhapatnam, Warangal, and Rajahmundry.',
    content: [
      'India’s commercial aviation market is maintaining its status as the world’s fastest-growing air travel corridor with daily domestic fliers crossing 500,000.',
      'New regional connectivity under the UDAN scheme has made air travel affordable for first-time fliers in non-metro centers.',
      'Airport infrastructure developers are accelerating terminal expansions at Hyderabad, Vijayawada, and Bengaluru airports.'
    ],
    category: 'Business',
    secondaryCategory: 'Lifestyle',
    imageUrl: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Modern commercial passenger jet parked at airport terminal gate under evening sky.',
    author: {
      name: 'Aditya S. Varma',
      role: 'Aviation Analyst',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Bureau',
    },
    publishedAt: '6h ago',
    publishedTimestamp: Date.now() - 360 * 60 * 1000,
    readTimeMinutes: 3,
    views: 11400,
    aiSummary: {
      keyPoints: [
        '150 new fuel-efficient aircraft inducted across Indian airlines in 2026.',
        'Daily domestic air passengers consistently cross 500,000 travelers.',
        '45 new regional direct routes operationalized to Tier-2 cities.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Business', 'Aviation', 'Air Travel', 'Economy', 'UDAN'],
    location: 'New Delhi'
  },
  {
    id: 'art-biz-real-estate-reits',
    title: 'Commercial Office Leasing in Hyderabad & Bengaluru Hits Historic High of 62 Million Sq. Ft.',
    slug: 'commercial-office-leasing-hyderabad-bengaluru-record',
    summary: 'Global capability centers (GCCs) and AI engineering labs drive unprecedented demand for Grade-A sustainable office campuses with green LEED Platinum certifications.',
    content: [
      'Commercial real estate absorption across India’s top tech hubs has set an all-time record, outpacing major global commercial business districts.',
      'Hyderabad captured 34% of national net office absorption, driven by large campus commitments from Fortune 500 enterprise tech teams in the Financial District and HITEC City.',
      'Real Estate Investment Trusts (REITs) listed on Indian bourses posted dividend yields of 7.8%, attracting massive retail and institutional participation.'
    ],
    category: 'Business',
    secondaryCategory: 'Telangana',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Gleaming glass skyscrapers in Hyderabad Financial District.',
    author: {
      name: 'Pooja Reddy',
      role: 'Real Estate Editor',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '7h ago',
    publishedTimestamp: Date.now() - 420 * 60 * 1000,
    readTimeMinutes: 3,
    views: 14600,
    aiSummary: {
      keyPoints: [
        'Hyderabad & Bengaluru drive 62 Million sq. ft. of commercial office leasing.',
        'Global Capability Centers (GCCs) drive 45% of high-value office demand.',
        'REIT investments deliver stable 7.8% yields to domestic investors.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Business', 'Real Estate', 'Hyderabad', 'REITs', 'GCCs'],
    location: 'Hyderabad'
  },
  {
    id: 'art-biz-green-bonds',
    title: 'Sovereign Green Bonds Worth ₹35,000 Crore Oversubscribed by International Climate Funds',
    slug: 'sovereign-green-bonds-oversubscribed-climate-funds',
    summary: 'The government successfully prices sovereign green debt at tight yields to finance green hydrogen generation, electric bus public fleets, and coastal mangrove restoration.',
    content: [
      'India’s sovereign green bond issuance witnessed strong global demand from ESG funds in London, Tokyo, and New York, with the issue oversubscribed 4.2 times.',
      'Funds raised are ring-fenced for capital expenditure in zero-emission public transport and pumped hydro energy storage.',
      'Financial analysts praised the transparency of the sovereign green taxonomy framework.'
    ],
    category: 'Business',
    secondaryCategory: 'Science',
    imageUrl: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Wind turbine blades turning against deep orange sunset.',
    author: {
      name: 'Rohan Deshmukh',
      role: 'Sustainable Finance Analyst',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Mumbai Bureau',
    },
    publishedAt: '8h ago',
    publishedTimestamp: Date.now() - 480 * 60 * 1000,
    readTimeMinutes: 3,
    views: 9900,
    aiSummary: {
      keyPoints: [
        '₹35,000 Crore sovereign green bond issuance oversubscribed 4.2 times.',
        'Proceeds earmarked for green hydrogen and clean electric city buses.',
        'Strong validation from global environmental ESG asset managers.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Business', 'Green Bonds', 'ESG', 'Climate Finance', 'Sustainability'],
    location: 'Mumbai'
  },
  {
    id: 'art-biz-pharma-generics-export',
    title: 'Indian Pharmaceutical Exports Cross $32 Billion Led by Biosimilars and Complex Injectables',
    slug: 'indian-pharma-exports-cross-32-billion-biosimilars',
    summary: 'Indian drugmakers strengthen market share in North America and Europe, providing affordable life-saving oncology and immunology medications.',
    content: [
      'The Pharmaceuticals Export Promotion Council of India (Pharmexcil) confirmed that pharmaceutical shipments reached an all-time record of $32.4 billion.',
      'Hyderabad-based drugmakers in Genome Valley accounted for the largest share of complex biosimilar approvals from the US FDA and European EMA.',
      'Export growth was bolstered by expanded clinical research infrastructure and indigenous automation in sterile manufacturing lines.'
    ],
    category: 'Business',
    secondaryCategory: 'Health',
    imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Pharmaceutical production line packaging sterile medicine blister packs.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Health Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '9h ago',
    publishedTimestamp: Date.now() - 540 * 60 * 1000,
    readTimeMinutes: 3,
    views: 13100,
    aiSummary: {
      keyPoints: [
        'Indian pharma exports touch all-time high of $32.4 Billion.',
        'High growth in complex oncology biosimilars and sterile injectables.',
        'Genome Valley in Hyderabad cements role as pharmacy to the world.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Business', 'Pharma', 'Exports', 'Health', 'Hyderabad'],
    location: 'Hyderabad'
  },
  {
    id: 'art-biz-retail-gold-etf',
    title: 'Retail Inflows into Gold ETFs & Sovereign Gold Bonds Surge as Safe-Haven Demand Strengthens',
    slug: 'retail-gold-etf-inflows-surge-safe-haven',
    summary: 'Domestic retail investors allocate record ₹8,500 crore into digital paper gold instruments, seeking balanced portfolio diversification amidst global currency volatility.',
    content: [
      'Asset management firms in India reported a 45% jump in monthly systematic investment plans (SIPs) directed toward Gold Exchange Traded Funds (ETFs).',
      'Millennial and Gen-Z investors are increasingly choosing digital sovereign gold over physical jewelry for transparent purity and zero storage costs.',
      'Fund managers noted that digital gold accounts now comprise 12% of total retail portfolio holdings.'
    ],
    category: 'Business',
    secondaryCategory: 'Lifestyle',
    imageUrl: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Stack of pure gold bullion bars with reflective metallic sheen.',
    author: {
      name: 'Rohan Deshmukh',
      role: 'Commodities Analyst',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Mumbai Bureau',
    },
    publishedAt: '10h ago',
    publishedTimestamp: Date.now() - 600 * 60 * 1000,
    readTimeMinutes: 3,
    views: 11900,
    aiSummary: {
      keyPoints: [
        'Gold ETF retail inflows surge 45% to ₹8,500 crore in single quarter.',
        'Young investors prefer digital paper gold over physical ornaments for zero storage friction.',
        'Provides balanced portfolio hedging against global macro volatility.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Business', 'Gold', 'ETFs', 'Investing', 'Finance'],
    location: 'Mumbai'
  }
];
