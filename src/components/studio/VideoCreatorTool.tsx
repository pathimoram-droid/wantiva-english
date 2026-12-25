import React, { useState, useEffect, useRef } from 'react';
import {
  Video as VideoIcon,
  Sparkles,
  Play,
  Pause,
  Film,
  Clock,
  Layers,
  Download,
  BookmarkPlus,
  RefreshCw,
  Check,
  AlertCircle,
  FileText,
  Camera,
  Music,
  Sliders,
  ExternalLink,
  Copy,
  Maximize2
} from 'lucide-react';
import {
  GenerateVideoRequest,
  VideoAspectRatio,
  VideoGenerationJob,
  VideoMode,
  VideoStyle,
  StudioCreationItem
} from '../../types/aiStudio';
import {
  generateAIVideo,
  getAIVideoStatus,
  pollAIVideoUntilComplete,
  saveCreationToStore
} from '../../services/aiService';

interface VideoCreatorToolProps {
  onSaveToCreations?: (creation: StudioCreationItem) => void;
}

const VIDEO_MODES: { id: VideoMode; label: string; desc: string }[] = [
  { id: 'text-to-video', label: 'Text to Video', desc: 'Synthesize full scene from text description' },
  { id: 'script-to-video', label: 'Script to Video', desc: 'Convert structured voiceover into scenes' },
  { id: 'image-to-video', label: 'Image to Video', desc: 'Animate reference visual with camera motion' }
];

const VIDEO_STYLES: { id: VideoStyle; label: string }[] = [
  { id: 'cinematic-movie', label: 'Cinematic Film (24fps)' },
  { id: 'news-broadcast', label: 'News Broadcast / Anchor' },
  { id: 'documentary', label: 'Documentary Nature / Tech' },
  { id: 'drone-aerial', label: '4K Drone Aerial Perspective' },
  { id: 'motion-graphics', label: 'Cybernetic Motion Graphics' },
  { id: 'hyper-real-4k', label: 'Hyper-Realistic 4K' }
];

const ASPECT_OPTIONS: { id: VideoAspectRatio; label: string }[] = [
  { id: '16:9', label: '16:9 YouTube / Broadcast' },
  { id: '9:16', label: '9:16 Reels / Shorts / TikTok' },
  { id: '1:1', label: '1:1 Square Feed' }
];

const PRESET_VIDEO_PROMPTS = [
  'Cinematic fly-through of India Semiconductor Mission fabrication plant with cleanroom robotic arms',
  'ISRO Gaganyaan spacecraft docking sequence in Earth low orbit with atmospheric auroral glow',
  'Hyderabad Durgam Cheruvu bridge at night with drone light show and sovereign AI graphics',
  'Breaking investigative news desk coverage of global AI summits and sovereign silicon breakthroughs'
];

export const VideoCreatorTool: React.FC<VideoCreatorToolProps> = ({ onSaveToCreations }) => {
  const [mode, setMode] = useState<VideoMode>('text-to-video');
  const [prompt, setPrompt] = useState('');
  const [script, setScript] = useState('');
  const [style, setStyle] = useState<VideoStyle>('cinematic-movie');
  const [aspectRatio, setAspectRatio] = useState<VideoAspectRatio>('16:9');
  const [durationSeconds, setDurationSeconds] = useState<number>(10);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentJob, setCurrentJob] = useState<VideoGenerationJob | null>(null);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeSceneTab, setActiveSceneTab] = useState<number>(0);
  const [activeDisplayTab, setActiveDisplayTab] = useState<'player' | 'storyboard'>('player');
  const [isPlaying, setIsPlaying] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const pollIntervalRef = useRef<any>(null);

  useEffect(() => {
    return () => {
      if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
    };
  }, []);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please provide a prompt or topic for the video.');
      return;
    }

    setIsGenerating(true);
    setError(null);
    setSavedSuccess(false);
    setIsPlaying(false);

    try {
      const payload: GenerateVideoRequest = {
        prompt: prompt.trim(),
        script: script.trim() || undefined,
        mode,
        style,
        aspectRatio,
        durationSeconds
      };

      const job = await generateAIVideo(payload);
      setCurrentJob(job);

      // If job returned with operationName and is still pending, poll status
      if (job.operationName && job.status === 'processing') {
        pollIntervalRef.current = setInterval(async () => {
          try {
            const updated = await getAIVideoStatus(job.jobId, job.operationName);
            setCurrentJob(updated);
            if (updated.status === 'completed' || updated.status === 'failed') {
              clearInterval(pollIntervalRef.current);
              setIsGenerating(false);
            }
          } catch (e) {
            console.warn('Polling error:', e);
          }
        }, 3000);
      } else {
        setIsGenerating(false);
      }
    } catch (err: any) {
      console.error('Video generation error:', err);
      setError(err.message || 'Video generation failed.');
      setIsGenerating(false);
    }
  };

  const handleSaveToCreations = async () => {
    if (!currentJob) return;
    try {
      const item: StudioCreationItem = {
        id: currentJob.jobId,
        type: 'video-creator',
        title: currentJob.prompt.slice(0, 60),
        summary: `Mode: ${currentJob.mode} • Style: ${currentJob.style} • Duration: ${currentJob.durationSeconds}s`,
        previewUrl: currentJob.previewImageUrl,
        tags: [currentJob.style, currentJob.aspectRatio, `${currentJob.durationSeconds}s`, 'AI Video', 'WANTIVA Studio'],
        createdAt: currentJob.createdAt,
        updatedAt: new Date().toISOString(),
        data: {
          type: 'video',
          result: currentJob
        }
      };
      await saveCreationToStore(item);
      setSavedSuccess(true);
      if (onSaveToCreations) onSaveToCreations(item);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error('Error saving video creation:', err);
    }
  };

  const handleCopyVideoUrl = () => {
    if (currentJob?.videoUrl) {
      navigator.clipboard.writeText(currentJob.videoUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const toggleVideoPlayback = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div id="video-creator-tool" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Column: Form & Configuration */}
      <div className="lg:col-span-6 space-y-6">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md">
          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg shadow-purple-500/20">
              <VideoIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                AI Video Studio
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-400 font-semibold border border-purple-500/30">
                  Veo & Storyboard Engine
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Text-to-Video, Script-to-Scene synthesis with multi-camera motion & direct video streaming.
              </p>
            </div>
          </div>

          {/* Creation Mode Tabs */}
          <div className="grid grid-cols-3 gap-2 p-1 bg-slate-950/80 rounded-xl border border-slate-800 mb-5">
            {VIDEO_MODES.map((m) => {
              const isSelected = mode === m.id;
              return (
                <button
                  key={m.id}
                  id={`vid-mode-${m.id}`}
                  onClick={() => setMode(m.id)}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold transition-all text-center ${
                    isSelected
                      ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>

          {/* Preset Prompts */}
          <div className="mb-4">
            <div className="flex items-center gap-1.5 text-xs text-purple-400 font-medium mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Cinematic Video Presets:</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PRESET_VIDEO_PROMPTS.map((p, idx) => (
                <button
                  key={idx}
                  id={`vid-preset-${idx}`}
                  onClick={() => setPrompt(p)}
                  className="text-left text-xs bg-slate-800/80 hover:bg-slate-750 text-slate-300 hover:text-white px-2.5 py-1 rounded-lg border border-slate-700/60 hover:border-purple-500/40 transition-all line-clamp-1 max-w-full"
                >
                  🎬 {p}
                </button>
              ))}
            </div>
          </div>

          {/* Prompt / Topic Input */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
              {mode === 'script-to-video' ? 'Script Title / Concept' : 'Video Prompt & Visual Directives'}{' '}
              <span className="text-purple-400">*</span>
            </label>
            <textarea
              id="vid-prompt-input"
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. Ultra high definition 4K cinematic tracking shot through a high-tech news command center in Hyderabad with glowing holographic news feeds..."
              className="w-full bg-slate-950/90 border border-slate-700/80 focus:border-purple-500 rounded-xl p-3.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-purple-500/50 transition-all resize-none shadow-inner"
            />
          </div>

          {/* Optional Script Input when in Script-to-Video mode */}
          {mode === 'script-to-video' && (
            <div className="mt-4 space-y-2">
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Full Voiceover Script (Optional - AI will structure into scenes)
              </label>
              <textarea
                id="vid-script-input"
                rows={3}
                value={script}
                onChange={(e) => setScript(e.target.value)}
                placeholder="Paste or write your full narration script here..."
                className="w-full bg-slate-950/90 border border-slate-700/80 focus:border-purple-500 rounded-xl p-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none resize-none"
              />
            </div>
          )}

          {/* Aspect Ratio & Duration */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Aspect Ratio
              </label>
              <select
                id="vid-aspect-select"
                value={aspectRatio}
                onChange={(e) => setAspectRatio(e.target.value as VideoAspectRatio)}
                className="w-full bg-slate-950/90 border border-slate-700/80 focus:border-purple-500 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
              >
                {ASPECT_OPTIONS.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center justify-between">
                <span>Duration</span>
                <span className="text-purple-400 font-mono">{durationSeconds} Seconds</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[5, 10, 15].map((sec) => (
                  <button
                    key={sec}
                    id={`vid-dur-${sec}`}
                    onClick={() => setDurationSeconds(sec)}
                    className={`py-2 rounded-xl border text-xs font-bold transition-all ${
                      durationSeconds === sec
                        ? 'bg-purple-600/20 border-purple-500 text-purple-300'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {sec}s
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Style Selector */}
          <div className="mt-5">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Visual Style & Cinema Preset
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {VIDEO_STYLES.map((s) => {
                const isSelected = style === s.id;
                return (
                  <button
                    key={s.id}
                    id={`vid-style-${s.id}`}
                    onClick={() => setStyle(s.id)}
                    className={`text-left p-2 rounded-xl border text-xs transition-all ${
                      isSelected
                        ? 'bg-purple-600/20 border-purple-500 text-white font-semibold shadow-sm'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="truncate">{s.label}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-3 bg-red-950/40 border border-red-800/60 rounded-xl flex items-start gap-2.5 text-xs text-red-300">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Generate Button */}
          <div className="mt-6">
            <button
              id="vid-generate-submit-btn"
              onClick={handleGenerate}
              disabled={isGenerating || !prompt.trim()}
              className="w-full bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-purple-600/25 flex items-center justify-center gap-2.5 transition-all text-sm uppercase tracking-wider"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>Synthesizing Storyboard & Video Stream...</span>
                </>
              ) : (
                <>
                  <Film className="w-4 h-4 text-white" />
                  <span>Generate AI Video</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Right Column: Video Player, Generated Link & Scene Directives */}
      <div className="lg:col-span-6">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md min-h-[580px] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Film className="w-4 h-4 text-purple-400" />
                  Video Output & Cinema Stream
                </h3>
              </div>
              {currentJob && (
                <div className="flex items-center gap-1.5">
                  <button
                    id="vid-tab-player-btn"
                    onClick={() => setActiveDisplayTab('player')}
                    className={`text-[11px] px-2.5 py-1 rounded font-semibold transition-all ${
                      activeDisplayTab === 'player'
                        ? 'bg-purple-600 text-white'
                        : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Video Player
                  </button>
                  <button
                    id="vid-tab-storyboard-btn"
                    onClick={() => setActiveDisplayTab('storyboard')}
                    className={`text-[11px] px-2.5 py-1 rounded font-semibold transition-all ${
                      activeDisplayTab === 'storyboard'
                        ? 'bg-purple-600 text-white'
                        : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Storyboard ({currentJob.storyboard?.length || 3})
                  </button>
                </div>
              )}
            </div>

            {/* Video Main Stage */}
            {isGenerating ? (
              <div className="w-full aspect-video bg-slate-950/80 rounded-xl border border-slate-800 flex flex-col items-center justify-center p-8 text-center space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-2 border-purple-500/20 border-t-purple-500 animate-spin" />
                  <Film className="w-6 h-6 text-purple-400 absolute inset-0 m-auto animate-pulse" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Rendering Cinematic Sequence</h4>
                  <p className="text-xs text-slate-400 mt-1 max-w-sm">
                    Synthesizing camera paths, scene lighting, neural keyframes, and video stream...
                  </p>
                </div>
              </div>
            ) : currentJob ? (
              <div className="space-y-5">
                {/* Mode 1: Video Player Stage */}
                {activeDisplayTab === 'player' ? (
                  <div className="space-y-4">
                    <div className="relative group bg-slate-950 rounded-xl overflow-hidden border border-slate-800 shadow-2xl">
                      {currentJob.videoUrl && currentJob.videoUrl.endsWith('.mp4') ? (
                        <video
                          ref={videoRef}
                          src={currentJob.videoUrl}
                          poster={currentJob.previewImageUrl}
                          controls
                          playsInline
                          loop
                          className="w-full max-h-[340px] object-cover bg-black"
                          onPlay={() => setIsPlaying(true)}
                          onPause={() => setIsPlaying(false)}
                        />
                      ) : (
                        <div className="relative">
                          <img
                            src={currentJob.previewImageUrl}
                            alt={currentJob.prompt}
                            className="w-full max-h-[320px] object-cover"
                          />
                          {/* Play Button Overlay */}
                          <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px] flex items-center justify-center">
                            <button
                              id="vid-play-toggle-btn"
                              onClick={toggleVideoPlayback}
                              className="w-14 h-14 rounded-full bg-purple-600/90 hover:bg-purple-500 text-white flex items-center justify-center shadow-lg shadow-purple-600/40 transition-transform transform hover:scale-110"
                            >
                              {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 ml-1 fill-current" />}
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Timeline Badge */}
                      <div className="absolute top-3 right-3 flex items-center gap-2">
                        <span className="text-[10px] px-2 py-0.5 bg-slate-950/85 backdrop-blur-md text-emerald-400 font-mono rounded border border-emerald-500/30 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          HD Stream Ready
                        </span>
                      </div>
                    </div>

                    {/* Generated Video Link & Stream Details Card */}
                    <div className="bg-slate-950/90 border border-purple-500/30 rounded-xl p-3.5 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                          <ExternalLink className="w-3.5 h-3.5 text-purple-400" />
                          Generated Video Stream Link
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            id="vid-copy-link-btn"
                            onClick={handleCopyVideoUrl}
                            className="text-xs text-purple-300 hover:text-purple-100 flex items-center gap-1 px-2 py-1 rounded bg-purple-950/60 border border-purple-800/60 transition-all"
                          >
                            {copiedLink ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                            {copiedLink ? 'Copied Link' : 'Copy Link'}
                          </button>
                          <a
                            href={currentJob.videoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-slate-300 hover:text-white flex items-center gap-1 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 transition-all"
                          >
                            Open <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                      <div className="text-[11px] font-mono text-slate-400 bg-slate-900/90 p-2 rounded-lg border border-slate-800 truncate select-all">
                        {currentJob.videoUrl}
                      </div>
                      <div className="flex flex-wrap items-center justify-between text-[11px] text-slate-400 pt-1">
                        <span>Duration: <strong className="text-slate-200">{currentJob.durationSeconds}s</strong></span>
                        <span>Aspect: <strong className="text-slate-200">{currentJob.aspectRatio}</strong></span>
                        <span>Style: <strong className="text-purple-300">{currentJob.style}</strong></span>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Mode 2: Multi-Scene Storyboard Directives */
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-purple-400" />
                        Multi-Scene Director Directives
                      </h4>
                      <div className="flex gap-1">
                        {(currentJob.storyboard || []).map((_, idx) => (
                          <button
                            key={idx}
                            id={`vid-scene-tab-${idx}`}
                            onClick={() => setActiveSceneTab(idx)}
                            className={`px-2.5 py-1 rounded text-xs font-semibold transition-all ${
                              activeSceneTab === idx
                                ? 'bg-purple-600 text-white'
                                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            Scene {idx + 1}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Active Scene Detail Box */}
                    {(() => {
                      const scenes = currentJob.storyboard && currentJob.storyboard.length > 0
                        ? currentJob.storyboard
                        : [];
                      const activeScene = scenes[activeSceneTab] || scenes[0];
                      if (!activeScene) return null;
                      return (
                        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-2.5 text-xs text-slate-300">
                          <div className="flex items-center justify-between text-slate-400 border-b border-slate-800/80 pb-2">
                            <span className="font-bold text-white text-sm">
                              Scene {activeScene.sceneNumber}: {activeScene.title}
                            </span>
                            <span className="text-purple-400 font-mono">{activeScene.durationSeconds}s</span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
                            <div className="flex items-start gap-2 bg-slate-900/60 p-2 rounded-lg border border-slate-800">
                              <Camera className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                              <div>
                                <span className="text-slate-400 block font-semibold">Camera Motion:</span>
                                <span className="text-slate-200">{activeScene.cameraMotion}</span>
                              </div>
                            </div>
                            <div className="flex items-start gap-2 bg-slate-900/60 p-2 rounded-lg border border-slate-800">
                              <Sliders className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                              <div>
                                <span className="text-slate-400 block font-semibold">Lighting & Atmosphere:</span>
                                <span className="text-slate-200">{activeScene.lighting}</span>
                              </div>
                            </div>
                          </div>

                          <div className="bg-slate-900/40 p-2.5 rounded-lg border border-slate-800/60 text-slate-300">
                            <span className="text-slate-400 block font-semibold mb-1">Visual Action:</span>
                            <p className="text-slate-200 leading-relaxed">{activeScene.visualDescription}</p>
                          </div>

                          {activeScene.narration && (
                            <div className="bg-purple-950/20 p-2.5 rounded-lg border border-purple-900/30 text-purple-200">
                              <span className="text-purple-400 block font-semibold mb-0.5 flex items-center gap-1">
                                <Music className="w-3 h-3" /> Narration Voiceover:
                              </span>
                              <p className="italic">"{activeScene.narration}"</p>
                            </div>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                )}
              </div>
            ) : (
              <div className="w-full aspect-video bg-slate-950/40 rounded-xl border border-dashed border-slate-800 flex flex-col items-center justify-center p-8 text-center space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center text-slate-600 border border-slate-800">
                  <Film className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-slate-300">No Video Project Initiated</h4>
                  <p className="text-xs text-slate-500 max-w-xs">
                    Choose a mode, type your video prompt, select duration and cinema style, then click generate.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Action Toolbar */}
          {currentJob && (
            <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <button
                id="vid-regenerate-btn"
                onClick={handleGenerate}
                disabled={isGenerating}
                className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white rounded-xl text-xs font-semibold border border-slate-700 transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5 text-purple-400" />
                Regenerate Video
              </button>

              <div className="flex items-center gap-2">
                <button
                  id="vid-save-creations-btn"
                  onClick={handleSaveToCreations}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    savedSuccess
                      ? 'bg-emerald-950/60 border-emerald-600 text-emerald-300'
                      : 'bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white border-slate-700'
                  }`}
                >
                  {savedSuccess ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <BookmarkPlus className="w-3.5 h-3.5 text-purple-400" />}
                  {savedSuccess ? 'Saved to Creations' : 'Save Project'}
                </button>

                {currentJob.videoUrl && (
                  <a
                    id="vid-download-mp4-btn"
                    href={currentJob.videoUrl}
                    download={`wantiva-video-${Date.now()}.mp4`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-purple-300 rounded-xl text-xs font-bold border border-slate-700 transition-all"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download MP4
                  </a>
                )}

                <button
                  id="vid-export-script-btn"
                  onClick={() => {
                    const blob = new Blob([currentJob.fullScript || JSON.stringify(currentJob.storyboard, null, 2)], { type: 'text/markdown' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `wantiva-video-storyboard-${Date.now()}.md`;
                    a.click();
                  }}
                  className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-bold shadow-md shadow-purple-600/20 transition-all"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Export Storyboard
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
