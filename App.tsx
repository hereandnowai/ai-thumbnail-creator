import React, { useState, useCallback } from 'react';
import { Platform, ThumbnailOptions, DesignSuggestions } from './types.ts';
import { ControlsPanel } from './components/ControlsPanel.tsx';
import { PreviewArea } from './components/PreviewArea.tsx';
import { SuggestionBox } from './components/SuggestionBox.tsx';
import { Footer } from './components/Footer.tsx';
import { generateThumbnailImage, getDesignSuggestions, spellCheckText } from './services/geminiService.ts';

const App: React.FC = () => {
  const [options, setOptions] = useState<ThumbnailOptions>({
    title: 'How I Built This AI App in 24 Hours',
    mood: 'Tech tutorial, inspirational, fast-paced',
    platform: Platform.YouTube,
    customImage: null,
  });
  const [customImageName, setCustomImageName] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<DesignSuggestions | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      // Result contains the data as a base64 encoded string
      const base64String = (reader.result as string).split(',')[1];
      setOptions(prev => ({ ...prev, customImage: base64String }));
      setCustomImageName(file.name);
    };
    reader.readAsDataURL(file);
  };
  
  const handleGenerate = useCallback(async () => {
    if (!options.title || !options.mood) {
      setError("Please provide a title and mood.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);
    setSuggestions(null);

    try {
      // Step 1: Correct spelling and grammar in the title using AI.
      const correctedTitle = await spellCheckText(options.title);
      
      // Update the state so the user sees the correction in the input field.
      if (correctedTitle && correctedTitle !== options.title) {
        setOptions(prev => ({ ...prev, title: correctedTitle }));
      }
      
      const generationOptions: ThumbnailOptions = {
        ...options,
        title: correctedTitle,
      };

      // Step 2: Fire off requests for image and suggestions in parallel with the corrected title.
      const suggestionsPromise = getDesignSuggestions(generationOptions.title, generationOptions.mood);
      const imagePromise = generateThumbnailImage(generationOptions);

      const [suggestionsResult, imageResult] = await Promise.all([
        suggestionsPromise,
        imagePromise,
      ]);
      
      setSuggestions(suggestionsResult);
      setGeneratedImage(imageResult);

    } catch (e: any) {
      console.error("Generation failed:", e);
      setError(e.message || "An unknown error occurred during generation.");
      setGeneratedImage(null);
      setSuggestions(null);
    } finally {
      setIsLoading(false);
    }
  }, [options]);

  const handleTitleSelect = (title: string) => {
    setOptions(prev => ({ ...prev, title }));
  };

  return (
    <div className="bg-brand-gray-900 min-h-screen text-white font-sans flex flex-col">
      <header className="bg-brand-gray-800/80 backdrop-blur-sm border-b border-brand-gray-700 p-4 sticky top-0 z-10">
        <div className="container mx-auto flex items-center justify-between">
           <div className="flex items-center gap-4">
             <a href="https://hereandnowai.com" target="_blank" rel="noopener noreferrer">
                <img src="https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/HNAI%20Title%20-Teal%20%26%20Golden%20Logo%20-%20DESIGN%203%20-%20Raj-07.png" alt="HERE AND NOW AI Logo" className="h-10"/>
             </a>
             <span className="text-gray-500 text-2xl hidden sm:block">|</span>
             <h1 className="text-xl sm:text-2xl font-semibold text-gray-300 hidden sm:block">AI Thumbnail Creator</h1>
           </div>
        </div>
      </header>
      <main className="flex flex-col lg:flex-row flex-1">
        <aside className="w-full lg:w-[450px] flex-shrink-0 bg-brand-gray-800/50 border-r border-brand-gray-700 overflow-y-auto">
          <ControlsPanel
            options={options}
            setOptions={setOptions}
            onGenerate={handleGenerate}
            isLoading={isLoading}
            onImageUpload={handleImageUpload}
            customImageName={customImageName}
          />
           <SuggestionBox 
            suggestions={suggestions}
            onTitleSelect={handleTitleSelect}
            isLoading={isLoading}
          />
        </aside>
        <section className="flex-1 bg-grid-pattern bg-center">
            <PreviewArea
                platform={options.platform}
                generatedImage={generatedImage}
                isLoading={isLoading}
                error={error}
            />
        </section>
      </main>
      <Footer />
       <style>{`
          .bg-grid-pattern {
            background-image: linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
            background-size: 2rem 2rem;
            background-position: center center;
          }
          /* Custom scrollbar for webkit browsers */
          aside::-webkit-scrollbar {
              width: 8px;
          }
          aside::-webkit-scrollbar-track {
              background: #1f2937;
          }
          aside::-webkit-scrollbar-thumb {
              background-color: #4b5563;
              border-radius: 20px;
              border: 2px solid #1f2937;
          }
       `}</style>
    </div>
  );
};

export default App;