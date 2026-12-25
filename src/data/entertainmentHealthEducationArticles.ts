import { NewsArticle } from '../types/news';

export const ENTERTAINMENT_HEALTH_EDUCATION_ARTICLES: NewsArticle[] = [
  // ==========================================
  // 11. ENTERTAINMENT (10 Articles)
  // ==========================================
  {
    id: 'art-ent-tollywood-global-box-office',
    title: 'Tollywood Cinema Crosses ₹5,000 Crore Global Box Office Milestone Led by Pan-India Epics',
    slug: 'tollywood-telugu-cinema-global-box-office-5000-crore',
    summary: 'High-concept mythological blockbusters, visionary direction from Hyderabad studios, and cutting-edge visual effects dominate international theatrical markets in North America, Japan, and Europe.',
    content: [
      'Telugu cinema has established its position as the undisputed powerhouse of Indian commercial filmmaking with global box office gross collections crossing ₹5,000 crore.',
      'Studios at Annapurna Studios and Ramoji Film City in Hyderabad are pairing timeless Indian lore with Hollywood-standard Unreal Engine virtual volume production.',
      'International film festivals in Venice, Tokyo, and Toronto featured dedicated retrospectives celebrating contemporary Telugu directors.'
    ],
    category: 'Entertainment',
    secondaryCategory: 'Telangana',
    imageUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Film production camera set on a modern virtual production soundstage.',
    author: {
      name: 'Pooja Reddy',
      role: 'Entertainment & Culture Editor',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '40m ago',
    publishedTimestamp: Date.now() - 40 * 60 * 1000,
    readTimeMinutes: 4,
    isTrending: true,
    views: 31800,
    aiSummary: {
      keyPoints: [
        'Telugu cinema breaks records with ₹5,000 Crore in worldwide theatrical receipts.',
        'High international appeal across Japanese, North American, and European theaters.',
        'Hyderabad studios pioneer real-time virtual production and mythological world-building.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Entertainment', 'Tollywood', 'Telugu Cinema', 'Box Office', 'Hyderabad'],
    location: 'Hyderabad'
  },
  {
    id: 'art-ent-ott-regional-surge',
    title: 'Regional Language OTT Streaming Viewership Explodes 400% Across South Indian Tier-2/3 Cities',
    slug: 'regional-ott-streaming-viewership-surge-tier2-tier3',
    summary: 'Streaming platforms invest ₹2,500 crore in original Telugu, Tamil, and Malayalam web series, gripping crime thrillers, and indie investigative docuseries.',
    content: [
      'The expansion of high-speed broadband and 4K smart TVs across Tier-2 and Tier-3 cities has triggered a massive appetite for localized regional cinema.',
      'Leading digital streaming platforms reported that Telugu content alone accounted for 32% of total viewing hours in the past quarter.',
      'Showrunners emphasized the creative freedom to explore hyper-local folklore, authentic rural dialects, and complex social narratives.'
    ],
    category: 'Entertainment',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Smart TV screen displaying digital streaming media interface.',
    author: {
      name: 'Ananya Sen',
      role: 'Digital Media Fellow',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '1h ago',
    publishedTimestamp: Date.now() - 80 * 60 * 1000,
    readTimeMinutes: 3,
    views: 22400,
    aiSummary: {
      keyPoints: [
        'Regional OTT consumption climbs 400% across non-metro Indian cities.',
        'Telugu content captures 32% of all digital streaming hours nationwide.',
        'Surge in hyper-local crime thrillers, rural dramas, and investigative docuseries.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Entertainment', 'OTT', 'Streaming', 'Telugu', 'Cinema'],
    location: 'Hyderabad / Vijayawada'
  },
  {
    id: 'art-ent-indian-classical-carnatic',
    title: 'Madras & Hyderabad Music Seasons Blend Carnatic Classical Heritage with Global Symphony Orchestras',
    slug: 'carnatic-classical-music-season-symphony-collaboration',
    summary: 'Legendary veena, mridangam, and vocal masters collaborate with European philharmonic ensembles, creating soul-stirring raga-symphony fusions to standing ovations.',
    content: [
      'The winter classical music season witnessed spellbinding musical concerts bridging centuries-old Carnatic mathematical tala rhythms with rich Western classical harmonies.',
      'Concerts at Ravindra Bharathi in Hyderabad and the Music Academy in Chennai drew packed audiences of young classical enthusiasts and international musicologists.',
      'Digital streaming apps recorded millions of streams for live 24-bit lossless spatial audio broadcasts of the concerts.'
    ],
    category: 'Entertainment',
    secondaryCategory: 'Lifestyle',
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Classical acoustic musical instruments on stage under warm spotlights.',
    author: {
      name: 'Pooja Reddy',
      role: 'Culture Editor',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '2h ago',
    publishedTimestamp: Date.now() - 140 * 60 * 1000,
    readTimeMinutes: 3,
    views: 13900,
    aiSummary: {
      keyPoints: [
        'Carnatic classical masters collaborate with international symphony orchestras.',
        'Concerts in Hyderabad and Chennai draw packed youth audiences.',
        'Spatial audio live broadcasts achieve viral international streaming reach.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Entertainment', 'Music', 'Carnatic', 'Classical', 'Culture'],
    location: 'Hyderabad / Chennai'
  },
  {
    id: 'art-ent-gaming-esports-india',
    title: 'Indian Esports Championship Finale Fills 15,000-Seat Stadium as Mobile Gaming Prize Pools Touch ₹10 Crore',
    slug: 'indian-esports-championship-mobile-gaming-prize-pool',
    summary: 'Professional gaming squads from Hyderabad, Mumbai, and Bengaluru battle in battle-royale and tactical shooter finals streamed live to 25 million online fans.',
    content: [
      'Competitive esports in India has evolved into a mainstream spectator sport with professional franchised leagues and high-value brand endorsements.',
      'The grand finals at Gachibowli Stadium featured laser pyrotechnics, biometric heartbeat monitors on athletes, and commentary in six Indian languages.',
      'The Ministry of Youth Affairs reiterated plans to establish national esports training centers in Tier-1 cities.'
    ],
    category: 'Entertainment',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Esports arena with glowing neon stage and competitive gaming athletes.',
    author: {
      name: 'Ananya Sen',
      role: 'Gaming & Creator Analyst',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '3h ago',
    publishedTimestamp: Date.now() - 200 * 60 * 1000,
    readTimeMinutes: 3,
    views: 28900,
    aiSummary: {
      keyPoints: [
        'Esports championship grand finals fill 15,000-seat stadium in Hyderabad.',
        '₹10 Crore tournament prize pool sets new domestic gaming record.',
        'Live streaming broadcast in 6 regional languages reaches 25 million viewers.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Entertainment', 'Esports', 'Gaming', 'Tech', 'Youth'],
    location: 'Hyderabad'
  },
  {
    id: 'art-ent-cannes-indian-cinema-triumph',
    title: 'Indian Indie Cinema Sweeps Top Honors at Cannes Film Festival with Uncompromising Storytelling',
    slug: 'indian-indie-cinema-cannes-film-festival-triumph',
    summary: 'Raw, evocative narratives exploring female friendship, generational migration, and rural resilience win the Grand Prix and Jury Awards on the French Riviera.',
    content: [
      'Indian independent cinema received thunderous standing ovations at the Cannes Film Festival as two groundbreaking domestic feature films claimed top honors.',
      'Critics celebrated the poetic realism, naturalistic performances, and innovative sound design that captured the pulse of contemporary Indian society.',
      'The triumph is expected to open global art-house theatrical distribution pipelines across Europe and North America.'
    ],
    category: 'Entertainment',
    secondaryCategory: 'World',
    imageUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Cinema auditorium with red seats facing illuminated projection screen.',
    author: {
      name: 'Pooja Reddy',
      role: 'Cinema Critic',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Cannes / Mumbai',
    },
    publishedAt: '4h ago',
    publishedTimestamp: Date.now() - 260 * 60 * 1000,
    readTimeMinutes: 3,
    views: 17800,
    aiSummary: {
      keyPoints: [
        'Indian independent films win Grand Prix and Jury awards at Cannes Film Festival.',
        'Celebrated for poetic realism, authentic regional dialects, and bold social themes.',
        'Unlocks global international art-house theatrical distribution agreements.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Entertainment', 'Cannes', 'Cinema', 'Indie Film', 'Culture'],
    location: 'Cannes'
  },
  {
    id: 'art-ent-soundtracks-spatial-audio',
    title: 'Indian Film Composers Adopt Dolby Atmos & AI Multitrack Spatial Mixing for Cinema Soundtracks',
    slug: 'film-composers-spatial-audio-dolby-atmos-soundtracks',
    summary: 'Award-winning music directors in Chennai and Hyderabad combine traditional folk percussion with 3D immersive object-based spatial audio for theatrical soundscapes.',
    content: [
      'The acoustic standard of Indian film soundtracks is setting global benchmarks with the adoption of 128-channel spatial audio mixing consoles.',
      'Composers place individual instruments like the thavil, flute, and nadaswaram in 3D acoustic space, surrounding the listener in lifelike auditory environments.',
      'Cinemas across Telangana and Andhra Pradesh are upgrading auditorium speaker arrays to deliver true immersive spatial sound.'
    ],
    category: 'Entertainment',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Professional sound recording studio mixing console with faders and dials.',
    author: {
      name: 'Pooja Reddy',
      role: 'Music Editor',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Chennai / Hyderabad',
    },
    publishedAt: '5h ago',
    publishedTimestamp: Date.now() - 320 * 60 * 1000,
    readTimeMinutes: 3,
    views: 12400,
    aiSummary: {
      keyPoints: [
        'Music directors in Chennai & Hyderabad adopt 128-channel Dolby Atmos spatial mixing.',
        'Traditional regional percussion placed in immersive 3D acoustic space.',
        'Theaters across South India upgrade acoustic arrays for spatial audio playback.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Entertainment', 'Music', 'Spatial Audio', 'Tollywood', 'Sound Design'],
    location: 'Hyderabad'
  },
  {
    id: 'art-ent-animation-vfx-boom',
    title: 'Hyderabad Animation & VFX Hubs Power Hollywood & Indian Blockbuster Visual Effects',
    slug: 'hyderabad-animation-vfx-hub-powers-hollywood-blockbusters',
    summary: 'Studios in HITEC City and Jubilee Hills render CGI creature effects, photorealistic digital environments, and fluid dynamics for global superhero tentpoles.',
    content: [
      'Hyderabad has solidified its standing as one of the world’s foremost animation, visual effects, and gaming (AVGC) centers, employing over 35,000 digital artists.',
      'Local VFX studios were credited on recent Academy Award-nominated Hollywood productions and Indian magnum opuses.',
      'The Telangana government announced a ₹500 crore AVGC center of excellence to provide advanced motion-capture studios for student animators.'
    ],
    category: 'Entertainment',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    imageCaption: '3D digital animation character model rendered on high-performance visual workstation.',
    author: {
      name: 'Aditya S. Varma',
      role: 'AVGC Analyst',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '6h ago',
    publishedTimestamp: Date.now() - 380 * 60 * 1000,
    readTimeMinutes: 3,
    views: 15600,
    aiSummary: {
      keyPoints: [
        'Hyderabad AVGC hub employs 35,000 digital artists powering Hollywood visual effects.',
        'Specialized in CGI creature dynamics, digital doubles, and photorealistic environments.',
        'New ₹500 Crore AVGC Center of Excellence launched with optical motion-capture stages.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Entertainment', 'VFX', 'Animation', 'AVGC', 'Hyderabad', 'Cinema'],
    location: 'Hyderabad'
  },
  {
    id: 'art-ent-regional-comedy-clubs',
    title: 'Telugu & Regional Stand-Up Comedy Explodes Across Hyderabad & Vizag Clubs',
    slug: 'telugu-stand-up-comedy-clubs-boom-hyderabad-vizag',
    summary: 'Stand-up comics performing in colloquial Telugu and Deccani humor sell out multi-city tours, discussing IT work culture, parental expectations, and regional nuances.',
    content: [
      'A vibrant local stand-up comedy culture has taken root in Hyderabad and Visakhapatnam with dedicated comedy clubs operating every weekend.',
      'Comedians riffing on Telugu pop culture, matrimonial quirks, and engineering college life are racking up millions of views on digital video platforms.',
      'Club owners noted that live stand-up has become a staple weekend recreational activity for young working professionals.'
    ],
    category: 'Entertainment',
    secondaryCategory: 'Lifestyle',
    imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Spotlight on stage microphone in intimate comedy club venue.',
    author: {
      name: 'Ananya Sen',
      role: 'Creator Economy Lead',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '7h ago',
    publishedTimestamp: Date.now() - 440 * 60 * 1000,
    readTimeMinutes: 3,
    views: 18400,
    aiSummary: {
      keyPoints: [
        'Telugu stand-up comedy tours sell out auditoriums across Hyderabad and Vizag.',
        'Hyper-local humor on IT life, regional dialects, and family dynamics goes viral.',
        'Provides thriving monetization and creator career paths for young comics.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Entertainment', 'Comedy', 'StandUp', 'Telugu', 'Hyderabad', 'Culture'],
    location: 'Hyderabad / Vizag'
  },
  {
    id: 'art-ent-theatre-renaissance-surabhi',
    title: 'Surabhi Theatre Troupe Revitalizes 135-Year-Old Telugu Stage Magic with Modern LED Projection Mapping',
    slug: 'surabhi-theatre-telugu-stage-magic-led-projection-mapping',
    summary: 'The historic family theatre collective combines age-old live stage illusions and celestial aerial stunts with high-definition digital projections for packed family audiences.',
    content: [
      'The world-renowned Surabhi dramatic theatre company, which has preserved Telugu stagecraft across five generations, is mesmerizing modern audiences with hybrid physical-digital plays.',
      'Classic mythological epics like Maya Bazaar feature live trick scenes, flying chariots, and luminous digital waterfall backdrops.',
      'Cultural preservation trusts have digitized the troupe’s historical scripts and audio recordings for academic preservation.'
    ],
    category: 'Entertainment',
    secondaryCategory: 'Telangana',
    imageUrl: 'https://images.unsplash.com/photo-1469488865564-c2de10f69f96?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Theatrical stage illuminated with dramatic stage lighting and costumes.',
    author: {
      name: 'Pooja Reddy',
      role: 'Culture Editor',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '8h ago',
    publishedTimestamp: Date.now() - 500 * 60 * 1000,
    readTimeMinutes: 3,
    views: 11200,
    aiSummary: {
      keyPoints: [
        'Surabhi Theatre integrates modern LED projection mapping with classic stagecraft.',
        'Breathtaking live stage illusions and aerial stunts draw massive family audiences.',
        '135-year Telugu dramatic legacy digitized for national cultural archives.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Entertainment', 'Theatre', 'Surabhi', 'Telugu Culture', 'Hyderabad'],
    location: 'Hyderabad'
  },
  {
    id: 'art-ent-documentaries-conservation',
    title: 'Indian Wildlife Documentaries Win International Green Oscars for Conservation Storytelling',
    slug: 'indian-wildlife-documentaries-win-green-oscars',
    summary: 'Filmmakers using 8K ultra-telephoto cameras and acoustic bio-microphones capture rare elephant migration corridors and Western Ghats biodiversity.',
    content: [
      'Indian nature documentary filmmakers have been awarded top honors at the Wildscreen Festival for compelling conservation narratives.',
      'The documentaries explore indigenous tribal trackers coexisting with tigers and solitary hornbill nesting trees in undisturbed rainforests.',
      'Global educational television networks have acquired international broadcast rights to showcase India’s wildlife success stories.'
    ],
    category: 'Entertainment',
    secondaryCategory: 'Science',
    imageUrl: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Wildlife camera crew filming nature documentary in natural forest reserve.',
    author: {
      name: 'Pooja Reddy',
      role: 'Environment & Media Editor',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Bengaluru / New Delhi',
    },
    publishedAt: '9h ago',
    publishedTimestamp: Date.now() - 560 * 60 * 1000,
    readTimeMinutes: 3,
    views: 14700,
    aiSummary: {
      keyPoints: [
        'Indian wildlife documentaries win prestigious international Green Oscar awards.',
        'Shot in 8K ultra-telephoto capturing rare Western Ghats fauna and flora.',
        'Highlights community-led coexistence models between humans and wild elephants.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Entertainment', 'Documentary', 'Wildlife', 'Conservation', 'Cinema'],
    location: 'Bengaluru'
  },

  // ==========================================
  // 12. HEALTH & WELLNESS (10 Articles)
  // ==========================================
  {
    id: 'art-hea-precision-ayurveda-genomics',
    title: 'Ayurveda Meets Precision Medicine: Indian Genomic Database Maps Herb Efficacy for Lifestyle Diseases',
    slug: 'precision-genomics-ayurveda-clinical-trials-india',
    summary: 'A multi-institutional clinical trial spearheaded by AIIMS and CSIR reveals the molecular pathway through which traditional botanical compounds regulate metabolic disorders and diabetes biomarkers.',
    content: [
      'In a landmark fusion of ancient medicinal botany and 21st-century bioinformatics, Indian scientists have mapped over 200 standardized herbal formulations against single-cell RNA sequencing models.',
      'The peer-reviewed findings, published in leading medical journals, demonstrate how specific bioactive flavonoids enhance insulin sensitivity without gastrointestinal side effects.',
      'The Indian Council of Medical Research (ICMR) is now preparing guidelines for integrative therapy protocols across premier tertiary hospitals.'
    ],
    category: 'Health',
    secondaryCategory: 'Science',
    imageUrl: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Modern laboratory research combining botanical extracts and molecular biology testing.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Health & Science Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Health Bureau',
    },
    publishedAt: '45m ago',
    publishedTimestamp: Date.now() - 45 * 60 * 1000,
    readTimeMinutes: 4,
    views: 16950,
    aiSummary: {
      keyPoints: [
        'CSIR & AIIMS map botanical molecular compounds using genomic sequencing.',
        'Clinically validated mechanisms for managing type-2 diabetes and metabolic inflammation.',
        'Paves way for standardized, export-grade evidence-based integrative pharmaceuticals.'
      ],
      credibilityScore: 99,
      sentiment: 'Analytical',
      factChecked: true,
      readingDifficulty: 'Deep Dive'
    },
    tags: ['Health', 'Precision Medicine', 'Genomics', 'Ayurveda', 'Medical Science'],
    location: 'New Delhi'
  },
  {
    id: 'art-hea-ayushman-bharat-expansion',
    title: 'Ayushman Bharat Digital Health Mission Crosses 600 Million Linked Electronic Health Records (ABHA)',
    slug: 'ayushman-bharat-abha-health-records-expansion',
    summary: 'Universal digital health accounts allow citizens to share prescriptions, diagnostic lab reports, and radiological scans securely across public and private hospitals nationwide.',
    content: [
      'India’s unified digital healthcare grid has reached unprecedented scale with over 600 million citizens issued unique ABHA health identification numbers.',
      'Patients visiting hospitals in Hyderabad or Visakhapatnam can instantly grant time-bound consent to doctors to view past medical history on tablets.',
      'Health economists noted that digitizing health histories eliminates redundant lab testing and prevents adverse pharmaceutical drug interactions.'
    ],
    category: 'Health',
    secondaryCategory: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Physician using digital tablet interface in modern hospital ward.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Public Health Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Bureau',
    },
    publishedAt: '1h ago',
    publishedTimestamp: Date.now() - 85 * 60 * 1000,
    readTimeMinutes: 3,
    views: 14800,
    aiSummary: {
      keyPoints: [
        '600 Million digital ABHA health IDs generated across India.',
        'Seamless consent-based sharing of prescriptions and diagnostic reports.',
        'Reduces diagnostic wait times and prevents adverse medication conflicts.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Health', 'Ayushman Bharat', 'Digital Health', 'ABHA', 'Healthcare'],
    location: 'New Delhi'
  },
  {
    id: 'art-hea-car-t-cell-cancer-therapy',
    title: 'Indigenous NexCAR19 CAR-T Cell Cancer Therapy Achieves 82% Remission in Clinical Trial Patients',
    slug: 'indigenous-nexcar19-cart-cancer-therapy-success',
    summary: 'Priced at one-tenth of international costs, India’s sovereign gene-therapy treatment for refractory leukemia and lymphoma cures patients across premier cancer centers.',
    content: [
      'In a breakthrough for accessible oncology, clinical trials of India’s indigenously developed CAR-T cell therapy NexCAR19 have yielded remarkable 82% complete remission rates.',
      'The therapy modifies the patient’s own T-cells using precision genetic engineering to target CD19 cancer proteins.',
      'Oncologists in Hyderabad, Mumbai, and Chennai noted that making cutting-edge gene therapy affordable saves thousands of lives previously deemed incurable.'
    ],
    category: 'Health',
    secondaryCategory: 'Science',
    imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Biomedical laboratory cryogenic storage for cellular immunotherapies.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Oncology Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Mumbai / Hyderabad',
    },
    publishedAt: '2h ago',
    publishedTimestamp: Date.now() - 145 * 60 * 1000,
    readTimeMinutes: 4,
    views: 21900,
    aiSummary: {
      keyPoints: [
        'NexCAR19 CAR-T cell therapy achieves 82% clinical cancer remission.',
        'Engineered domestically at 90% lower cost than Western gene treatments.',
        'Administered successfully across premier oncology research hospitals.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['Health', 'Cancer', 'CAR-T', 'Gene Therapy', 'Oncology', 'Biotech'],
    location: 'Hyderabad / Mumbai'
  },
  {
    id: 'art-hea-robotic-cardiac-surgery',
    title: 'Surgeons in Hyderabad Execute First Tele-Robotic Pediatric Heart Surgery Across 400 km Distance',
    slug: 'hyderabad-telerobotic-pediatric-heart-surgery-success',
    summary: 'Utilizing ultra-low-latency 5G medical networks, senior cardiac surgeons in Hyderabad operate micro-robotic arms to repair congenital heart defect in rural district hospital.',
    content: [
      'A medical team at Apollo Hospitals Hyderabad has successfully completed India’s first long-distance tele-robotic cardiac surgery on a seven-year-old child.',
      'The surgeon manipulated 3D robotic consoles in Hyderabad while robotic micro-instruments performed delicate septal defect repair in a specialized operation theatre in Nizamabad.',
      'The patient made a complete recovery with zero postoperative complications.'
    ],
    category: 'Health',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Surgical robotic console in high-tech sterile hospital operating theatre.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Surgery Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Health Bureau',
    },
    publishedAt: '3h ago',
    publishedTimestamp: Date.now() - 205 * 60 * 1000,
    readTimeMinutes: 4,
    views: 18400,
    aiSummary: {
      keyPoints: [
        'First tele-robotic pediatric heart surgery performed across 400 km via 5G network.',
        'Zero-latency robotic micro-instruments repair congenital defect successfully.',
        'Paves path for world-class surgical expertise in remote district hospitals.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Intermediate'
    },
    tags: ['Health', 'Robotic Surgery', 'Cardiology', 'Telemedicine', 'Hyderabad'],
    location: 'Hyderabad / Nizamabad'
  },
  {
    id: 'art-hea-millet-nutrition-revolution',
    title: 'Millets Superfood Revolution: Daily Inclusion Cuts Fasting Blood Sugar by 24% in Multi-State Study',
    slug: 'millets-superfood-cuts-blood-sugar-study',
    summary: 'The National Institute of Nutrition in Hyderabad reports significant improvements in glycemic index, gut microbiome diversity, and cholesterol markers with ragi, jowar, and bajra.',
    content: [
      'Clinical nutrition research conducted by the National Institute of Nutrition (NIN) has provided robust scientific evidence supporting the health benefits of ancient millets (Shree Anna).',
      'The dietary intervention study observed 5,000 pre-diabetic individuals who substituted polished white rice with foxtail and barnyard millets for six months.',
      'Participants recorded a 24% reduction in fasting blood glucose and significant drops in visceral adipose fat.'
    ],
    category: 'Health',
    secondaryCategory: 'Lifestyle',
    imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Assortment of wholesome organic grains and millets in ceramic bowls.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Nutrition Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad NIN Bureau',
    },
    publishedAt: '4h ago',
    publishedTimestamp: Date.now() - 265 * 60 * 1000,
    readTimeMinutes: 3,
    views: 16200,
    aiSummary: {
      keyPoints: [
        'NIN Hyderabad study confirms millets reduce fasting blood sugar by 24%.',
        'Improves gut microbiome diversity and reduces systemic inflammation.',
        'Recommended as national dietary intervention against lifestyle diabetes.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Health', 'Millets', 'Nutrition', 'Diabetes', 'Wellness', 'Hyderabad'],
    location: 'Hyderabad'
  },
  {
    id: 'art-hea-malaria-dengue-elimination',
    title: 'Wolbachia Mosquito Bio-Control Eliminates Dengue & Malaria Transmission in Pilot Coastal Districts',
    slug: 'wolbachia-mosquito-bio-control-dengue-malaria',
    summary: 'The Indian Council of Medical Research releases Wolbachia-carrying mosquitoes, achieving a 91% reduction in dengue cases across Visakhapatnam and Kakinada.',
    content: [
      'Public health entomologists have achieved a major vector-borne disease breakthrough using harmless, naturally occurring Wolbachia bacteria.',
      'The bacteria prevent dengue, chikungunya, and zika viruses from replicating inside the Aedes aegypti mosquito gut, breaking the human transmission chain.',
      'Municipal vector control authorities celebrated the chemical-free, environmentally safe eradication method.'
    ],
    category: 'Health',
    secondaryCategory: 'Andhra Pradesh',
    imageUrl: 'https://images.unsplash.com/photo-1584483766114-2cea6facdf57?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Entomologist inspecting mosquito culture specimen in sealed bio-containment lab.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Epidemiology Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Visakhapatnam Bureau',
    },
    publishedAt: '5h ago',
    publishedTimestamp: Date.now() - 325 * 60 * 1000,
    readTimeMinutes: 3,
    views: 13500,
    aiSummary: {
      keyPoints: [
        'Wolbachia mosquito biological control slashes dengue cases by 91% in pilot districts.',
        'Blocks viral pathogen replication inside mosquito vectors without chemicals.',
        'Expansion planned to 30 flood-prone coastal urban zones.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Health', 'Dengue', 'Malaria', 'Biotech', 'Public Health'],
    location: 'Visakhapatnam'
  },
  {
    id: 'art-hea-mental-health-tele-manas',
    title: 'National Tele-MANAS Mental Health Helpline Handles 1.5 Million Free Confidential Counseling Calls',
    slug: 'tele-manas-mental-health-helpline-1-point-5-million-calls',
    summary: '24x7 toll-free helpline provides immediate crisis de-escalation, stress management, and psychiatric referrals in 20 Indian languages for students and youth.',
    content: [
      'The National Tele-Mental Health Programme (Tele-MANAS) has emerged as a vital psychological lifeline across India.',
      'Staffed by certified clinical psychologists and psychiatrists, the service connects callers to local district mental health units for continuous follow-up care.',
      'Counselors noted a positive cultural shift with more young people openly seeking professional counseling for academic and career anxieties.'
    ],
    category: 'Health',
    secondaryCategory: 'Lifestyle',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Psychological counselor listening empathetically during supportive counseling session.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Mental Health Lead',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'NIMHANS Bengaluru Bureau',
    },
    publishedAt: '6h ago',
    publishedTimestamp: Date.now() - 385 * 60 * 1000,
    readTimeMinutes: 3,
    views: 11900,
    aiSummary: {
      keyPoints: [
        'Tele-MANAS handles 1.5 Million free confidential mental health consultations.',
        'Available 24x7 in 20 languages with zero stigma or judgment.',
        'Direct referrals established to district hospital psychiatry wings.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Health', 'Mental Health', 'Tele-MANAS', 'Youth', 'Wellness'],
    location: 'Bengaluru / New Delhi'
  },
  {
    id: 'art-hea-jan-aushadhi-stores',
    title: 'Pradhan Mantri Jan Aushadhi Stores Cross 12,000 Outlets, Saving Citizens ₹28,000 Crore on Medicines',
    slug: 'jan-aushadhi-generic-medicines-savings-record',
    summary: 'Generic drug dispensaries sell 2,000 high-quality medicines and 300 surgical devices at 50% to 90% discounts compared to branded formulations.',
    content: [
      'The Jan Aushadhi generic pharmacy initiative has dramatically reduced out-of-pocket healthcare expenses for millions of middle-class and rural families.',
      'All batches undergo mandatory testing at NABL-accredited laboratories to guarantee strict bioequivalence with expensive branded medicines.',
      'Women’s health products, including ₹1 biodegradable sanitary pads, have recorded massive rural adoption.'
    ],
    category: 'Health',
    secondaryCategory: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Pharmacist dispensing medicines in modern organized pharmacy dispensary.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Public Health Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Bureau',
    },
    publishedAt: '7h ago',
    publishedTimestamp: Date.now() - 445 * 60 * 1000,
    readTimeMinutes: 3,
    views: 14600,
    aiSummary: {
      keyPoints: [
        '12,000 Jan Aushadhi generic dispensaries operating nationwide.',
        'Saves citizens ₹28,000 Crore on essential prescription medications.',
        'Medicines certified at NABL laboratories for bio-equivalence purity.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Health', 'Jan Aushadhi', 'Generic Drugs', 'Healthcare', 'Affordability'],
    location: 'New Delhi'
  },
  {
    id: 'art-hea-sleep-circadian-rhythm',
    title: 'Chronobiology Research: Aligning Meal Times with Circadian Rhythms Reverses Metabolic Syndrome',
    slug: 'chronobiology-meal-times-circadian-metabolic-syndrome',
    summary: 'Clinical studies at Hyderabad medical institutes demonstrate that eating within a consistent 10-hour daytime window improves insulin sensitivity and sleep architecture.',
    content: [
      'Chronobiology researchers have published findings showing that the timing of calorie intake is just as critical as calorie content for metabolic health.',
      'Participants who stopped eating after 7 PM showed higher deep restorative slow-wave sleep and lower morning cortisol levels.',
      'Physicians recommend time-restricted eating as a simple, free, and sustainable lifestyle intervention against hypertension.'
    ],
    category: 'Health',
    secondaryCategory: 'Lifestyle',
    imageUrl: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Healthy fresh organic fruit, nuts, and herbal tea laid out for nutritious breakfast.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Health Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '8h ago',
    publishedTimestamp: Date.now() - 505 * 60 * 1000,
    readTimeMinutes: 3,
    views: 17200,
    aiSummary: {
      keyPoints: [
        '10-hour daytime feeding window enhances deep restorative sleep and insulin function.',
        'Eating late at night disrupts liver clock genes and increases morning insulin resistance.',
        'Simple time-restricted eating intervention effective for managing blood pressure.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Health', 'Sleep', 'Circadian Rhythm', 'Wellness', 'Lifestyle'],
    location: 'Hyderabad'
  },
  {
    id: 'art-hea-dialysis-network-tier2',
    title: 'Free Peritoneal & Hemodialysis Units Operationalized in 750 District Hospitals Across India',
    slug: 'free-dialysis-units-750-district-hospitals-india',
    summary: 'Under the National Dialysis Programme, chronic kidney disease patients in rural mandals access life-saving dialysis procedures without traveling to distant state capitals.',
    content: [
      'The Ministry of Health has achieved 100% district coverage under the Pradhan Mantri National Dialysis Programme.',
      'Over 2.5 million free dialysis sessions were administered this year, supported by single-use dialyzers and automated bicarbonate purification systems.',
      'Patients reported saving thousands of rupees in monthly travel and hospital stay expenses.'
    ],
    category: 'Health',
    secondaryCategory: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Medical dialysis station in clean hospital nephrology ward.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Public Health Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Bureau',
    },
    publishedAt: '9h ago',
    publishedTimestamp: Date.now() - 565 * 60 * 1000,
    readTimeMinutes: 3,
    views: 12800,
    aiSummary: {
      keyPoints: [
        '750 District hospitals operationalized with free hemodialysis units.',
        'Over 2.5 Million free dialysis sessions administered annually.',
        'Eliminates arduous travel for chronic kidney disease patients in rural areas.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Health', 'Dialysis', 'Public Health', 'Hospitals', 'Healthcare'],
    location: 'New Delhi / Warangal'
  },

  // ==========================================
  // 13. EDUCATION & SKILLS (10 Articles)
  // ==========================================
  {
    id: 'art-edu-adaptive-tutors-rural',
    title: 'Digital Classrooms: 15,000 Government Schools in Andhra & Telangana Adopt AI Adaptive Tutors',
    slug: 'ai-adaptive-tutors-government-schools-ap-telangana',
    summary: 'Pilot programs in rural districts demonstrate a 34% jump in STEM comprehension as personalized AI learning companions assist teachers in mother-tongue Telugu and English instruction.',
    content: [
      'A pioneering public-private education initiative is equipping rural high schools across Telangana and Andhra Pradesh with interactive tablet labs running offline-capable AI tutors.',
      'The software adapts to each student’s individual learning speed, diagnosing foundational gaps in mathematics and science before serving interactive visual puzzles in colloquial Telugu.',
      'Teachers reported that the automated grading and diagnostic dashboard gives them actionable insights to help struggling students without increasing administrative workload.'
    ],
    category: 'Education',
    secondaryCategory: 'Andhra Pradesh',
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Students collaborating on interactive digital learning tablets in modern classroom.',
    author: {
      name: 'N. Chandrasekhar Rao',
      role: 'Education Desk',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Vijayawada Desk',
    },
    publishedAt: '45m ago',
    publishedTimestamp: Date.now() - 45 * 60 * 1000,
    readTimeMinutes: 4,
    isEditorsPick: true,
    views: 18200,
    aiSummary: {
      keyPoints: [
        '15,000 rural government schools deployed with adaptive AI learning systems.',
        'Bilingual Telugu-English interface improves science & math retention by 34%.',
        'Empowers educators with real-time student performance analytics.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Education', 'AI in Schools', 'Telangana', 'Andhra Pradesh', 'STEM'],
    location: 'Warangal / Guntur'
  },
  {
    id: 'art-edu-iit-iisc-global-campuses',
    title: 'IIT Madras & IISc Open International Campuses in Dubai & London Offering Dual Degrees',
    slug: 'iit-iisc-international-campuses-dubai-london',
    summary: 'Indian premier institutes expand global footprints, offering specialized masters degrees in Artificial Intelligence, Cyber-Physical Systems, and Quantum Computing to international cohorts.',
    content: [
      'India’s flagship technological universities have inaugurated state-of-the-art offshore research campuses in the UAE and the United Kingdom.',
      'The international branches maintain identical faculty standards and rigorous entrance criteria while fostering global research collaborations.',
      'Education diplomats hailed the expansion as a key milestone in projecting India’s academic and engineering prowess internationally.'
    ],
    category: 'Education',
    secondaryCategory: 'World',
    imageUrl: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Historic university campus courtyard with students walking between lecture halls.',
    author: {
      name: 'Aditya S. Varma',
      role: 'Higher Education Editor',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Chennai / Dubai',
    },
    publishedAt: '1h ago',
    publishedTimestamp: Date.now() - 80 * 60 * 1000,
    readTimeMinutes: 3,
    views: 16400,
    aiSummary: {
      keyPoints: [
        'IIT Madras and IISc inaugurate international campuses in Dubai and London.',
        'Offering dual masters degrees in AI, robotics, and quantum engineering.',
        'Showcases global academic standing of premier Indian technological institutions.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Education', 'IIT', 'Higher Education', 'Global', 'Engineering'],
    location: 'Dubai'
  },
  {
    id: 'art-edu-vocational-skills-semiconductors',
    title: 'National Skill Development Corporation Trains 200,000 Youth in Semiconductor Fab Cleanroom Operations',
    slug: 'nsdc-semiconductor-cleanroom-vocational-training',
    summary: 'Polytechnics in Hyderabad, Dholera, and Bengaluru set up micro-electronics training cleanrooms, preparing technicians for high-paying fab assembly jobs.',
    content: [
      'To support India’s expanding chip manufacturing ecosystem, the Ministry of Skill Development has certified 200,000 technicians in cleanroom protocol and vacuum robotics.',
      'The 6-month hands-on curriculum was designed in consultation with international semiconductor foundry engineers.',
      'Over 85% of graduates received immediate placement offers at domestic OSAT and packaging facilities.'
    ],
    category: 'Education',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Cleanroom laboratory technician operating high-precision microfabrication equipment.',
    author: {
      name: 'Sravan Kumar Varma',
      role: 'Semiconductor Analyst',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '2h ago',
    publishedTimestamp: Date.now() - 140 * 60 * 1000,
    readTimeMinutes: 3,
    views: 13900,
    aiSummary: {
      keyPoints: [
        '200,000 vocational students trained in semiconductor cleanroom operations.',
        'Direct placement pipelines established with upcoming domestic chip fabs.',
        'Curriculum co-designed with global semiconductor foundry leaders.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Education', 'Semiconductors', 'Skills', 'Vocational', 'Jobs'],
    location: 'Hyderabad'
  },
  {
    id: 'art-edu-cbse-multilingual-curriculum',
    title: 'CBSE Implements Mother-Tongue Medium Instruction in 22 Regional Languages from Primary Grades',
    slug: 'cbse-mother-tongue-medium-22-languages',
    summary: 'Under the National Education Policy, schools roll out NCERT textbooks published in Telugu, Tamil, Marathi, and Bengali, improving early childhood cognitive development.',
    content: [
      'The Central Board of Secondary Education has formally permitted schools to impart primary education in all 22 scheduled Indian languages.',
      'Digital audiobooks and augmented reality flashcards in regional languages were released to make foundational phonics engaging for young learners.',
      'Pedagogical experts emphasized that learning in mother tongue during early years accelerates long-term linguistic and mathematical mastery.'
    ],
    category: 'Education',
    secondaryCategory: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Elementary school students reading colorful textbooks in bright library room.',
    author: {
      name: 'N. Chandrasekhar Rao',
      role: 'Education Desk',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Bureau',
    },
    publishedAt: '3h ago',
    publishedTimestamp: Date.now() - 200 * 60 * 1000,
    readTimeMinutes: 3,
    views: 15700,
    aiSummary: {
      keyPoints: [
        'CBSE rolls out primary medium of instruction in 22 official regional languages.',
        'NCERT textbooks published with digital regional audio companions.',
        'Mother-tongue instruction proven to accelerate foundational cognitive literacy.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Education', 'CBSE', 'NEP', 'Languages', 'Schools'],
    location: 'New Delhi'
  },
  {
    id: 'art-edu-astronomy-tinkering-labs',
    title: 'Atal Tinkering Labs Equip 10,000 Schools with Telescopes & CubeSat Design Kits',
    slug: 'atal-tinkering-labs-astronomy-cubesat-kits',
    summary: 'High school students across rural districts assemble functional amateur radio CubeSats and observe planetary moons, igniting scientific curiosity.',
    content: [
      'NITI Aayog’s flagship Atal Innovation Mission has expanded space science modules to 10,000 Atal Tinkering Labs (ATLs) across India.',
      'Students build miniature sensors to record atmospheric pressure and cosmic ray bursts during high-altitude balloon launches.',
      'ISRO scientists conduct interactive monthly live AMA sessions guiding student satellite design projects.'
    ],
    category: 'Education',
    secondaryCategory: 'Science',
    imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Students assembling electronic circuit modules and robotic sensors in modern science lab.',
    author: {
      name: 'Dr. Meera Swaminathan',
      role: 'Science Education Fellow',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Bureau',
    },
    publishedAt: '4h ago',
    publishedTimestamp: Date.now() - 260 * 60 * 1000,
    readTimeMinutes: 3,
    views: 14200,
    aiSummary: {
      keyPoints: [
        '10,000 Atal Tinkering Labs deployed with astronomy and CubeSat engineering kits.',
        'Students launch micro-sensor payloads on high-altitude scientific balloons.',
        'Direct mentoring sessions conducted by senior ISRO space scientists.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Education', 'Atal Innovation', 'STEM', 'Space', 'Schools'],
    location: 'New Delhi'
  },
  {
    id: 'art-edu-swayam-online-degrees',
    title: 'SWAYAM Plus National MOOC Portal Crosses 40 Million Enrolled Students in Job-Ready Tech Certifications',
    slug: 'swayam-plus-mooc-portal-40-million-students',
    summary: 'Free online university courses designed by IIT professors offer college credit transfers and direct internship interviews with leading IT firms.',
    content: [
      'The Ministry of Education’s SWAYAM portal has democratized access to premier university education across India.',
      'Students from non-metro colleges in Karimnagar, Guntur, and Tirupati complete advanced machine learning and cloud architecture certifications for free.',
      'Top technology enterprises recognize SWAYAM credits as equivalent to university on-campus courses during hiring drives.'
    ],
    category: 'Education',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Student studying online course material on laptop with focused expression.',
    author: {
      name: 'Aditya S. Varma',
      role: 'EdTech Analyst',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Bureau',
    },
    publishedAt: '5h ago',
    publishedTimestamp: Date.now() - 320 * 60 * 1000,
    readTimeMinutes: 3,
    views: 17100,
    aiSummary: {
      keyPoints: [
        '40 Million students enrolled on SWAYAM Plus free online university platform.',
        'College credit transfer system allows students to integrate IIT courses into degrees.',
        'Direct corporate internship recruitment pipelines established for graduates.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Education', 'SWAYAM', 'EdTech', 'Higher Education', 'Online Learning'],
    location: 'New Delhi'
  },
  {
    id: 'art-edu-girl-child-stem-scholarships',
    title: 'KGBV & Pragati Schemes Propel Female Enrollment in Engineering & Sciences to Record 44% in India',
    slug: 'female-stem-enrollment-record-44-percent-india',
    summary: 'Targeted residential STEM academies, coding bootcamps, and full tuition waivers empower thousands of first-generation girls from rural backgrounds.',
    content: [
      'India has achieved one of the highest proportions of female STEM graduates globally, with women comprising 44% of total engineering and science enrollment.',
      'Specialized residential Kasturba Gandhi Balika Vidyalayas (KGBVs) in Telangana and Andhra Pradesh provide intensive coaching for JEE and NEET examinations.',
      'Graduates entering tech and aerospace companies cited early lab access and female mentor networks as instrumental to their career success.'
    ],
    category: 'Education',
    secondaryCategory: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Young female engineering students collaborating in university robotics laboratory.',
    author: {
      name: 'Pooja Reddy',
      role: 'Senior Bureau Chief',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Hyderabad Bureau',
    },
    publishedAt: '6h ago',
    publishedTimestamp: Date.now() - 380 * 60 * 1000,
    readTimeMinutes: 3,
    views: 18900,
    aiSummary: {
      keyPoints: [
        'India’s female STEM enrollment touches record 44%, among the highest in the world.',
        'Pragati and KGBV scholarship programs eliminate financial hurdles for rural girls.',
        'High placement rates recorded in semiconductor, aerospace, and software firms.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Education', 'Women in STEM', 'Scholarships', 'Engineering', 'India'],
    location: 'Hyderabad'
  },
  {
    id: 'art-edu-sports-university-infrastructure',
    title: 'National Sports University Inaugurates High-Performance Sports Science Biomechanics Labs',
    slug: 'national-sports-university-biomechanics-labs',
    summary: 'Olympic coaches utilize high-speed 1,000 fps motion capture and force-plate analysis to train grassroots athletes in track and field, archery, and weightlifting.',
    content: [
      'The National Sports University has operationalized cutting-edge sports biomechanics and exercise physiology laboratories.',
      'The center assesses young athletes from rural sporting academies, analyzing muscle activation patterns to optimize technique and prevent tendon injuries.',
      'The sports ministry announced full athletic scholarships for 500 elite prospective Olympians.'
    ],
    category: 'Education',
    secondaryCategory: 'Sports',
    imageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Athletic sports physiology laboratory with biometric monitoring sensors.',
    author: {
      name: 'Vikram Rajput',
      role: 'Sports Science Analyst',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Imphal / New Delhi',
    },
    publishedAt: '7h ago',
    publishedTimestamp: Date.now() - 440 * 60 * 1000,
    readTimeMinutes: 3,
    views: 11400,
    aiSummary: {
      keyPoints: [
        'National Sports University deploys 1,000 fps motion capture biomechanics labs.',
        'Analyzes junior athlete kinetic chains to maximize power output and prevent injuries.',
        'Full residential Olympic scholarships awarded to 500 junior medal prospects.'
      ],
      credibilityScore: 98,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Education', 'Sports Science', 'Athletics', 'Biomechanics', 'Olympics'],
    location: 'Imphal'
  },
  {
    id: 'art-edu-inclusive-braille-ai',
    title: 'AI-Powered Tactile Braille Tablets & Audio E-Books Distributed to 50,000 Visually Impaired Students',
    slug: 'ai-tactile-braille-tablets-visually-impaired-students',
    summary: 'Innovative dynamic micro-fluidic pins convert textbook diagrams and scientific graphs into tactile touch shapes in real time, making higher mathematics accessible.',
    content: [
      'In a transformative step for inclusive special education, the Ministry of Social Justice has rolled out indigenously developed dynamic refreshable Braille displays.',
      'The device translates visual textbook schematics, geometry shapes, and algebraic equations into physical tactile pins instantly.',
      'Visually impaired students praised the tablet for allowing them to pursue advanced engineering and computer science degrees independently.'
    ],
    category: 'Education',
    secondaryCategory: 'Technology',
    imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Student touching refreshable Braille display interface during study session.',
    author: {
      name: 'N. Chandrasekhar Rao',
      role: 'Inclusive Education Desk',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'New Delhi Bureau',
    },
    publishedAt: '8h ago',
    publishedTimestamp: Date.now() - 500 * 60 * 1000,
    readTimeMinutes: 3,
    views: 13200,
    aiSummary: {
      keyPoints: [
        '50,000 dynamic tactile Braille tablets distributed to visually impaired students.',
        'Converts complex science diagrams and math graphs into physical touch shapes.',
        'Removes barriers for students pursuing computer science and engineering.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Education', 'Accessibility', 'Braille', 'Special Education', 'Inclusion'],
    location: 'New Delhi'
  },
  {
    id: 'art-edu-heritage-craft-gurukuls',
    title: 'Traditional Handloom & Kalamkari Craft Gurukuls Accredited as Degree-Granting Design Institutions',
    slug: 'handloom-kalamkari-gurukuls-accredited-degree-institutions',
    summary: 'Master artisans in Srikalahasti, Pochampally, and Machilipatnam receive university professor status, teaching traditional textile chemistry and geometric weaving arts.',
    content: [
      'The University Grants Commission (UGC) has recognized traditional master artisan workshops as accredited experiential design centers under the National Credit Framework.',
      'Students learn ancient natural vegetable dyeing, intricate freehand wax printing, and silk warp weaving alongside modern digital marketing and export logistics.',
      'The move preserves endangered heritage crafts while awarding formal university bachelors degrees to apprentice weavers.'
    ],
    category: 'Education',
    secondaryCategory: 'Andhra Pradesh',
    imageUrl: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Master artisan hand-weaving intricate traditional silk textile pattern on wooden loom.',
    author: {
      name: 'N. Chandrasekhar Rao',
      role: 'Heritage & Culture Desk',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      verified: true,
      bureau: 'Srikalahasti Bureau',
    },
    publishedAt: '9h ago',
    publishedTimestamp: Date.now() - 560 * 60 * 1000,
    readTimeMinutes: 3,
    views: 12100,
    aiSummary: {
      keyPoints: [
        'Traditional Kalamkari and Pochampally weaving gurukuls receive UGC degree accreditation.',
        'Master artisans granted formal professor status under National Credit Framework.',
        'Fuses centuries-old artisanal craft techniques with global digital marketing.'
      ],
      credibilityScore: 99,
      sentiment: 'Positive',
      factChecked: true,
      readingDifficulty: 'Easy'
    },
    tags: ['Education', 'Handloom', 'Kalamkari', 'Heritage', 'Andhra Pradesh'],
    location: 'Srikalahasti / Pochampally'
  }
];
