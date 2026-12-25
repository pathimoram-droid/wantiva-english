import { NewsArticle } from '../types/news';

export const DOMAIN_CATEGORIES_ARTICLES: NewsArticle[] = [
  // ==========================================
  // 9. SCIENCE (10 Articles)
  // ==========================================
  {
    id: 'art-isro-cryo',
    title: 'ISRO Successfully Hot-Tests Next-Gen Semi-Cryogenic 2000 kN Engine for Next-Gen Launch Vehicles',
    slug: 'isro-semi-cryogenic-engine-hot-test-success',
    summary: 'The kerosene-liquid oxygen engine tested at Mahendragiri Propulsion Complex doubles payload capability for heavy commercial satellite constellations and future interplanetary probes.',
    content: [
      'The Indian Space Research Organisation (ISRO) has achieved a milestone with the successful 720-second continuous hot test of the SCE-200 semi-cryogenic engine.',
      'The engine operates on environment-friendly refined aviation kerosene (Isrosene) and liquid oxygen, generating 2,000 kilonewtons of sea-level thrust.',
      'The new propulsion stage will power the Next-Generation Launch Vehicle (NGLV) designed to establish the Bharatiya Antariksh Station in low-Earth orbit.'
    ],
    category: 'Science',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1517976487588-4680b5435952?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Cryogenic rocket propulsion engine test firing with intense fiery exhaust plume.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Space & Physics Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Mahendragiri Test Complex',
    },
    publishedAt: '1h ago',
    publishedTimestamp: Date.now() - 60 * 60 * 1000,
    readTimeMinutes: 4,
    isFeatured: true,
    views: 28400,
    aiSummary: {
      keyPoints: [
        'ISRO qualifies 2,000 kN semi-cryogenic rocket engine in 720-second hot test.',
        'Runs on eco-friendly Isrosene propellant, doubling orbital payload capacity.',
        'Core propulsion system for India’s upcoming sovereign Space Station launch vehicle.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['Science', 'ISRO', 'Space', 'Rocketry', 'Cryogenics'],
    location: 'Mahendragiri / Sriharikota'
  },
  {
    id: 'art-sci-quantum-materials',
    title: 'Indian Physicists Discover Room-Temperature Superconducting Properties in Engineered 2D Graphene Heterostructures',
    slug: 'room-temperature-superconductivity-graphene-heterostructures',
    summary: 'Researchers at Hyderabad Central University and IISc discover zero electrical resistance in twist-angle graphene bilayers under ambient atmospheric pressure.',
    content: [
      'In a physics breakthrough published in Nature Materials, an Indian research team has documented anomalous dissipationless electron flow at 21°C.',
      'The synthetic material consists of trilayer graphene stacked at a precise magic angle of 1.1 degrees, locked with boron nitride dielectric layers.',
      'If scaled, room-temperature superconductors could eliminate power loss across national electric grids and supercharge magnetic levitation transit.'
    ],
    category: 'Science',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Atomic force microscope visualizing hexagonal lattice structure of graphene.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Materials Physics Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Science Lab',
    },
    publishedAt: '2h ago',
    publishedTimestamp: Date.now() - 120 * 60 * 1000,
    readTimeMinutes: 4,
    views: 21200,
    aiSummary: {
      keyPoints: [
        'Zero electrical resistance observed in twisted trilayer graphene at room temperature.',
        'Joint research from University of Hyderabad and Indian Institute of Science.',
        'Potential to revolutionize global electrical power distribution and MRI magnet design.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Deep Dive'
    },
    tags: ['Science', 'Physics', 'Superconductors', 'Graphene', 'Nanotechnology'],
    location: 'Hyderabad'
  },
  {
    id: 'art-sci-chandrayaan-water-map',
    title: 'Chandrayaan-3 Pragyan Rover Data Yields First High-Resolution Subsurface Mineral & Water Ice Depth Map',
    slug: 'chandrayaan-3-pragyan-subsurface-water-ice-depth-map',
    summary: 'Analysis of alpha particle X-ray spectrometer and laser-induced breakdown spectroscopy data reveals extensive ferromagnesian anorthosite minerals and buried ice deposits at lunar South Pole.',
    content: [
      'Planetary geologists analyzing lunar telemetry from Chandrayaan-3 have published the most detailed chemical atlas of the Moon’s southern polar highland regolith.',
      'The underground thermal probes detected a steep thermal gradient, indicating that volatile water ice resides just 10 centimeters beneath the insulating dusty soil.',
      'The findings provide foundational coordinates for future resource-harvesting operations under international space collaboration.'
    ],
    category: 'Science',
    secondaryCategory: 'World',
    imageUrl: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Lunar surface craters photographed during space exploration mission.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Space Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Bengaluru Space Bureau',
    },
    publishedAt: '3h ago',
    publishedTimestamp: Date.now() - 180 * 60 * 1000,
    readTimeMinutes: 4,
    views: 25900,
    aiSummary: {
      keyPoints: [
        'Chandrayaan-3 data confirms shallow subsurface water-ice at lunar South Pole.',
        'Chemical spectroscopy maps abundant anorthosite and metallic magnesium deposits.',
        'Vital baseline map for permanent international lunar science research bases.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['Science', 'ISRO', 'Chandrayaan', 'Moon', 'Space Exploration'],
    location: 'Bengaluru'
  },
  {
    id: 'art-sci-fusion-stellarator',
    title: 'Indian Plasma Research Institute Unveils Compact Stellarator Magnetic Fusion Prototype',
    slug: 'indian-plasma-institute-compact-stellarator-fusion-prototype',
    summary: 'Scientists at the Institute for Plasma Research in Gandhinagar achieve steady-state 50-million-degree plasma confinement using twisted 3D superconducting coils.',
    content: [
      'India’s indigenous nuclear fusion research program achieved an milestone with the commissioning of the SST-2 compact stellarator.',
      'Unlike tokamaks which require pulsed currents, the complex 3D twist of stellarator magnetic coils provides continuous, inherently stable plasma equilibrium.',
      'The breakthrough positions Indian researchers at the forefront of clean commercial fusion power research.'
    ],
    category: 'Science',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Intricate magnetic vacuum chamber for advanced nuclear fusion research.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Plasma Physics Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Gandhinagar Bureau',
    },
    publishedAt: '4h ago',
    publishedTimestamp: Date.now() - 240 * 60 * 1000,
    readTimeMinutes: 4,
    views: 14700,
    aiSummary: {
      keyPoints: [
        'SST-2 compact stellarator achieves continuous 50-million-degree plasma confinement.',
        'Complex 3D superconducting coils ensure stable steady-state magnetic confinement.',
        'Major milestone toward carbon-free baseload commercial fusion power.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Deep Dive'
    },
    tags: ['Science', 'Fusion', 'Plasma Physics', 'Clean Energy', 'Research'],
    location: 'Gandhinagar'
  },
  {
    id: 'art-sci-desalination-graphene',
    title: 'Solar-Powered Graphene Nanofiltration Desalinates 100,000 Liters of Seawater Daily for Coastal Villages',
    slug: 'solar-graphene-nanofiltration-seawater-desalination',
    summary: 'CSIR and IIT Madras install zero-electricity membrane filtration plants along the Andhra and Tamil Nadu coasts, converting saline seawater into potable drinking water.',
    content: [
      'A low-cost solar thermal desalination system developed by Indian materials scientists is solving drinking water scarcity in coastal fishing hamlets.',
      'The multi-stage nanoporous graphene oxide membrane rejects 99.8% of dissolved salts and heavy metals using pure solar evaporation heat.',
      'The project provides free potable water meeting WHO standards to 40 coastal panchayats.'
    ],
    category: 'Science',
    secondaryCategory: 'Andhra Pradesh',
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Clear ocean water filtering through modern clean desalination installation.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Environmental Sciences Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Chennai / Visakhapatnam',
    },
    publishedAt: '5h ago',
    publishedTimestamp: Date.now() - 300 * 60 * 1000,
    readTimeMinutes: 3,
    views: 12900,
    aiSummary: {
      keyPoints: [
        'Solar graphene nanofiltration plant generates 100,000 liters of drinking water daily.',
        'Operates with zero grid electricity utilizing pure solar thermal evaporation.',
        'Deployed across 40 coastal panchayats in Andhra Pradesh and Tamil Nadu.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Science', 'Desalination', 'Clean Water', 'Graphene', 'Solar'],
    location: 'Visakhapatnam'
  },
  {
    id: 'art-sci-ancient-climate-monsoon',
    title: 'Cave Stalagmites in Meghalaya Reveal 10,000-Year High-Precision Indian Monsoon Climate Cycle Record',
    slug: 'meghalaya-stalagmites-10000-year-monsoon-record',
    summary: 'Isotopic geochemical analysis of Mawmluh cave formations gives climatologists accurate cyclical data to predict multi-decadal rainfall patterns and mitigate droughts.',
    content: [
      'Geologists from the Birbal Sahni Institute of Palaeosciences have extracted high-resolution oxygen isotope timelines from Meghalayan stalagmites.',
      'The records pinpoint historical mega-drought episodes and demonstrate how solar variability and Indian Ocean Dipole oscillation modulate summer monsoon intensity.',
      'Climate modelers are integrating the 10,000-year calibration data into supercomputer climate models to improve 10-year agricultural forecasts.'
    ],
    category: 'Science',
    secondaryCategory: 'Science',
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Limestone cave stalactites and geological formations in subterranean cavern.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Paleoclimate Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Shillong Bureau',
    },
    publishedAt: '6h ago',
    publishedTimestamp: Date.now() - 360 * 60 * 1000,
    readTimeMinutes: 4,
    views: 11500,
    aiSummary: {
      keyPoints: [
        '10,000-year continuous monsoon climate timeline mapped from Meghalaya cave stalagmites.',
        'Unpacks cyclical interactions between solar output and Indian Ocean climate cycles.',
        'Calibrates national supercomputers for long-range agricultural rainfall forecasts.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Deep Dive'
    },
    tags: ['Science', 'Climate', 'Monsoon', 'Geology', 'Research'],
    location: 'Shillong'
  },
  {
    id: 'art-sci-crispr-drought-rice',
    title: 'CRISPR Gene-Edited Saline and Drought-Resistant Rice Varieties Cleared for Commercial Farmer Sowing',
    slug: 'crispr-gene-edited-drought-resistant-rice-sowing',
    summary: 'ICAR scientists develop non-transgenic gene-edited paddy varieties that yield 28% higher grain harvests in alkaline soil and during prolonged monsoon dry spells.',
    content: [
      'The Indian Council of Agricultural Research (ICAR) has issued biosafety clearance for SDN-1 gene-edited rice cultivars Pusa Basmati 1979 and 1985.',
      'The targeted genetic edit enhances root cellular water-retention channels without introducing foreign DNA sequences.',
      'Field trials in Telangana, Andhra Pradesh, and Punjab demonstrated significant yield protection despite a 35% reduction in irrigation water.'
    ],
    category: 'Science',
    secondaryCategory: 'Telangana',
    imageUrl: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Golden harvest-ready rice paddy field with lush grain ears under clear sky.',
    author: {
      name: 'Pooja Reddy',
      role: 'AgriScience Editor',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Agri Bureau',
    },
    publishedAt: '7h ago',
    publishedTimestamp: Date.now() - 420 * 60 * 1000,
    readTimeMinutes: 3,
    views: 13800,
    aiSummary: {
      keyPoints: [
        'ICAR approves non-transgenic CRISPR gene-edited drought-resilient rice.',
        'Delivers 28% higher crop yield under severe water stress and soil alkalinity.',
        'Requires 35% less irrigation water, preserving precious groundwater tables.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Science', 'CRISPR', 'Agriculture', 'Rice', 'Biotech'],
    location: 'Hyderabad'
  },
  {
    id: 'art-sci-giant-metrewave-telescope',
    title: 'Giant Metrewave Radio Telescope in Pune Discovers Mysterious Giant Radio Galaxy Spanning 16 Million Light-Years',
    slug: 'giant-metrewave-radio-telescope-discovers-giant-radio-galaxy',
    summary: 'Astronomers at NCRA use low-frequency radio arrays to map the largest cosmic relativistic plasma jet structure ever observed in the distant universe.',
    content: [
      'Astronomers utilizing the Giant Metrewave Radio Telescope (GMRT) in Khodad near Pune have identified a colossal megastructure known as a giant radio galaxy.',
      'The relativistic plasma lobes, propelled by a supermassive black hole at the galactic nucleus, span over 16 million light-years across intergalactic space.',
      'International astrophysics journals published the findings, commending GMRT’s world-leading low-frequency sensitivity.'
    ],
    category: 'Science',
    secondaryCategory: 'World',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Deep space cosmic nebula glowing with vibrant interstellar dust and stars.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Astrophysics Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Pune Astronomy Bureau',
    },
    publishedAt: '8h ago',
    publishedTimestamp: Date.now() - 480 * 60 * 1000,
    readTimeMinutes: 4,
    views: 18400,
    aiSummary: {
      keyPoints: [
        'GMRT Pune maps colossal radio galaxy spanning 16 Million light-years across space.',
        'Relativistic plasma jets driven by supermassive black hole at galactic core.',
        'Showcases world-leading capabilities of India’s low-frequency radio telescope array.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Deep Dive'
    },
    tags: ['Science', 'Astronomy', 'GMRT', 'Astrophysics', 'Space'],
    location: 'Pune'
  },
  {
    id: 'art-sci-synthetic-enzymes-plastic',
    title: 'Engineered Bacterial Enzymes Biodegrade PET Plastic Waste into Non-Toxic Monomers in 48 Hours',
    slug: 'engineered-bacterial-enzymes-biodegrade-pet-plastic',
    summary: 'Biotechnology researchers at CSIR-IICT Hyderabad formulate thermostable PETase enzymes that break down industrial micro-plastics at room temperature for circular recycling.',
    content: [
      'In a breakthrough for plastic waste management, scientists at the Indian Institute of Chemical Technology (IICT) in Hyderabad have engineered a high-efficiency catalytic enzyme.',
      'The biocatalyst depolymerizes single-use plastic bottles into pure terephthalic acid and ethylene glycol within 48 hours without producing toxic byproducts.',
      'Pilot bioreactors are currently operational at municipal waste sorting facilities in Hyderabad.'
    ],
    category: 'Science',
    secondaryCategory: 'Telangana',
    imageUrl: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Biomedical laboratory glassware containing enzymatic reaction solution.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Biotechnology Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad IICT Bureau',
    },
    publishedAt: '9h ago',
    publishedTimestamp: Date.now() - 540 * 60 * 1000,
    readTimeMinutes: 3,
    views: 15100,
    aiSummary: {
      keyPoints: [
        'CSIR-IICT Hyderabad engineers enzymatic biocatalyst that digests PET plastic in 48 hours.',
        'Yields pure reusable chemical monomers for closed-loop industrial recycling.',
        'Deployed in pilot bioreactors at municipal sorting facilities.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Science', 'Biotech', 'Environment', 'Plastic Recycling', 'Circular Economy'],
    location: 'Hyderabad'
  },
  {
    id: 'art-sci-himalayan-glacier-radar',
    title: 'ISRO-NASA NISAR Satellite Generates First 3D High-Resolution Ice Volume Maps of Himalayan Glaciers',
    slug: 'nisar-satellite-3d-himalayan-glacier-volume-maps',
    summary: 'Dual-frequency synthetic aperture radar delivers millimeter-precision deformation tracking, predicting glacial lake outburst floods (GLOF) weeks before breach risks.',
    content: [
      'The landmark joint Indo-US NISAR earth observation mission has transmitted its initial comprehensive radar dataset covering the Hindu Kush Himalayan glaciers.',
      'The L-band and S-band radar pulses penetrate snowpack to measure basal ice flow speeds and glacial lake water volumes with unprecedented precision.',
      'Disaster management authorities across Himalayan states have integrated the automated early-warning telemetry into disaster evacuation protocols.'
    ],
    category: 'Science',
    secondaryCategory: 'World',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'High-altitude satellite synthetic aperture radar observing mountain glacier topography.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Earth Observation Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Bengaluru / Pasadena',
    },
    publishedAt: '10h ago',
    publishedTimestamp: Date.now() - 600 * 60 * 1000,
    readTimeMinutes: 4,
    views: 19800,
    aiSummary: {
      keyPoints: [
        'NISAR satellite maps 3D ice volume and basal flow across Himalayan glaciers.',
        'Dual L-band and S-band radar detects millimeter glacial movements through cloud cover.',
        'Provides early warning alerts for glacial lake outburst flood hazards.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['Science', 'NISAR', 'ISRO', 'NASA', 'Glaciers', 'Climate'],
    location: 'Bengaluru'
  },

  // ==========================================
  // 10. SPORTS (10 Articles)
  // ==========================================
  {
    id: 'art-spo-cricket-wtc-final',
    title: 'Indian Cricket Team Commences Intensive High-Altitude Training Camp Ahead of World Test Championship',
    slug: 'indian-cricket-high-altitude-camp-wtc-preparations',
    summary: 'The national squad assembles in Dharamshala for specialized biometric condition and pace-handling sessions under new head coach strategies.',
    content: [
      'Focusing on peak physical endurance and seam bowling mastery, the Indian cricket team has initiated a rigorous 10-day training module in the Himalayan foothills.',
      'Sports science analysts are utilizing real-time AI kinematic tracking and micro-sensor telemetry in cricket balls to fine-tune wrist angles, release speeds, and bowling loads.',
      'Young domestic Ranji tournament pace prodigies have been drafted as net bowlers to simulate bouncy overseas conditions.'
    ],
    category: 'Sports',
    secondaryCategory: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Cricket stadium grounds framed by scenic mountain ranges during practice session.',
    author: {
      name: 'Vikram Rajput',
      role: 'Chief Sports Correspondent',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Sports Desk',
    },
    publishedAt: '35m ago',
    publishedTimestamp: Date.now() - 35 * 60 * 1000,
    readTimeMinutes: 3,
    isTrending: true,
    views: 28400,
    aiSummary: {
      keyPoints: [
        'Team India begins intensive conditioning camp in Dharamshala.',
        'High-tech AI kinematic tracking utilized for bowler biomechanics.',
        'Special emphasis on endurance and swing bowling adaptability.'
      ],
      credibilityScore: 97,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Sports', 'Cricket', 'Team India', 'WTC', 'Fitness'],
    location: 'Dharamshala'
  },
  {
    id: 'art-spo-badminton-all-england',
    title: 'Indian Shuttlers Secure Historic Gold & Silver Double at All England Badminton Championship',
    slug: 'indian-shuttlers-gold-silver-all-england-badminton',
    summary: 'Sensational displays of tactical net play, lightning drop shots, and marathon three-set stamina power Indian badminton stars to podium finishes in Birmingham.',
    content: [
      'Indian badminton reached a historic pinnacle today as national stars swept through the men’s singles and women’s doubles finals at the prestigious All England Open.',
      'Hyderabad’s Gopichand Badminton Academy protégés demonstrated razor-sharp smashes and defensive retrieving to overcome top-seeded Asian opponents.',
      'The National Sports Federation announced cash awards and expanded coaching grants for regional grassroots badminton academies.'
    ],
    category: 'Sports',
    secondaryCategory: 'Telangana',
    imageUrl: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Badminton racket and shuttlecock resting on indoor tournament court floor.',
    author: {
      name: 'Vikram Rajput',
      role: 'Senior Sports Correspondent',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Sports Bureau',
    },
    publishedAt: '1h ago',
    publishedTimestamp: Date.now() - 75 * 60 * 1000,
    readTimeMinutes: 3,
    views: 21900,
    aiSummary: {
      keyPoints: [
        'Indian shuttlers capture historic Gold and Silver at All England Championship.',
        'Hyderabad Gopichand Academy players showcase dominant net play and stamina.',
        'National federation announces major grassroots tournament incentives.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Sports', 'Badminton', 'All England', 'Hyderabad', 'Champions'],
    location: 'Birmingham / Hyderabad'
  },
  {
    id: 'art-spo-chess-olympiad-champions',
    title: 'India Wins Double Gold at FIDE Chess Olympiad with Clean Sweep in Open & Women’s Sections',
    slug: 'india-double-gold-fide-chess-olympiad',
    summary: 'Grandmasters Gukesh, Praggnanandhaa, Vaishali, and Divya Deshmukh dominate the world chess championship with undefeated individual board scores.',
    content: [
      'India’s golden generation of young chess prodigies has achieved absolute global supremacy, capturing both the Open and Women’s team gold medals at the FIDE Chess Olympiad.',
      'Playing with computer-like precision and relentless tactical dynamism, the Indian grandmasters defeated traditional powerhouse squads from the US, China, and Uzbekistan.',
      'FIDE officials lauded India’s revolutionary school chess curriculum that is nurturing hundreds of international masters.'
    ],
    category: 'Sports',
    secondaryCategory: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Wooden chess pieces arrayed in strategic position on championship chessboard.',
    author: {
      name: 'Vikram Rajput',
      role: 'Chess Correspondent',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Chennai Bureau',
    },
    publishedAt: '2h ago',
    publishedTimestamp: Date.now() - 135 * 60 * 1000,
    readTimeMinutes: 3,
    views: 24700,
    aiSummary: {
      keyPoints: [
        'India sweeps Open and Women’s team Gold medals at FIDE Chess Olympiad.',
        'Gukesh, Praggnanandhaa, Vaishali, and Divya Deshmukh remain undefeated.',
        'Heralded as the undisputed global powerhouse of modern chess.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Sports', 'Chess', 'FIDE', 'Olympiad', 'Champions', 'Grandmasters'],
    location: 'Budapest / Chennai'
  },
  {
    id: 'art-spo-olympics-javelin-neeraj',
    title: 'Neeraj Chopra Smashes 90m Benchmark with World-Leading 91.24m Throw in Diamond League Final',
    slug: 'neeraj-chopra-90m-throw-diamond-league-final',
    summary: 'Olympic champion produces an explosive second attempt in Zurich, entering the elite all-time 90-meter javelin club to claim the Diamond League championship trophy.',
    content: [
      'Neeraj Chopra has cemented his legend as one of track and field’s greatest javelin throwers, shattering the elusive 90-meter barrier with a stunning 91.24m effort.',
      'The stadium erupted as the spear soared under perfect wind conditions, securing victory ahead of top European competitors.',
      'Sports scientists attributed the record distance to refined runway cadence and enhanced rotational hip torque.'
    ],
    category: 'Sports',
    secondaryCategory: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Athletic track stadium with running lanes under bright stadium floodlights.',
    author: {
      name: 'Vikram Rajput',
      role: 'Athletics Correspondent',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Zurich / New Delhi',
    },
    publishedAt: '3h ago',
    publishedTimestamp: Date.now() - 195 * 60 * 1000,
    readTimeMinutes: 3,
    views: 31200,
    aiSummary: {
      keyPoints: [
        'Neeraj Chopra breaches elusive 90m mark with world-leading 91.24m throw.',
        'Wins Diamond League trophy in dominant athletic performance in Zurich.',
        'Solidifies status among the greatest track and field legends in history.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Sports', 'Athletics', 'Neeraj Chopra', 'Javelin', 'Diamond League'],
    location: 'Zurich'
  },
  {
    id: 'art-spo-ipl-auction-records',
    title: 'IPL Media & Player Ecosystem Reaches $15 Billion Valuation as Fast Bowling Prodigies Dominate Auctions',
    slug: 'ipl-valuation-player-auctions-fast-bowlers',
    summary: 'Franchises invest heavily in express pace bowlers capable of 150 km/h speeds and power-hitting all-rounders from domestic state T20 leagues.',
    content: [
      'The Indian Premier League player auctions witnessed intense bidding wars with franchises prioritizing specialized death-overs pacers and multi-skilled power-hitters.',
      'Emerging domestic talents from Andhra, Telangana, and Uttar Pradesh domestic circuits secured lucrative maiden IPL contracts.',
      'Broadcasters announced innovative 4K HDR interactive multicam viewing angles and multi-language AI commentary feeds for the upcoming season.'
    ],
    category: 'Sports',
    secondaryCategory: 'Business',
    imageUrl: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Cricket stadium illuminated by massive floodlights with packed spectator stands.',
    author: {
      name: 'Vikram Rajput',
      role: 'Chief Sports Correspondent',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Mumbai Sports Bureau',
    },
    publishedAt: '4h ago',
    publishedTimestamp: Date.now() - 255 * 60 * 1000,
    readTimeMinutes: 3,
    views: 26800,
    aiSummary: {
      keyPoints: [
        'IPL valuation crosses $15 Billion in international brand evaluations.',
        'High-velocity pacers and all-rounders command top auction prices.',
        'New interactive 4K broadcast features and multi-dialect feeds introduced.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Sports', 'IPL', 'Cricket', 'T20', 'Auction'],
    location: 'Mumbai'
  },
  {
    id: 'art-spo-hockey-pro-league',
    title: 'Indian Men’s Hockey Team Clinches FIH Pro League Title with Thrilling 4-3 Victory Over Australia',
    slug: 'indian-mens-hockey-fih-pro-league-title-victory',
    summary: 'Clinical penalty corner conversions, lightning counter-attacks, and stalwart goalkeeping in Antwerp propel the national hockey squad to the championship title.',
    content: [
      'The Indian men’s hockey team produced a masterclass in attacking hockey, overcoming world champions Australia in a high-octane 4-3 encounter.',
      'The squad scored three unanswered goals in the third quarter through pinpoint drag-flicks and swift circle penetrations.',
      'Hockey India announced special cash bonuses and dedicated sports science support ahead of the upcoming Olympic cycle.'
    ],
    category: 'Sports',
    secondaryCategory: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Field hockey stadium turf with match ball in play.',
    author: {
      name: 'Vikram Rajput',
      role: 'Hockey Correspondent',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Antwerp / New Delhi',
    },
    publishedAt: '5h ago',
    publishedTimestamp: Date.now() - 315 * 60 * 1000,
    readTimeMinutes: 3,
    views: 17400,
    aiSummary: {
      keyPoints: [
        'Team India wins FIH Pro League title defeating Australia 4-3 in Antwerp.',
        'Masterful penalty corner conversions and aggressive counter-attacks.',
        'Solidifies top world ranking ahead of international tournament cycle.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Sports', 'Hockey', 'FIH', 'Team India', 'Champions'],
    location: 'Antwerp'
  },
  {
    id: 'art-spo-wrestling-world-championship',
    title: 'Indian Wrestlers Bag 4 Medals at World Wrestling Championships with Dominant Ground Defense',
    slug: 'indian-wrestlers-world-championships-medals',
    summary: 'Aman Sehrawat and Antim Panghal showcase technical mastery, securing automatic Olympic quotas and podium spots in Zagreb.',
    content: [
      'India’s freestyle wrestling contingent delivered exceptional performances at the World Championships in Zagreb, bagging one Gold, two Silvers, and one Bronze.',
      'The grapplers demonstrated superior leg-defense stamina and explosive takedowns against seasoned continental champions.',
      'Sports authorities credited high-intensity biometric fitness camps and specialized sports nutrition modules for the podium finishes.'
    ],
    category: 'Sports',
    secondaryCategory: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Athletes wrestling on competition mat in tournament hall.',
    author: {
      name: 'Vikram Rajput',
      role: 'Wrestling Correspondent',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Zagreb Bureau',
    },
    publishedAt: '6h ago',
    publishedTimestamp: Date.now() - 375 * 60 * 1000,
    readTimeMinutes: 3,
    views: 14200,
    aiSummary: {
      keyPoints: [
        'Indian wrestlers secure 4 medals at World Wrestling Championships in Zagreb.',
        'Automatic Olympic quotas sealed in key freestyle weight divisions.',
        'High-intensity biometric training and ground defense key to podium success.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Sports', 'Wrestling', 'World Championships', 'Olympics', 'Combat Sports'],
    location: 'Zagreb'
  },
  {
    id: 'art-spo-archery-world-cup',
    title: 'Indian Compound Archers Sweep All 5 Gold Medals at World Cup Stage in Shanghai',
    slug: 'indian-compound-archers-sweep-gold-world-cup-shanghai',
    summary: 'Jyothi Surekha Vennam and teammates shoot perfect X-ring scores, establishing world records in individual and team compound archery events.',
    content: [
      'Indian archers displayed unmatched precision at the Archery World Cup in Shanghai, achieving a clean sweep of every gold medal on offer in the compound division.',
      'Vijayawada archery sensation Jyothi Surekha Vennam shot back-to-back perfect 150/150 scores in the individual elimination rounds.',
      'Archery federations announced plans to build an advanced computerized wind-tunnel shooting range in Amaravati.'
    ],
    category: 'Sports',
    secondaryCategory: 'Andhra Pradesh',
    imageUrl: 'https://images.unsplash.com/photo-1511886929837-354d827aae26?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Archery arrow striking exact center bullseye on competition target.',
    author: {
      name: 'Vikram Rajput',
      role: 'Archery Correspondent',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Vijayawada Bureau',
    },
    publishedAt: '7h ago',
    publishedTimestamp: Date.now() - 435 * 60 * 1000,
    readTimeMinutes: 3,
    views: 16100,
    aiSummary: {
      keyPoints: [
        'India wins all 5 Gold medals in compound archery at World Cup in Shanghai.',
        'Vijayawada archer Jyothi Surekha Vennam shoots perfect 150/150 world record.',
        'New high-tech wind tunnel archery training center planned in Amaravati.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Sports', 'Archery', 'World Cup', 'Andhra Pradesh', 'Vijayawada', 'Gold'],
    location: 'Shanghai / Vijayawada'
  },
  {
    id: 'art-spo-kabaddi-pro-league',
    title: 'Pro Kabaddi League Season 11 Sets Record Television & Streaming Viewership of 350 Million',
    slug: 'pro-kabaddi-league-record-viewership-350-million',
    summary: 'High-octane super raids, diving ankle holds, and nail-biting buzzer raids make kabaddi the second-most watched sporting league in India.',
    content: [
      'Pro Kabaddi League has crossed 350 million unique viewers this season, driven by thrilling multi-point raids and electrifying regional fan rivalries.',
      'Telugu Titans and Puneri Paltan matches recorded packed stadium attendances at Gachibowli Indoor Stadium in Hyderabad.',
      'Sports analysts highlighted how dynamic sports presentation, vernacular commentary, and player fitness analytics transformed the traditional indigenous sport.'
    ],
    category: 'Sports',
    secondaryCategory: 'Telangana',
    imageUrl: 'https://images.unsplash.com/photo-1517649763962-0c623266ddc0?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Indoor sports stadium with vibrant court markings and cheering crowds.',
    author: {
      name: 'Vikram Rajput',
      role: 'Indigenous Sports Correspondent',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '8h ago',
    publishedTimestamp: Date.now() - 495 * 60 * 1000,
    readTimeMinutes: 3,
    views: 18900,
    aiSummary: {
      keyPoints: [
        'Pro Kabaddi League captures 350 Million television and digital viewers.',
        'Massive stadium attendance at Gachibowli Hyderabad for Telugu Titans games.',
        'Indigenous sport continues meteoric commercial growth across India.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Sports', 'Kabaddi', 'PKL', 'Telugu Titans', 'Hyderabad'],
    location: 'Hyderabad'
  },
  {
    id: 'art-spo-football-isl-derby',
    title: 'Indian Super League Football Reaches Record 60,000 Attendance for Epic Kolkata Derby Clash',
    slug: 'isl-football-kolkata-derby-record-attendance',
    summary: 'Mohun Bagan and East Bengal play out a breathtaking 2-2 thriller at Salt Lake Stadium with stoppage-time bicycle kick equalizer.',
    content: [
      'The historic Kolkata football derby delivered another unforgettable chapter as 60,000 passionate supporters packed Salt Lake Stadium.',
      'The match witnessed relentless box-to-box intensity, stunning long-range volleys, and fingertip saves from national team goalkeepers.',
      'ISL officials noted the rising tactical quality and technical development across national football club academies.'
    ],
    category: 'Sports',
    secondaryCategory: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Packed football stadium under vibrant lights with supporters waving banners.',
    author: {
      name: 'Vikram Rajput',
      role: 'Football Correspondent',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Kolkata Bureau',
    },
    publishedAt: '9h ago',
    publishedTimestamp: Date.now() - 555 * 60 * 1000,
    readTimeMinutes: 3,
    views: 15300,
    aiSummary: {
      keyPoints: [
        '60,000 fans pack Salt Lake Stadium for electrifying 2-2 Kolkata football derby.',
        'Dramatic 94th-minute bicycle kick secures thrilling draw.',
        'Reflects surging popularity and grassroots technical quality in Indian football.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Sports', 'Football', 'ISL', 'Kolkata Derby', 'Indian Football'],
    location: 'Kolkata'
  }
];
