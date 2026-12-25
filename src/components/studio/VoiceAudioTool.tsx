import React, { useState, useRef, useEffect } from 'react';
import {
  Mic,
  Volume2,
  Play,
  Pause,
  Sparkles,
  Download,
  BookmarkPlus,
  RefreshCw,
  Sliders,
  Globe,
  Radio,
  Clock,
  Check,
  AlertCircle
} from 'lucide-react';
import {
  GenerateVoiceRequest,
  GeneratedVoiceResult,
  VoiceEmotion,
  VoiceOption,
  StudioCreationItem
} from '../../types/aiStudio';
import { generateStudioVoice, saveStudioCreation } from '../../services/aiStudioClient';

interface VoiceAudioToolProps {
  onSaveToCreations?: (creation: StudioCreationItem) => void;
}

const VOICES: { id: VoiceOption; name: string; style: string; gender: string }[] = [
  { id: 'Kore', name: 'Kore (WANTIVA Studio Lead)', style: 'Authoritative, clear broadcast anchor', gender: 'Female' },
  { id: 'Puck', name: 'Puck (Tech & Youth Host)', style: 'Energetic, modern, conversational', gender: 'Male' },
  { id: 'Charon', name: 'Charon (Deep Investigator)', style: 'Deep, resonant documentary tone', gender: 'Male' },
  { id: 'Zephyr', name: 'Zephyr (National Bulletin)', style: 'Calm, measured, sovereign cadence', gender: 'Female' },
  { id: 'Fenrir', name: 'Fenrir (Breaking News Lead)', style: 'Dynamic, high-intensity urgent tempo', gender: 'Male' }
];

const EMOTIONS: { id: VoiceEmotion; label: string }[] = [
  { id: 'neutral-news', label: 'Journalistic Broadcast' },
  { id: 'urgent-breaking', label: 'Urgent Breaking Alert' },
  { id: 'energetic', label: 'High Energy Podcast' },
  { id: 'deep-narrative', label: 'Documentary Storyteller' },
  { id: 'calm-explanatory', label: 'Calm Explainer' }
];

const SAMPLE_SCRIPTS = [
  'Good evening. You are tuned to WANTIVA Sovereign News Radar. Tonight, India accelerates its semiconductor fabrication landscape with new state-of-the-art facilities in Hyderabad.',
  'BREAKING: The Reserve Bank of India has published landmark adoption figures for the sovereign Digital Rupee, signaling rapid transformation across retail commerce.',
  'Welcome to the WANTIVA Creator Studio. Empowering regional journalists, digital storytellers, and media architects with next-generation artificial intelligence tools.'
];

export const VoiceAudioTool: React.FC<VoiceAudioToolProps> = ({ onSaveToCreations }) => {
  const [text, setText] = useState('');
  const [voiceName, setVoiceName] = useState<VoiceOption>('Kore');
  const [language, setLanguage] = useState<'en' | 'te' | 'hi'>('en');
  const [emotion, setEmotion] = useState<VoiceEmotion>('neutral-news');
  const [speed, setSpeed] = useState<number>(1.0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GeneratedVoiceResult | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackProgress, setPlaybackProgress] = useState(0);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playbackTimerRef = useRef<any>(null);

  useEffect(() => {
    return () => {
      if (playbackTimerRef.current) clearInterval(playbackTimerRef.current);
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    };
  }, []);

  const handleGenerate = async () => {
    if (!text.trim()) {
      setError('Please enter text to synthesize into voice.');
      return;
    }

    setIsGenerating(true);
    setError(null);
    setSavedSuccess(false);

    try {
      const payload: GenerateVoiceRequest = {
        text: text.trim(),
        language,
        voiceName,
        speed,
        emotion
      };

      const res = await generateStudioVoice(payload);
      setResult(res);
    } catch (err: any) {
      console.error('Voice generation error:', err);
      setError(err.message || 'Voice synthesis failed.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePlayToggle = () => {
    if (isPlaying) {
      // Pause
      if (audioRef.current) audioRef.current.pause();
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      setIsPlaying(false);
      if (playbackTimerRef.current) clearInterval(playbackTimerRef.current);
    } else {
      // Play
      if (result?.audioUrl && audioRef.current) {
        audioRef.current.play();
        setIsPlaying(true);
      } else if ('speechSynthesis' in window && result) {
        // Fallback Web Speech Synthesis with exact rate and pitch
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(result.text);
        utterance.rate = speed;
        utterance.lang = language === 'te' ? 'te-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';

        utterance.onstart = () => {
          setIsPlaying(true);
          const durationMs = result.durationSeconds * 1000;
          let elapsed = 0;
          playbackTimerRef.current = setInterval(() => {
            elapsed += 100;
            setPlaybackProgress(Math.min(100, (elapsed / durationMs) * 100));
          }, 100);
        };

        utterance.onend = () => {
          setIsPlaying(false);
          setPlaybackProgress(100);
          if (playbackTimerRef.current) clearInterval(playbackTimerRef.current);
          setTimeout(() => setPlaybackProgress(0), 1000);
        };

        utterance.onerror = () => {
          setIsPlaying(false);
          if (playbackTimerRef.current) clearInterval(playbackTimerRef.current);
        };

        window.speechSynthesis.speak(utterance);
      }
    }
  };

  const handleSaveToCreations = async () => {
    if (!result) return;
    try {
      const item: StudioCreationItem = {
        id: result.id,
        type: 'voice-tts',
        title: result.text.slice(0, 60),
        summary: `Voice: ${result.voiceName} • ${result.durationSeconds}s • Rate: ${speed}x`,
        tags: [result.voiceName, result.language, `${result.durationSeconds}s`, 'WANTIVA Voice'],
        createdAt: result.createdAt,
        updatedAt: new Date().toISOString(),
        data: {
          type: 'voice',
          result
        }
      };
      await saveStudioCreation(item);
      setSavedSuccess(true);
      if (onSaveToCreations) onSaveToCreations(item);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error('Error saving voice creation:', err);
    }
  };

  const handleDownload = () => {
    if (!result) return;
    if (result.audioUrl) {
      const link = document.createElement('a');
      link.href = result.audioUrl;
      link.download = `wantiva-voice-${result.voiceName}-${Date.now()}.wav`;
      link.click();
    } else {
      // Export transcript & cues
      const blob = new Blob([JSON.stringify(result, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `wantiva-voice-teleprompter-${result.id}.json`;
      link.click();
    }
  };

  return (
    <div id="voice-audio-tool" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Hidden Audio Element for server-side synthesized files */}
      {result?.audioUrl && (
        <audio
          ref={audioRef}
          src={result.audioUrl}
          onEnded={() => {
            setIsPlaying(false);
            setPlaybackProgress(100);
          }}
          onTimeUpdate={(e) => {
            const cur = (e.target as HTMLAudioElement).currentTime;
            const dur = (e.target as HTMLAudioElement).duration || 1;
            setPlaybackProgress((cur / dur) * 100);
          }}
        />
      )}

      {/* Left Column: Form & Voice Config */}
      <div className="lg:col-span-6 space-y-6">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md">
          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-cyan-500/20">
              <Mic className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                AI Voice & Text-to-Speech
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 font-semibold border border-cyan-500/30">
                  gemini-3.1-flash-tts-preview
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Lifelike broadcast neural voices with custom cadence, emotion and phonetic speech timing.
              </p>
            </div>
          </div>

          {/* Sample Scripts */}
          <div className="mb-4">
            <div className="flex items-center gap-1.5 text-xs text-cyan-400 font-medium mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Broadcast Teleprompter Presets:</span>
            </div>
            <div className="space-y-1.5">
              {SAMPLE_SCRIPTS.map((s, idx) => (
                <button
                  key={idx}
                  id={`voc-preset-${idx}`}
                  onClick={() => setText(s)}
                  className="w-full text-left text-xs bg-slate-800/80 hover:bg-slate-750 text-slate-300 hover:text-white p-2 rounded-lg border border-slate-700/60 hover:border-cyan-500/40 transition-all line-clamp-1"
                >
                  🎙️ {s}
                </button>
              ))}
            </div>
          </div>

          {/* Main Text Input */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Script / Teleprompter Text <span className="text-cyan-400">*</span>
            </label>
            <textarea
              id="voc-text-input"
              rows={4}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter or paste the broadcast script to convert to natural human speech..."
              className="w-full bg-slate-950/90 border border-slate-700/80 focus:border-cyan-500 rounded-xl p-3.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 transition-all resize-none shadow-inner"
            />
          </div>

          {/* Voice Cast Selector */}
          <div className="mt-5">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Neural Voice Cast
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {VOICES.map((v) => {
                const isSelected = voiceName === v.id;
                return (
                  <button
                    key={v.id}
                    id={`voc-select-${v.id}`}
                    onClick={() => setVoiceName(v.id)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'bg-cyan-500/20 border-cyan-500 text-white font-semibold shadow-sm'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-white mb-1">
                      <span>{v.id}</span>
                      <span className="text-[10px] px-1.5 py-0.5 bg-slate-800 rounded text-cyan-300 font-mono">
                        {v.gender}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 line-clamp-1">{v.style}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Language & Emotion */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Language
              </label>
              <select
                id="voc-lang-select"
                value={language}
                onChange={(e) => setLanguage(e.target.value as any)}
                className="w-full bg-slate-950/90 border border-slate-700/80 focus:border-cyan-500 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
              >
                <option value="en">English (Indian / Global)</option>
                <option value="te">తెలుగు (Telugu)</option>
                <option value="hi">हिन्दी (Hindi)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Delivery Emotion
              </label>
              <select
                id="voc-emotion-select"
                value={emotion}
                onChange={(e) => setEmotion(e.target.value as any)}
                className="w-full bg-slate-950/90 border border-slate-700/80 focus:border-cyan-500 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
              >
                {EMOTIONS.map((em) => (
                  <option key={em.id} value={em.id}>
                    {em.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Speech Rate Slider */}
          <div className="mt-5">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center justify-between">
              <span>Speech Cadence / Rate</span>
              <span className="text-cyan-400 font-mono">{speed}x Speed</span>
            </label>
            <input
              id="voc-speed-slider"
              type="range"
              min={0.75}
              max={1.5}
              step={0.05}
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="w-full accent-cyan-400 bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>

          {/* Error */}
          {error && (
            <div className="mt-4 p-3 bg-red-950/40 border border-red-800/60 rounded-xl flex items-start gap-2.5 text-xs text-red-300">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Synthesize Button */}
          <div className="mt-6">
            <button
              id="voc-generate-submit-btn"
              onClick={handleGenerate}
              disabled={isGenerating || !text.trim()}
              className="w-full bg-gradient-to-r from-cyan-500 via-blue-600 to-cyan-700 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2.5 transition-all text-sm uppercase tracking-wider"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                  <span>Synthesizing High-Fidelity Voice...</span>
                </>
              ) : (
                <>
                  <Radio className="w-4 h-4 text-slate-950" />
                  <span>Synthesize Voiceover</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Right Column: Audio Player, Waveform & Teleprompter Cue Timeline */}
      <div className="lg:col-span-6">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md min-h-[580px] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-cyan-400" />
                Master Audio Monitor & Teleprompter
              </h3>
              {result && (
                <div className="flex items-center gap-2">
                  <span className="text-[11px] px-2 py-0.5 bg-cyan-500/20 text-cyan-300 rounded border border-cyan-500/30">
                    Voice: {result.voiceName}
                  </span>
                  <span className="text-[11px] px-2 py-0.5 bg-slate-800 text-slate-300 rounded border border-slate-700">
                    ~{result.durationSeconds}s
                  </span>
                </div>
              )}
            </div>

            {/* Main Stage */}
            {isGenerating ? (
              <div className="w-full aspect-video bg-slate-950/80 rounded-xl border border-slate-800 flex flex-col items-center justify-center p-8 text-center space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-2 border-cyan-500/20 border-t-cyan-500 animate-spin" />
                  <Mic className="w-6 h-6 text-cyan-400 absolute inset-0 m-auto animate-pulse" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Synthesizing Neural Acoustics</h4>
                  <p className="text-xs text-slate-400 mt-1 max-w-sm">
                    Processing 24kHz audio waveform, cadence modulation, and phonetic timings...
                  </p>
                </div>
              </div>
            ) : result ? (
              <div className="space-y-6">
                {/* Visual Audio Waveform Deck */}
                <div className="bg-slate-950 rounded-xl border border-slate-800 p-6 space-y-4 shadow-inner">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        id="voc-play-btn"
                        onClick={handlePlayToggle}
                        className="w-12 h-12 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 flex items-center justify-center shadow-lg shadow-cyan-500/30 transition-transform transform hover:scale-105"
                      >
                        {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 ml-0.5 fill-current" />}
                      </button>
                      <div>
                        <span className="text-xs font-bold text-white block">
                          {result.voiceName} • {result.emotion}
                        </span>
                        <span className="text-[11px] text-slate-400 font-mono">
                          {result.wordCount} words • {speed}x rate
                        </span>
                      </div>
                    </div>

                    <div className="text-right font-mono text-xs text-cyan-400">
                      {isPlaying ? 'PLAYING...' : 'READY'}
                    </div>
                  </div>

                  {/* Visualizer Bars */}
                  <div className="h-14 flex items-center justify-between gap-1 px-2 bg-slate-900/70 rounded-lg border border-slate-800">
                    {Array.from({ length: 36 }).map((_, i) => {
                      const barHeight = isPlaying
                        ? Math.max(15, (Math.sin(i * 0.4 + Date.now() * 0.005) + 1) * 45)
                        : Math.sin(i * 0.3) * 20 + 25;
                      return (
                        <div
                          key={i}
                          className={`w-1.5 rounded-full transition-all duration-75 ${
                            (i / 36) * 100 <= playbackProgress ? 'bg-cyan-400 shadow-sm shadow-cyan-400/50' : 'bg-slate-700/60'
                          }`}
                          style={{ height: `${barHeight}%` }}
                        />
                      );
                    })}
                  </div>

                  {/* Progress Slider */}
                  <div className="space-y-1">
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-cyan-400 h-full transition-all duration-100"
                        style={{ width: `${playbackProgress}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                      <span>0:00</span>
                      <span>0:{result.durationSeconds < 10 ? `0${result.durationSeconds}` : result.durationSeconds}</span>
                    </div>
                  </div>
                </div>

                {/* Teleprompter Cues Timeline */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    Teleprompter Transcript & Cues
                  </h4>
                  <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 max-h-[180px] overflow-y-auto space-y-2 text-xs">
                    {result.cues && result.cues.length > 0 ? (
                      result.cues.map((cue, idx) => (
                        <div key={idx} className="flex items-start gap-3 text-slate-300 hover:text-white">
                          <span className="text-cyan-400 font-mono text-[11px] shrink-0 pt-0.5">
                            {cue.timeSec.toFixed(1)}s
                          </span>
                          <span className="leading-relaxed">{cue.text}</span>
                        </div>
                      ))
                    ) : (
                      <p className="text-slate-300 italic">{result.text}</p>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="w-full aspect-video bg-slate-950/40 rounded-xl border border-dashed border-slate-800 flex flex-col items-center justify-center p-8 text-center space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center text-slate-600 border border-slate-800">
                  <Volume2 className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-slate-300">No Audio Synthesized Yet</h4>
                  <p className="text-xs text-slate-500 max-w-xs">
                    Choose a voice anchor, enter your script or select a broadcast preset, then click synthesize.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Action Toolbar */}
          {result && (
            <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <button
                id="voc-regenerate-btn"
                onClick={handleGenerate}
                disabled={isGenerating}
                className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white rounded-xl text-xs font-semibold border border-slate-700 transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
                Regenerate Audio
              </button>

              <div className="flex items-center gap-2">
                <button
                  id="voc-save-creations-btn"
                  onClick={handleSaveToCreations}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    savedSuccess
                      ? 'bg-emerald-950/60 border-emerald-600 text-emerald-300'
                      : 'bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white border-slate-700'
                  }`}
                >
                  {savedSuccess ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <BookmarkPlus className="w-3.5 h-3.5 text-cyan-400" />}
                  {savedSuccess ? 'Saved to Creations' : 'Save Project'}
                </button>

                <button
                  id="voc-download-btn"
                  onClick={handleDownload}
                  className="flex items-center gap-2 px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl text-xs font-bold shadow-md shadow-cyan-500/20 transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  {result.audioUrl ? 'Download WAV' : 'Export Script'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
