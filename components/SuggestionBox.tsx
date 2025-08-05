import React from 'react';
import { DesignSuggestions } from '../types.ts';
import { LightBulbIcon } from './icons.tsx';

interface SuggestionBoxProps {
  suggestions: DesignSuggestions | null;
  onTitleSelect: (title: string) => void;
  isLoading: boolean;
}

const SuggestionSkeleton: React.FC = () => (
  <div className="animate-pulse">
    <div className="h-4 bg-brand-gray-600 rounded w-3/4 mb-4"></div>
    <div className="space-y-2">
      <div className="h-3 bg-brand-gray-700 rounded w-full"></div>
      <div className="h-3 bg-brand-gray-700 rounded w-5/6"></div>
      <div className="h-3 bg-brand-gray-700 rounded w-full"></div>
    </div>
    <div className="h-4 bg-brand-gray-600 rounded w-1/2 mt-6 mb-4"></div>
    <div className="flex space-x-2">
      <div className="w-8 h-8 rounded-full bg-brand-gray-700"></div>
      <div className="w-8 h-8 rounded-full bg-brand-gray-700"></div>
      <div className="w-8 h-8 rounded-full bg-brand-gray-700"></div>
      <div className="w-8 h-8 rounded-full bg-brand-gray-700"></div>
      <div className="w-8 h-8 rounded-full bg-brand-gray-700"></div>
    </div>
  </div>
);

export const SuggestionBox: React.FC<SuggestionBoxProps> = ({ suggestions, onTitleSelect, isLoading }) => {
  const hasSuggestions = suggestions && (suggestions.titles.length > 0 || suggestions.colors.length > 0);

  return (
    <div className="bg-brand-gray-800 p-6 rounded-lg mt-6 shadow-2xl">
      <h3 className="text-xl font-bold text-white flex items-center mb-4">
        <LightBulbIcon className="w-6 h-6 mr-2 text-brand-primary" />
        AI Suggestions
      </h3>
      {isLoading ? (
        <SuggestionSkeleton />
      ) : hasSuggestions ? (
        <div>
          <div>
            <h4 className="text-md font-semibold text-brand-gray-300 mb-2">Title Ideas</h4>
            <ul className="space-y-2">
              {suggestions.titles.map((title, index) => (
                <li key={index}>
                  <button
                    onClick={() => onTitleSelect(title)}
                    className="w-full text-left text-sm text-brand-gray-200 hover:text-white bg-brand-gray-700 hover:bg-brand-gray-600 p-2 rounded-md transition-colors"
                  >
                    {title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6">
            <h4 className="text-md font-semibold text-brand-gray-300 mb-3">Color Palette</h4>
            <div className="flex space-x-2">
              {suggestions.colors.map((color, index) => (
                <div key={index} className="w-8 h-8 rounded-full border-2 border-brand-gray-600 shadow-md" style={{ backgroundColor: color }} title={color}></div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <p className="text-brand-gray-400 text-sm">Generate a thumbnail to see AI-powered suggestions here.</p>
      )}
    </div>
  );
};