import { Platform } from './types.ts';

export const PLATFORM_DIMENSIONS: Record<Platform, { width: number; height: number; aspectRatio: string }> = {
  [Platform.YouTube]: { width: 1280, height: 720, aspectRatio: '16:9' },
  [Platform.Instagram]: { width: 1080, height: 1080, aspectRatio: '1:1' },
  [Platform.Facebook]: { width: 1200, height: 630, aspectRatio: '16:9' },
};