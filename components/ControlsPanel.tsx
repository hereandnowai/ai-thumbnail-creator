import React from 'react';
import { Platform, ThumbnailOptions } from '../types.ts';
import { UploadIcon, SparklesIcon } from './icons.tsx';

interface ControlsPanelProps {
  options: ThumbnailOptions;
  setOptions: React.Dispatch<React.SetStateAction<ThumbnailOptions>>;
  onGenerate: () => void;
  isLoading: boolean;
  onImageUpload: (file: File) => void;
  customImageName: string | null;
}

const Label: React.FC<{ htmlFor: string; children: React.ReactNode }> = ({ htmlFor, children }) => (
  <label htmlFor={htmlFor} className="block text-sm font-medium text-brand-gray-300 mb-2">
    {children}
  </label>
);

const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input
    {...props}
    className="w-full bg-brand-gray-900 border border-brand-gray-700 rounded-md shadow-sm py-2 px-3 text-white placeholder-brand-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-primary"
  />
);

export const ControlsPanel: React.FC<ControlsPanelProps> = ({
  options,
  setOptions,
  onGenerate,
  isLoading,
  onImageUpload,
  customImageName
}) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setOptions(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageUpload(e.target.files[0]);
    }
  };

  return (
    <div className="bg-brand-gray-800 p-6 rounded-lg shadow-2xl space-y-6 h-full overflow-y-auto">
      <h2 className="text-2xl font-bold text-white">Customize Your Thumbnail</h2>

      <div>
        <Label htmlFor="title">Thumbnail Title</Label>
        <Input
          type="text"
          id="title"
          name="title"
          value={options.title}
          onChange={handleInputChange}
          placeholder="e.g., My Awesome Vlog Episode"
        />
      </div>

      <div>
        <Label htmlFor="mood">Category / Mood</Label>
        <Input
          type="text"
          id="mood"
          name="mood"
          value={options.mood}
          onChange={handleInputChange}
          placeholder="e.g., Tech, Vlog, Tutorial, Suspense"
        />
      </div>

      <div>
        <Label htmlFor="platform">Platform</Label>
        <select
          id="platform"
          name="platform"
          value={options.platform}
          onChange={handleInputChange}
          className="w-full bg-brand-gray-900 border border-brand-gray-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-primary"
        >
          {Object.values(Platform).map(p => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>

      <div>
        <Label htmlFor="file-upload">Upload Custom Image (Optional)</Label>
        <label
          htmlFor="file-upload"
          className="relative cursor-pointer bg-brand-gray-700 rounded-md font-medium text-brand-primary hover:opacity-80 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-brand-gray-800 focus-within:ring-brand-primary"
        >
          <div className="flex items-center justify-center border-2 border-dashed border-brand-gray-600 rounded-md px-6 py-8">
            <div className="text-center">
              <UploadIcon className="mx-auto h-12 w-12 text-brand-gray-500" />
              <p className="mt-2 text-sm text-brand-gray-400">
                <span className="font-semibold text-brand-primary">Click to upload</span> or drag and drop
              </p>
              {customImageName ? (
                 <p className="text-xs text-green-400 mt-1 truncate">{customImageName}</p>
              ) : (
                <p className="text-xs text-brand-gray-500 mt-1">PNG, JPG, WEBP up to 10MB</p>
              )}
            </div>
          </div>
          <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*" />
        </label>
      </div>
      
      <button
        onClick={onGenerate}
        disabled={isLoading}
        className="w-full flex items-center justify-center bg-brand-secondary hover:bg-opacity-90 disabled:bg-brand-gray-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating...
          </>
        ) : (
          <>
            <SparklesIcon className="w-5 h-5 mr-2 text-brand-primary" />
            Generate Thumbnail
          </>
        )}
      </button>
    </div>
  );
};