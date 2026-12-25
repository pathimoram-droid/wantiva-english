/**
 * Client-Side AI Studio API Bridge
 * Direct communication with secure server-side AI Studio endpoints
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

export async function fetchStudioHealth(): Promise<{
  success: boolean;
  geminiConfigured: boolean;
  availableTools: string[];
  models: Record<string, string>;
  version: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/health`);
    if (!res.ok) throw new Error('Health check failed');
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

// 1. Image Generator
export async function generateStudioImage(req: GenerateImageRequest): Promise<GeneratedImageResult> {
  const res = await fetch(`${API_BASE}/image/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req)
  });
  const json = await res.json();
  if (!json.success) {
    throw new Error(json.error || 'Image generation failed');
  }
  return json.data;
}

// 2. Video Creator
export async function startStudioVideo(req: GenerateVideoRequest): Promise<VideoGenerationJob> {
  const res = await fetch(`${API_BASE}/video/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req)
  });
  const json = await res.json();
  if (!json.success) {
    throw new Error(json.error || 'Video generation failed');
  }
  return json.data;
}

export async function pollStudioVideoStatus(jobId: string, operationName?: string): Promise<VideoGenerationJob> {
  const url = operationName
    ? `${API_BASE}/video/status/${jobId}?operationName=${encodeURIComponent(operationName)}`
    : `${API_BASE}/video/status/${jobId}`;
  const res = await fetch(url);
  const json = await res.json();
  if (!json.success) {
    throw new Error(json.error || 'Failed to fetch video job status');
  }
  return json.data;
}

// 3. AI Writer
export async function generateStudioText(req: GenerateTextRequest): Promise<GeneratedTextResult> {
  const res = await fetch(`${API_BASE}/writer/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req)
  });
  const json = await res.json();
  if (!json.success) {
    throw new Error(json.error || 'Writer generation failed');
  }
  return json.data;
}

// 4. Voice / TTS
export async function generateStudioVoice(req: GenerateVoiceRequest): Promise<GeneratedVoiceResult> {
  const res = await fetch(`${API_BASE}/voice/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req)
  });
  const json = await res.json();
  if (!json.success) {
    throw new Error(json.error || 'Voice synthesis failed');
  }
  return json.data;
}

// 5. Thumbnail Generator
export async function generateStudioThumbnail(req: GenerateThumbnailRequest): Promise<GeneratedThumbnailResult> {
  const res = await fetch(`${API_BASE}/thumbnail/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req)
  });
  const json = await res.json();
  if (!json.success) {
    throw new Error(json.error || 'Thumbnail generation failed');
  }
  return json.data;
}

// 6. Social Media Creator
export async function generateStudioSocial(req: GenerateSocialRequest): Promise<GeneratedSocialResult> {
  const res = await fetch(`${API_BASE}/social/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req)
  });
  const json = await res.json();
  if (!json.success) {
    throw new Error(json.error || 'Social campaign generation failed');
  }
  return json.data;
}

// 7. My Creations Store
export async function fetchStudioCreations(): Promise<StudioCreationItem[]> {
  const res = await fetch(`${API_BASE}/creations`);
  const json = await res.json();
  if (!json.success) {
    throw new Error(json.error || 'Failed to fetch saved creations');
  }
  return json.data || [];
}

export async function saveStudioCreation(item: StudioCreationItem): Promise<StudioCreationItem> {
  const res = await fetch(`${API_BASE}/creations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item)
  });
  const json = await res.json();
  if (!json.success) {
    throw new Error(json.error || 'Failed to save creation');
  }
  return json.data;
}

export async function deleteStudioCreation(id: string): Promise<boolean> {
  const res = await fetch(`${API_BASE}/creations/${id}`, {
    method: 'DELETE'
  });
  const json = await res.json();
  return Boolean(json.success && json.deleted);
}
