import React from 'react';
import { 
  MapPin, 
  Cpu, 
  Globe2, 
  TrendingUp, 
  Briefcase, 
  Rocket, 
  Trophy, 
  Film, 
  HeartPulse, 
  Lightbulb, 
  BookOpen, 
  Layers, 
  ArrowRight,
  Sparkles,
  Compass,
  Landmark,
  Sun
} from 'lucide-react';
import { CATEGORIES_LIST } from '../data/newsData';
import { CategoryType } from '../types/news';

interface NewsCategoriesSectionProps {
  onSelectCategory: (category: CategoryType) => void;
  onNavigateToNews: () => void;
  selectedCategory: CategoryType;
}

interface CategoryInfo {
  name: CategoryType;
  icon: React.ReactNode;
  description: string;
  trendingTags: string[];
  articleCount: number;
  highlightColor: string;
  badge?: string;
}

export const NewsCategoriesSection: React.FC<NewsCategoriesSectionProps> = ({
  onSelectCategory,
  onNavigateToNews,
  selectedCategory,
}) => {
  const categoryDetails: CategoryInfo[] = [
    {
      name: 'Telangana',
      icon: <MapPin className="w-5 h-5 text-amber-600" />,
      description: 'Hyderabad IT Corridor, Life Sciences, Warangal & State Policy',
      trendingTags: ['#HyderabadIT', '#ORRCorridor', '#TelanganaAI'],
      articleCount: 42,
      highlightColor: 'from-amber-500/10 to-amber-600/5 hover:border-amber-400',
      badge: 'State Desk',
    },
    {
      name: 'Andhra Pradesh',
      icon: <MapPin className="w-5 h-5 text-blue-600" />,
      description: 'Amaravati Capital City, Visakhapatnam Port, Tirupati & Rayalaseema',
      trendingTags: ['#Amaravati', '#VizagPort', '#APGrowth'],
      articleCount: 38,
      highlightColor: 'from-blue-500/10 to-blue-600/5 hover:border-blue-400',
      badge: 'State Desk',
    },
    {
      name: 'AI',
      icon: <Cpu className="w-5 h-5 text-indigo-600" />,
      description: 'India AI Mission, Sovereign LLMs, GPU Clusters & Neural Tech',
      trendingTags: ['#IndiaAI', '#IndicLLM', '#GPUCluster'],
      articleCount: 56,
      highlightColor: 'from-indigo-500/10 to-indigo-600/5 hover:border-indigo-400',
      badge: 'Featured',
    },
    {
      name: 'Technology',
      icon: <Cpu className="w-5 h-5 text-cyan-600" />,
      description: 'Semiconductor Fabs, Cybersecurity, Cloud, Big Tech & Gadgets',
      trendingTags: ['#SemiconIndia', '#TataFab', '#CyberSecurity'],
      articleCount: 49,
      highlightColor: 'from-cyan-500/10 to-cyan-600/5 hover:border-cyan-400',
    },
    {
      name: 'India',
      icon: <Globe2 className="w-5 h-5 text-orange-600" />,
      description: 'National Governance, Parliament, Digital Public Infra & Policy',
      trendingTags: ['#DigitalIndia', '#UnionBudget', '#PIBVerified'],
      articleCount: 64,
      highlightColor: 'from-orange-500/10 to-orange-600/5 hover:border-orange-400',
    },
    {
      name: 'Business',
      icon: <Briefcase className="w-5 h-5 text-emerald-600" />,
      description: 'Corporate M&A, Markets, Sensex, FDI Inflows & Commerce',
      trendingTags: ['#Sensex', '#StockMarkets', '#CorporateIndia'],
      articleCount: 37,
      highlightColor: 'from-emerald-500/10 to-emerald-600/5 hover:border-emerald-400',
    },
    {
      name: 'Politics',
      icon: <Landmark className="w-5 h-5 text-emerald-700" />,
      description: 'Elections, Parliament bills, State governance & Policy Debates',
      trendingTags: ['#Parliament', '#ElectionCommission', '#Governance'],
      articleCount: 31,
      highlightColor: 'from-emerald-600/10 to-emerald-700/5 hover:border-emerald-500',
    },
    {
      name: 'Science',
      icon: <Rocket className="w-5 h-5 text-purple-600" />,
      description: 'ISRO Space Missions, Gaganyaan, Quantum Computing & Physics',
      trendingTags: ['#ISRO', '#Gaganyaan', '#DeepSpace'],
      articleCount: 29,
      highlightColor: 'from-purple-500/10 to-purple-600/5 hover:border-purple-400',
      badge: 'Deep Tech',
    },
    {
      name: 'Sports',
      icon: <Trophy className="w-5 h-5 text-rose-600" />,
      description: 'Cricket, IPL, Kabaddi, Badminton, Chess & Olympic Athletics',
      trendingTags: ['#TeamIndia', '#IPL2026', '#TeluguTitans'],
      articleCount: 35,
      highlightColor: 'from-rose-500/10 to-rose-600/5 hover:border-rose-400',
    },
    {
      name: 'Entertainment',
      icon: <Film className="w-5 h-5 text-pink-600" />,
      description: 'Tollywood Cinema, Pan-India Blockbusters, OTT & Box Office',
      trendingTags: ['#Tollywood', '#PanIndia', '#BoxOffice'],
      articleCount: 44,
      highlightColor: 'from-pink-500/10 to-pink-600/5 hover:border-pink-400',
    },
    {
      name: 'Health',
      icon: <HeartPulse className="w-5 h-5 text-rose-500" />,
      description: 'Public Health, Medical Innovations, Pharma & Wellness',
      trendingTags: ['#AyushmanBharat', '#PharmaHub', '#HealthTech'],
      articleCount: 26,
      highlightColor: 'from-rose-400/10 to-rose-500/5 hover:border-rose-400',
    },
    {
      name: 'Education',
      icon: <BookOpen className="w-5 h-5 text-blue-500" />,
      description: 'IITs, Universities, EdTech, Research Grants & Skilling',
      trendingTags: ['#HigherEducation', '#SkillIndia', '#IITResearch'],
      articleCount: 24,
      highlightColor: 'from-blue-400/10 to-blue-500/5 hover:border-blue-400',
    },
    {
      name: 'Yoga',
      icon: <Sun className="w-5 h-5 text-amber-500" />,
      description: 'Asanas, Pranayama, Meditation, Research & Traditional Indian Yoga',
      trendingTags: ['#YogaPractice', '#Pranayama', '#YogaHealth', '#Meditation'],
      articleCount: 28,
      highlightColor: 'from-amber-400/10 to-amber-500/5 hover:border-amber-400',
      badge: 'Wellness',
    },
    {
      name: 'World',
      icon: <Globe2 className="w-5 h-5 text-blue-700" />,
      description: 'Geopolitics, Global Economy, Indo-Pacific & Diplomatic Summits',
      trendingTags: ['#Geopolitics', '#GlobalTrade', '#IndoPacific'],
      articleCount: 33,
      highlightColor: 'from-blue-600/10 to-blue-700/5 hover:border-blue-500',
    },
  ];

  const handleCategoryClick = (category: CategoryType) => {
    onSelectCategory(category);
    onNavigateToNews();
  };

  return (
    <section className="w-full bg-slate-50 py-10 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#0f2744] text-amber-400 rounded-xl shadow-xs">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 font-display">
                  News Categories & Editorial Desks
                </h2>
                <span className="bg-blue-100 text-blue-900 text-[10px] font-bold px-2 py-0.5 rounded-full border border-blue-200">
                  16 Desks
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Comprehensive reporting across regional states, technology, governance, and culture
              </p>
            </div>
          </div>

          <button
            onClick={onNavigateToNews}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0f2744] hover:text-amber-600 transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>Open All Sections in News View</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 12-Card Responsive Grid for Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {categoryDetails.map((cat) => {
            const isCurrentActive = selectedCategory === cat.name;
            return (
              <div
                key={cat.name}
                id={`news-category-card-${cat.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                onClick={() => handleCategoryClick(cat.name)}
                className={`bg-white border rounded-xl p-4 transition-all duration-200 cursor-pointer shadow-xs hover:shadow-md flex flex-col justify-between group ${
                  isCurrentActive 
                    ? 'border-amber-500 ring-2 ring-amber-400/20 bg-amber-50/20' 
                    : 'border-slate-200 hover:border-slate-400'
                }`}
              >
                <div>
                  {/* Top Bar: Icon + Badge + Article Count */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2 rounded-lg bg-slate-100 group-hover:scale-105 transition-transform">
                      {cat.icon}
                    </div>

                    <div className="flex items-center gap-1.5">
                      {cat.badge && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900 text-amber-300">
                          {cat.badge}
                        </span>
                      )}
                      <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                        {cat.articleCount} articles
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-900 transition-colors mb-1.5 font-display flex items-center justify-between">
                    <span>{cat.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-900 group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100" />
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed mb-3 line-clamp-2">
                    {cat.description}
                  </p>
                </div>

                {/* Hashtag tags */}
                <div className="pt-2.5 border-t border-slate-100 flex flex-wrap gap-1">
                  {cat.trendingTags.map((tag) => (
                    <span key={tag} className="text-[10px] text-slate-500 bg-slate-50 px-1.5 py-0.5 rounded font-mono">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
