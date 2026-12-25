import React from 'react';
import { 
  FileText, 
  Image as ImageIcon, 
  Video as VideoIcon, 
  Mic, 
  Sparkles, 
  ArrowRight,
  Zap,
  Layers
} from 'lucide-react';

interface QuickCreateCardsProps {
  onSelectQuickCreate: (type: 'article' | 'image' | 'video' | 'audio') => void;
}

export const QuickCreateCards: React.FC<QuickCreateCardsProps> = ({
  onSelectQuickCreate
}) => {
  const cards = [
    {
      id: 'article' as const,
      title: 'AI Article',
      badge: 'Editor & Fact-Check',
      description: 'Draft investigative pieces, automated multi-source fact-checking & SEO metadata.',
      icon: FileText,
      accentColor: 'text-amber-400',
      borderColor: 'group-hover:border-amber-500/60',
      bgGlow: 'group-hover:from-amber-500/10',
      buttonBg: 'bg-amber-500 hover:bg-amber-400 text-slate-950',
      stats: 'Markdown & Teleprompter'
    },
    {
      id: 'image' as const,
      title: 'AI Image',
      badge: '4K Newsroom Visuals',
      description: 'Generate photorealistic editorial pictures, infographics, charts & breaking headlines.',
      icon: ImageIcon,
      accentColor: 'text-blue-400',
      borderColor: 'group-hover:border-blue-500/60',
      bgGlow: 'group-hover:from-blue-500/10',
      buttonBg: 'bg-blue-600 hover:bg-blue-500 text-white',
      stats: '16:9, 1:1, 9:16 Ratios'
    },
    {
      id: 'video' as const,
      title: 'AI Video',
      badge: 'Veo Storyboards',
      description: 'Create multi-scene video scripts, camera angle directives & automated Telugu/Hindi subtitles.',
      icon: VideoIcon,
      accentColor: 'text-purple-400',
      borderColor: 'group-hover:border-purple-500/60',
      bgGlow: 'group-hover:from-purple-500/10',
      buttonBg: 'bg-purple-600 hover:bg-purple-500 text-white',
      stats: 'HD 60fps Broadcast'
    },
    {
      id: 'audio' as const,
      title: 'AI Audio',
      badge: 'Neural Voiceovers',
      description: 'Synthesize 60-second audio briefs, podcasts & multi-dialect speech with custom pace.',
      icon: Mic,
      accentColor: 'text-emerald-400',
      borderColor: 'group-hover:border-emerald-500/60',
      bgGlow: 'group-hover:from-emerald-500/10',
      buttonBg: 'bg-emerald-600 hover:bg-emerald-500 text-white',
      stats: '5 Voice Personas'
    }
  ];

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-display flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Quick Create AI Studio</span>
          </h3>
          <p className="text-xs text-slate-400">
            Launch specialized generative AI creation workflows with ready-to-publish presets
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.id}
              className={`group relative rounded-2xl bg-gradient-to-b from-slate-900/90 to-[#0a1222]/90 border border-slate-800/80 ${card.borderColor} p-5 flex flex-col justify-between shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl cursor-pointer overflow-hidden`}
              onClick={() => onSelectQuickCreate(card.id)}
            >
              {/* Background ambient corner flare */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${card.bgGlow} to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`} />

              <div className="space-y-3 relative z-10">
                
                {/* Top icon and badge */}
                <div className="flex items-center justify-between">
                  <div className={`w-11 h-11 rounded-xl bg-slate-800/90 border border-slate-700/60 flex items-center justify-center ${card.accentColor} group-hover:scale-105 transition-transform shadow-sm`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700/60">
                    {card.badge}
                  </span>
                </div>

                {/* Title and description */}
                <div>
                  <h4 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors font-display">
                    {card.title}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed line-clamp-2">
                    {card.description}
                  </p>
                </div>

              </div>

              {/* Bottom Footer & Create Button */}
              <div className="pt-4 mt-3 border-t border-slate-800/80 flex items-center justify-between relative z-10">
                <span className="text-[10px] font-semibold text-slate-400">
                  {card.stats}
                </span>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectQuickCreate(card.id);
                  }}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs ${card.buttonBg} transition-all cursor-pointer flex items-center gap-1.5 shadow-sm transform active:scale-95`}
                >
                  <span>Create</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
};
