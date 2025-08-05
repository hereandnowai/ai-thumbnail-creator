import React from 'react';
import { Platform } from '../types.ts';
import { PLATFORM_DIMENSIONS } from '../constants.ts';
import { DownloadIcon, SparklesIcon } from './icons.tsx';

interface PreviewAreaProps {
  platform: Platform;
  generatedImage: string | null;
  isLoading: boolean;
  error: string | null;
}

const SkeletonLoader: React.FC<{ aspectRatio: string }> = ({ aspectRatio }) => (
    <div className="w-full bg-brand-gray-700 rounded-lg animate-pulse" style={{ aspectRatio }}>
        <div className="flex items-center justify-center h-full">
            <SparklesIcon className="w-16 h-16 text-brand-gray-600" />
        </div>
    </div>
);


export const PreviewArea: React.FC<PreviewAreaProps> = ({ platform, generatedImage, isLoading, error }) => {
  const { aspectRatio, width, height } = PLATFORM_DIMENSIONS[platform];
  const containerClass = "relative w-full mx-auto bg-brand-gray-900 rounded-xl shadow-2xl p-4 border border-brand-gray-700";
  
  const platformMockup = {
      [Platform.YouTube]: {
          outer: `max-w-3xl ${containerClass}`,
          inner: 'bg-black rounded-lg overflow-hidden',
          footer: (
              <div className="flex items-start space-x-3 p-3 bg-brand-gray-800 rounded-b-xl">
                  <div className="w-10 h-10 bg-brand-gray-600 rounded-full flex-shrink-0"></div>
                  <div className="flex-1 space-y-2">
                      <div className="h-4 bg-brand-gray-600 rounded w-3/4"></div>
                      <div className="h-3 bg-brand-gray-700 rounded w-1/2"></div>
                  </div>
              </div>
          )
      },
      [Platform.Instagram]: {
          outer: `max-w-md ${containerClass}`,
          inner: 'bg-black rounded-lg overflow-hidden',
          footer: null
      },
      [Platform.Facebook]: {
          outer: `max-w-xl ${containerClass}`,
          inner: 'bg-black rounded-lg overflow-hidden',
          footer: null
      }
  }

  const currentMockup = platformMockup[platform];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 lg:p-10">
      <div className={currentMockup.outer}>
        <div className={currentMockup.inner}>
            <div className="relative w-full" style={{ aspectRatio }}>
                {isLoading && <SkeletonLoader aspectRatio={aspectRatio} />}
                {!isLoading && !generatedImage && !error && (
                    <div className="flex flex-col items-center justify-center h-full bg-brand-gray-800 text-brand-gray-500 text-center p-4 rounded-lg">
                        <SparklesIcon className="w-12 h-12 mb-4" />
                        <h3 className="font-bold text-lg text-brand-gray-300">Your AI Thumbnail Will Appear Here</h3>
                        <p className="text-sm">Fill out the details and click generate!</p>
                    </div>
                )}
                {error && !isLoading && (
                    <div className="flex flex-col items-center justify-center h-full bg-red-900/20 text-red-400 border-2 border-dashed border-red-500 rounded-lg p-4">
                        <h3 className="font-bold text-lg">Generation Failed</h3>
                        <p className="text-sm text-center">{error}</p>
                    </div>
                )}
                {generatedImage && !isLoading && (
                    <img src={generatedImage} alt="Generated Thumbnail" className="w-full h-full object-cover" />
                )}
            </div>
        </div>
        {currentMockup.footer}
      </div>

      {generatedImage && !isLoading && (
        <a
          href={generatedImage}
          download={`thumbnail-${platform.replace(' ', '-')}-${Date.now()}.jpg`}
          className="mt-8 flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105"
        >
          <DownloadIcon className="w-5 h-5 mr-2" />
          Download ({width}x{height})
        </a>
      )}
    </div>
  );
};