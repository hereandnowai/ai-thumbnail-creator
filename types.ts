export enum Platform {
  YouTube = 'YouTube',
  Instagram = 'Instagram Post',
  Facebook = 'Facebook Post',
}

export interface ThumbnailOptions {
  title: string;
  mood: string;
  platform: Platform;
  customImage?: string | null; // base64 encoded image
}

export interface DesignSuggestions {
  titles: string[];
  colors: string[];
}
