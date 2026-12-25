import React, { useState, useEffect, useRef } from 'react';
import { X, Volume2, VolumeX, Play, Pause, SkipForward, SkipBack, Sparkles, Languages, Check, Radio } from 'lucide-react';
import { BREAKING_NEWS_ITEMS } from '../data/newsData';
import { BreakingNewsItem, NewsArticle } from '../types/news';

interface AudioBriefModalProps {
  isOpen: boolean;
  onClose: () => void;
  items?: BreakingNewsItem[];
  articles?: NewsArticle[];
}

export const AudioBriefModal: React.FC<AudioBriefModalProps> = ({ 
  isOpen, 
  onClose, 
  items = BREAKING_NEWS_ITEMS,
  articles = []
}) => {
  const activeItems = items && items.length > 0 ? items : BREAKING_NEWS_ITEMS;
  const [isPlaying, setIsPlaying] = useState(true);
  const [selectedLang, setSelectedLang] = useState<'Telugu' | 'English' | 'Hindi'>('English');
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [totalSeconds] = useState(60); // 60-second audio brief
  const [speechSupported, setSpeechSupported] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [speechStatus, setSpeechStatus] = useState<string>('Ready');

  const speechUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const timerIntervalRef = useRef<any>(null);

  // Check speech synthesis support on mount
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setSpeechSupported(true);
    } else {
      setSpeechSupported(false);
    }
  }, []);

  // Stop any active speech synthesis
  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  // Speak the current item using browser SpeechSynthesis
  const speakCurrentTrack = () => {
    if (!isOpen || isMuted || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const current = activeItems[currentTrackIndex] || activeItems[0];
      if (!current) return;

      let textToSpeak = '';
      if (selectedLang === 'Telugu') {
        textToSpeak = `వాంటివా న్యూస్ బ్రీఫ్: ${current.text}. తాజా సమాచారం కోసం వాంటివా డాట్ ఇన్ ఫాలో అవ్వండి.`;
      } else if (selectedLang === 'Hindi') {
        textToSpeak = `वांटिवा 60 सेकंड समाचार: ${current.text}. अधिक जानकारी के लिए वांटिवा डॉट इन देखें।`;
      } else {
        textToSpeak = `WANTIVA 60-Second Radar: ${current.category} update. ${current.text}. Full coverage on Wantiva dot in.`;
      }

      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      speechUtteranceRef.current = utterance;

      // Select matching voice if available
      const voices = window.speechSynthesis.getVoices();
      const langTag = selectedLang === 'Telugu' ? 'te-IN' : selectedLang === 'Hindi' ? 'hi-IN' : 'en-IN';
      const voice = voices.find((v) => v.lang.startsWith(langTag) || v.lang.startsWith(langTag.split('-')[0])) ||
                    voices.find((v) => v.lang.startsWith('en')) || null;

      if (voice) {
        utterance.voice = voice;
      }
      utterance.rate = 1.05;
      utterance.pitch = 1.0;

      utterance.onstart = () => {
        setSpeechStatus('Speaking');
      };

      utterance.onend = () => {
        setSpeechStatus('Completed');
        // Auto-advance to next track if still under 60 seconds
        if (elapsedSeconds < totalSeconds - 5) {
          setCurrentTrackIndex((prev) => (prev + 1) % activeItems.length);
        }
      };

      utterance.onerror = (e) => {
        console.warn('Speech synthesis notice:', e);
        setSpeechStatus('Playing synthesized stream');
      };

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('Speech synthesis error:', e);
    }
  };

  // Handle open/close modal lifecycle
  useEffect(() => {
    if (!isOpen) {
      stopSpeech();
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      setElapsedSeconds(0);
      return;
    }

    setIsPlaying(true);
    setElapsedSeconds(0);
    speakCurrentTrack();

    // 60s countdown timer
    timerIntervalRef.current = setInterval(() => {
      setElapsedSeconds((prev) => {
        if (prev >= totalSeconds) {
          setIsPlaying(false);
          stopSpeech();
          return totalSeconds;
        }
        return prev + 1;
      });
    }, 1000);

    return () => {
      stopSpeech();
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [isOpen]);

  // Handle language change or track switch while open
  useEffect(() => {
    if (isOpen && isPlaying) {
      speakCurrentTrack();
    }
  }, [currentTrackIndex, selectedLang]);

  // Handle play/pause toggle
  const togglePlayPause = () => {
    if (isPlaying) {
      setIsPlaying(false);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.pause();
      }
    } else {
      setIsPlaying(true);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        } else {
          speakCurrentTrack();
        }
      }
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % activeItems.length);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + activeItems.length) % activeItems.length);
  };

  if (!isOpen) return null;

  const currentItem = activeItems[currentTrackIndex] || activeItems[0];
  const progressPercent = Math.min(100, Math.round((elapsedSeconds / totalSeconds) * 100));

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-[#0f172a] text-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-slate-700 p-6 space-y-5">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
            </span>
            <h3 className="font-bold text-sm text-white font-display flex items-center gap-1.5">
              <span>WANTIVA 60-Second Audio Radar</span>
              <span className="text-[10px] font-semibold bg-amber-400/20 text-amber-300 px-1.5 py-0.2 rounded border border-amber-400/30">
                LIVE
              </span>
            </h3>
          </div>
          <button
            onClick={() => {
              stopSpeech();
              onClose();
            }}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close Audio Radar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Language Selector */}
        <div className="flex items-center justify-center gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800 text-xs">
          {(['English', 'Telugu', 'Hindi'] as const).map((lang) => (
            <button
              key={lang}
              onClick={() => setSelectedLang(lang)}
              className={`flex-1 py-1.5 rounded-lg font-bold transition-all cursor-pointer text-xs ${
                selectedLang === lang ? 'bg-amber-400 text-slate-950 shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              {lang === 'Telugu' ? 'తెలుగు (Telugu)' : lang === 'Hindi' ? 'हिन्दी (Hindi)' : 'English'}
            </button>
          ))}
        </div>

        {/* Animated Waveform Visualizer & Track Info */}
        <div className="text-center space-y-3.5 py-1">
          <div className="relative w-20 h-20 rounded-full bg-gradient-to-tr from-amber-400 via-amber-500 to-amber-600 text-slate-950 flex items-center justify-center mx-auto shadow-xl">
            <Volume2 className={`w-9 h-9 ${isPlaying ? 'animate-pulse' : 'opacity-70'}`} />
            {isPlaying && (
              <span className="absolute -bottom-1 -right-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-slate-900"></span>
              </span>
            )}
          </div>

          <div>
            <div className="flex items-center justify-center gap-2 mb-1.5">
              <span className="text-[10px] font-bold uppercase bg-blue-900/60 text-blue-300 px-2.5 py-0.5 rounded-full border border-blue-800 inline-block">
                {currentItem.category} • Headline {currentTrackIndex + 1} of {activeItems.length}
              </span>
              <span className="text-[10px] font-medium text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full">
                {currentItem.sourceName || 'WANTIVA Verified'}
              </span>
            </div>
            
            <h4 className="text-sm sm:text-base font-bold text-slate-100 line-clamp-2 px-2 leading-snug min-h-[2.5rem] flex items-center justify-center">
              {currentItem.text}
            </h4>
            
            <p className="text-[11px] text-amber-300/90 mt-1 font-medium flex items-center justify-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>AI Indic Audio Engine ({selectedLang})</span>
            </p>
          </div>

          {/* Animated audio equalizer bars */}
          <div className="flex items-center justify-center gap-1 h-8 pt-1">
            {[45, 75, 95, 60, 35, 85, 100, 80, 50, 90, 95, 65, 40].map((h, i) => (
              <div
                key={i}
                style={{ 
                  height: isPlaying ? `${Math.max(20, (h * (1 + Math.sin(elapsedSeconds + i) * 0.3)))}%` : '15%' 
                }}
                className={`w-1.5 rounded-full transition-all duration-200 ${
                  isPlaying ? 'bg-gradient-to-t from-amber-500 to-amber-300' : 'bg-slate-700'
                }`}
              ></div>
            ))}
          </div>

          {/* 60s Progress Bar */}
          <div className="space-y-1 pt-1">
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden border border-slate-700/60">
              <div
                className="bg-gradient-to-r from-amber-500 to-amber-400 h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-[11px] font-semibold text-slate-400 px-0.5">
              <span className="text-amber-400">{formatTime(elapsedSeconds)}</span>
              <span>{formatTime(totalSeconds)}</span>
            </div>
          </div>
        </div>

        {/* Audio Controls */}
        <div className="flex items-center justify-center gap-5 pt-1">
          <button
            onClick={handlePrev}
            className="p-2.5 text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
            aria-label="Previous headline"
            title="Previous Headline"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          <button
            onClick={togglePlayPause}
            className="w-13 h-13 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer font-bold"
            aria-label={isPlaying ? 'Pause Audio Brief' : 'Play Audio Brief'}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-0.5" />
            )}
          </button>

          <button
            onClick={handleNext}
            className="p-2.5 text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
            aria-label="Next headline"
            title="Next Headline"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
