/**
 * WANTIVA AI Service
 * Unified client-side service for all AI generation and intelligence features
 */

import {
  GenerateImageRequest,
  GeneratedImageResult,
  GenerateVideoRequest,
  VideoGenerationJob,
  GenerateTextRequest,
  GeneratedTextResult,
  GenerateVoiceRequest,
  GeneratedVoiceResult,
  GenerateThumbnailRequest,
  GeneratedThumbnailResult,
  GenerateSocialRequest,
  GeneratedSocialResult,
  StudioCreationItem
} from '../types/aiStudio';

const API_BASE = '/api/studio';

/**
 * Health check and configuration discovery for AI Studio models
 */
export async function getAIStudioStatus(): Promise<{
  success: boolean;
  geminiConfigured: boolean;
  availableTools: string[];
  models: Record<string, string>;
  version: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/health`);
    if (!res.ok) throw new Error('AI Studio health probe failed');
    return await res.json();
  } catch (err) {
    return {
      success: false,
      geminiConfigured: false,
      availableTools: [],
      models: {},
      version: 'offline'
    };
  }
}

/**
 * 1. AI Image Generation
 * Server-side backed Gemini model image synthesis with style, aspect ratio & prompt enhancement
 */
export async function generateAIImage(req: GenerateImageRequest): Promise<GeneratedImageResult> {
  const res = await fetch(`${API_BASE}/image/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req)
  });

  const json = await res.json();
  if (!res.ok || !json.success) {
    throw new Error(json.error || 'Failed to generate image with AI model');
  }

  return json.data;
}

/**
 * 2. AI Video Storyboard & Generation
 */
export async function generateAIVideo(req: GenerateVideoRequest): Promise<VideoGenerationJob> {
  const res = await fetch(`${API_BASE}/video/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req)
  });

  const json = await res.json();
  if (!res.ok || !json.success) {
    throw new Error(json.error || 'Failed to start AI video generation');
  }

  return json.data;
}

/**
 * 2.1 Video Job Status Polling
 */
export async function getAIVideoStatus(jobId: string, operationName?: string): Promise<VideoGenerationJob> {
  const url = operationName
    ? `${API_BASE}/video/status/${jobId}?operationName=${encodeURIComponent(operationName)}`
    : `${API_BASE}/video/status/${jobId}`;

  const res = await fetch(url);
  const json = await res.json();
  if (!res.ok || !json.success) {
    throw new Error(json.error || 'Failed to check video status');
  }

  return json.data;
}

/**
 * 2.2 Continuous Polling Helper until job completes or fails
 */
export async function pollAIVideoUntilComplete(
  jobId: string,
  operationName?: string,
  onProgress?: (job: VideoGenerationJob) => void,
  maxAttempts: number = 30,
  intervalMs: number = 2500
): Promise<VideoGenerationJob> {
  let attempts = 0;
  while (attempts < maxAttempts) {
    const job = await getAIVideoStatus(jobId, operationName);
    if (onProgress) onProgress(job);

    if (job.status === 'completed') {
      return job;
    }
    if (job.status === 'failed') {
      throw new Error(job.error || 'Video generation failed.');
    }

    await new Promise((resolve) => setTimeout(resolve, intervalMs));
    attempts++;
  }

  // Return last known state if reached max attempts
  return await getAIVideoStatus(jobId, operationName);
}

/**
 * 3. AI Text & Journalistic Article / Script Writer
 */
export async function generateAIText(req: GenerateTextRequest): Promise<GeneratedTextResult> {
  const res = await fetch(`${API_BASE}/writer/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req)
  });

  const json = await res.json();
  if (!res.ok || !json.success) {
    throw new Error(json.error || 'Failed to generate editorial content');
  }

  return json.data;
}

/**
 * 4. AI Voice & Speech Synthesis
 */
export async function generateAIVoice(req: GenerateVoiceRequest): Promise<GeneratedVoiceResult> {
  const res = await fetch(`${API_BASE}/voice/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req)
  });

  const json = await res.json();
  if (!res.ok || !json.success) {
    throw new Error(json.error || 'Failed to synthesize audio');
  }

  return json.data;
}

/**
 * 5. AI Thumbnail Layout Synthesizer
 */
export async function generateAIThumbnail(req: GenerateThumbnailRequest): Promise<GeneratedThumbnailResult> {
  const res = await fetch(`${API_BASE}/thumbnail/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req)
  });

  const json = await res.json();
  if (!res.ok || !json.success) {
    throw new Error(json.error || 'Failed to create AI thumbnail');
  }

  return json.data;
}

/**
 * 6. AI Social Media Campaign Pack
 */
export async function generateAISocial(req: GenerateSocialRequest): Promise<GeneratedSocialResult> {
  const res = await fetch(`${API_BASE}/social/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req)
  });

  const json = await res.json();
  if (!res.ok || !json.success) {
    throw new Error(json.error || 'Failed to generate social pack');
  }

  return json.data;
}

/**
 * 7. Saved Projects & Creations
 */
export async function getSavedCreations(): Promise<StudioCreationItem[]> {
  const res = await fetch(`${API_BASE}/creations`);
  const json = await res.json();
  if (!res.ok || !json.success) {
    throw new Error(json.error || 'Failed to load creations');
  }
  return json.data || [];
}

export async function saveCreationToStore(item: StudioCreationItem): Promise<StudioCreationItem> {
  const res = await fetch(`${API_BASE}/creations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item)
  });
  const json = await res.json();
  if (!res.ok || !json.success) {
    throw new Error(json.error || 'Failed to save project');
  }
  return json.data;
}

export async function deleteCreationFromStore(id: string): Promise<boolean> {
  const res = await fetch(`${API_BASE}/creations/${id}`, {
    method: 'DELETE'
  });
  const json = await res.json();
  return Boolean(json.success && json.deleted);
}

// Aliases for seamless backward compatibility
export const startStudioVideo = generateAIVideo;
export const pollStudioVideoStatus = getAIVideoStatus;
export const generateStudioVideo = generateAIVideo;
export const fetchStudioCreations = getSavedCreations;
export const saveStudioCreation = saveCreationToStore;
export const deleteStudioCreation = deleteCreationFromStore;

