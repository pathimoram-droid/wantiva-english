/**
 * WANTIVA AI Creation Studio Types
 * Complete TypeScript definitions for all 7 AI Creation Tools and Saved Projects
 */

export type AIStudioToolType =
  | 'image-generator'
  | 'video-creator'
  | 'writer'
  | 'voice-tts'
  | 'thumbnail-maker'
  | 'social-creator'
  | 'my-creations';

// ==========================================
// 1. AI IMAGE GENERATOR
// ==========================================
export type ImageStyle =
  | 'photorealistic'
  | 'cinematic-news'
  | 'digital-art'
  | '3d-render'
  | 'anime'
  | 'minimalist-vector'
  | 'vintage-editorial';

export type ImageAspectRatio = '1:1' | '16:9' | '9:16' | '4:5' | '4:3';

export interface GenerateImageRequest {
  prompt: string;
  style: ImageStyle;
  aspectRatio: ImageAspectRatio;
  negativePrompt?: string;
  seed?: number;
  quality?: 'standard' | 'high';
  referenceImageBase64?: string;
}

export interface GeneratedImageResult {
  id: string;
  prompt: string;
  originalPrompt: string;
  imageUrl: string;
  aspectRatio: ImageAspectRatio;
  style: ImageStyle;
  createdAt: string;
  modelUsed: string;
  metadata?: {
    refinedPrompt?: string;
    width?: number;
    height?: number;
    seed?: number;
    colorPalette?: string[];
  };
}

// ==========================================
// 2. AI VIDEO CREATOR
// ==========================================
export type VideoMode = 'text-to-video' | 'image-to-video' | 'script-to-video';
export type VideoAspectRatio = '16:9' | '9:16' | '1:1';
export type VideoStyle =
  | 'cinematic-movie'
  | 'news-broadcast'
  | 'documentary'
  | 'drone-aerial'
  | 'motion-graphics'
  | 'hyper-real-4k';

export interface StoryboardScene {
  sceneNumber: number;
  title: string;
  visualDescription: string;
  narration: string;
  durationSeconds: number;
  cameraMotion: string;
  lighting: string;
  soundEffects?: string;
}

export interface GenerateVideoRequest {
  prompt: string;
  script?: string;
  mode: VideoMode;
  style: VideoStyle;
  aspectRatio: VideoAspectRatio;
  durationSeconds: number;
  referenceImageBase64?: string;
}

export interface VideoGenerationJob {
  jobId: string;
  operationName?: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progressPercent: number;
  statusMessage: string;
  videoUrl?: string;
  previewImageUrl?: string;
  prompt: string;
  mode: VideoMode;
  style: VideoStyle;
  aspectRatio: VideoAspectRatio;
  durationSeconds: number;
  storyboard?: StoryboardScene[];
  fullScript?: string;
  createdAt: string;
  updatedAt: string;
  error?: string;
}

// ==========================================
// 3. AI WRITER & SCRIPTS
// ==========================================
export type WriterContentType =
  | 'investigative-article'
  | 'breaking-bulletin'
  | 'youtube-script'
  | 'tv-broadcast-anchor'
  | 'editorial-opinion'
  | 'social-thread'
  | 'press-release';

export type WriterLanguage = 'en' | 'te' | 'hi';
export type WriterTone =
  | 'journalistic-objective'
  | 'authoritative-analyst'
  | 'engaging-creator'
  | 'dramatic-breaking'
  | 'academic-in-depth';

export interface GenerateTextRequest {
  topic: string;
  contentType: WriterContentType;
  language: WriterLanguage;
  tone: WriterTone;
  targetWordCount: number;
  customInstructions?: string;
  includeKeyTakeaways?: boolean;
  includeSeoKeywords?: boolean;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface GeneratedTextResult {
  id: string;
  topic: string;
  title: string;
  headline: string;
  metaDescription: string;
  wordCount: number;
  readingTimeMinutes: number;
  contentType: WriterContentType;
  language: WriterLanguage;
  tone: WriterTone;
  sections: ArticleSection[];
  keyTakeaways: string[];
  suggestedTags: string[];
  seoKeywords: string[];
  sourcesOrAngles: string[];
  fullMarkdown: string;
  createdAt: string;
}

// ==========================================
// 4. AI VOICE & TEXT-TO-SPEECH
// ==========================================
export type VoiceOption = 'Kore' | 'Puck' | 'Charon' | 'Fenrir' | 'Zephyr';
export type VoiceEmotion = 'neutral-news' | 'urgent-breaking' | 'energetic' | 'deep-narrative' | 'calm-explanatory';

export interface GenerateVoiceRequest {
  text: string;
  language: 'en' | 'te' | 'hi';
  voiceName: VoiceOption;
  speed: number;
  emotion: VoiceEmotion;
  pitch?: number;
}

export interface VoiceCue {
  timeSec: number;
  text: string;
}

export interface GeneratedVoiceResult {
  id: string;
  text: string;
  audioUrl: string;
  audioBase64?: string;
  durationSeconds: number;
  wordCount: number;
  voiceName: VoiceOption;
  language: string;
  emotion: VoiceEmotion;
  phoneticTranscript?: string;
  cues: VoiceCue[];
  createdAt: string;
}

// ==========================================
// 5. AI THUMBNAIL GENERATOR
// ==========================================
export type ThumbnailStyle =
  | 'high-contrast-bold'
  | 'breaking-news-alert'
  | 'minimal-modern'
  | 'click-magnet-glow'
  | 'cinematic-editorial';

export type ThumbnailPlatform = 'youtube-16-9' | 'instagram-1-1' | 'reels-9-16' | 'news-header';

export interface GenerateThumbnailRequest {
  videoTitle: string;
  topic: string;
  platform: ThumbnailPlatform;
  style: ThumbnailStyle;
  primaryBadgeText?: string;
  focalSubject?: string;
  accentColor?: string;
  customHeadline?: string;
}

export interface ThumbnailLayoutConfig {
  headline: string;
  subHeadline: string;
  badgeText: string;
  badgePosition: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  subjectPlacement: 'left' | 'right' | 'center';
  colorPalette: string[];
  overlayGradient: string;
}

export interface GeneratedThumbnailResult {
  id: string;
  videoTitle: string;
  thumbnailImageUrl: string;
  svgDataUrl?: string;
  titleVariants: string[];
  ctrScoreEstimated: number;
  layout: ThumbnailLayoutConfig;
  createdAt: string;
}

// ==========================================
// 6. AI SOCIAL MEDIA CREATOR
// ==========================================
export type SocialPlatform = 'youtube' | 'instagram' | 'twitter' | 'facebook' | 'linkedin';

export interface GenerateSocialRequest {
  topicOrArticle: string;
  platforms: SocialPlatform[];
  targetAudience: string;
  language: 'en' | 'te' | 'hi';
  includeHashtags: boolean;
  callToAction?: string;
}

export interface YouTubeSocialPack {
  titleOptions: string[];
  description: string;
  chapters: string[];
  tags: string[];
  pinnedComment: string;
}

export interface InstagramSocialPack {
  reelScript: string;
  caption: string;
  hashtags: string[];
  storyPollPrompt: string;
}

export interface TwitterSocialPack {
  thread: string[];
  hookTweet: string;
  ctaTweet: string;
}

export interface FacebookSocialPack {
  postText: string;
  discussionQuestion: string;
}

export interface LinkedInSocialPack {
  executiveSummary: string;
  industryTakeaways: string[];
  discussionPrompt: string;
  hashtags: string[];
}

export interface GeneratedSocialResult {
  id: string;
  topic: string;
  language: string;
  createdAt: string;
  packs: {
    youtube?: YouTubeSocialPack;
    instagram?: InstagramSocialPack;
    twitter?: TwitterSocialPack;
    facebook?: FacebookSocialPack;
    linkedin?: LinkedInSocialPack;
  };
}

// ==========================================
// 7. MY CREATIONS / SAVED PROJECTS
// ==========================================
export interface StudioCreationItem {
  id: string;
  type: AIStudioToolType;
  title: string;
  summary: string;
  previewUrl?: string;
  tags: string[];
  isPinned?: boolean;
  createdAt: string;
  updatedAt: string;
  data: 
    | { type: 'image'; result: GeneratedImageResult }
    | { type: 'video'; result: VideoGenerationJob }
    | { type: 'writer'; result: GeneratedTextResult }
    | { type: 'voice'; result: GeneratedVoiceResult }
    | { type: 'thumbnail'; result: GeneratedThumbnailResult }
    | { type: 'social'; result: GeneratedSocialResult };
}
