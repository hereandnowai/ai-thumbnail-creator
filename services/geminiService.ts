import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ThumbnailOptions, DesignSuggestions, Platform } from '../types.ts';
import { PLATFORM_DIMENSIONS } from '../constants.ts';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const cleanJsonString = (text: string): string => {
    let jsonStr = text.trim();
    const fenceRegex = /^```(\w*)?\s*\n?(.*?)\n?\s*```$/s;
    const match = jsonStr.match(fenceRegex);
    if (match && match[2]) {
        jsonStr = match[2].trim();
    }
    return jsonStr;
};

export const spellCheckText = async (text: string): Promise<string> => {
    if (!text.trim()) {
        return text;
    }
    const prompt = `Correct any spelling and grammar mistakes in the following text.
Only return the corrected text, without any introductory phrases, explanations, or quotes.
If the text is already correct, return it as is.

Original text: "${text}"

Corrected text:`;

    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                temperature: 0,
                thinkingConfig: { thinkingBudget: 0 }
            }
        });

        return response.text.trim();
    } catch (error) {
        console.error("Error during spell check:", error);
        // If spell check fails, return the original text to not block the main flow.
        return text;
    }
};


export const generateThumbnailImage = async (options: ThumbnailOptions): Promise<string> => {
    const { title, mood, platform, customImage } = options;
    const { aspectRatio } = PLATFORM_DIMENSIONS[platform];

    const prompt = `Create a visually stunning, high-quality thumbnail for a ${platform} video.
    - **Primary Text:** "${title}"
    - **CRITICAL INSTRUCTION:** The primary text *must* be spelled EXACTLY as provided: "${title}". Double-check every letter for perfect accuracy. There must be no spelling errors in the rendered text on the image.
    - **Theme/Mood:** ${mood}.
    - **Style:** Modern, cinematic, and engaging. Use vibrant colors and dynamic composition to grab attention. Ensure high contrast and readability.
    - **Composition:** The layout should be professional, similar to top content creators. Text should not obscure key visual elements.
    - **Key Elements:** ${customImage ? "Feature the subject from the provided image as the central focus." : "Generate a compelling background image relevant to the title and mood."} Avoid generic stock photo aesthetics.
    - **Platform:** Tailor the design for ${platform}.
    - **Output:** The final image should be clean, professional, and impactful.`;
    
    try {
        const response = await ai.models.generateImages({
            model: 'imagen-3.0-generate-002',
            prompt: prompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/jpeg',
                aspectRatio: aspectRatio
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
            return `data:image/jpeg;base64,${base64ImageBytes}`;
        } else {
            throw new Error("Image generation failed, no images returned.");
        }
    } catch (error) {
        console.error("Error generating thumbnail image:", error);
        throw new Error("Failed to generate thumbnail from AI.");
    }
};

export const getDesignSuggestions = async (title: string, mood: string): Promise<DesignSuggestions> => {
    const prompt = `Based on the video title "${title}" and mood "${mood}", generate design suggestions.
    Provide your response as a single JSON object with two keys: "titles" and "colors".
    - "titles": An array of 4 alternative, catchy, click-worthy titles.
    - "colors": An array of 5 hex color codes that form a cohesive and visually appealing palette for a thumbnail.
    
    Example response format:
    {
      "titles": ["Title 1", "Title 2", "Title 3", "Title 4"],
      "colors": ["#FF5733", "#33FF57", "#3357FF", "#FF33A1", "#A133FF"]
    }`;

    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
            },
        });

        const cleanedJson = cleanJsonString(response.text);
        const parsedData = JSON.parse(cleanedJson);
        
        if (parsedData && Array.isArray(parsedData.titles) && Array.isArray(parsedData.colors)) {
            return parsedData;
        } else {
            console.warn("Parsed data from AI is not in the expected format.", parsedData);
            return { titles: [], colors: [] };
        }

    } catch (error) {
        console.error("Error getting design suggestions:", error);
        return { titles: [], colors: [] };
    }
};