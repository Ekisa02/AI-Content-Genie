import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { PromptInput } from './components/PromptInput';
import { ConfigPanel } from './components/ConfigPanel';
import { ResultDisplay } from './components/ResultDisplay';
import { ImageUploader } from './components/ImageUploader';
import { generateContent, editImage, generateSpeech } from './services/geminiService';
import { fileToBase64 } from './utils/imageUtils';
import { ContentType, Tone } from './types';
import { CONTENT_TYPES, TONES } from './constants';

const PROMPT_STORAGE_KEY = 'ai-content-genie-prompt';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>(() => localStorage.getItem(PROMPT_STORAGE_KEY) || '');
  const [contentType, setContentType] = useState<ContentType>(CONTENT_TYPES[0]);
  const [tone, setTone] = useState<Tone>(TONES[0]);
  const [generatedContent, setGeneratedContent] = useState<string>('');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [uploadedImageFile, setUploadedImageFile] = useState<File | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Auto-save prompt to localStorage
  useEffect(() => {
    const timerId = setTimeout(() => {
      if (prompt) {
        localStorage.setItem(PROMPT_STORAGE_KEY, prompt);
      } else {
        localStorage.removeItem(PROMPT_STORAGE_KEY);
      }
    }, 1000); // Debounce saving

    return () => {
      clearTimeout(timerId);
    };
  }, [prompt]);

  const handleImageUpload = useCallback(async (file: File) => {
    setUploadedImageFile(file);
    try {
      const b64 = await fileToBase64(file);
      setImageBase64(b64);
    } catch (e) {
      console.error(e);
      setError('Failed to read the image file.');
      setUploadedImageFile(null);
      setImageBase64(null);
    }
  }, []);

  const handleImageRemove = useCallback(() => {
    setUploadedImageFile(null);
    setImageBase64(null);
  }, []);

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim() || isLoading) return;
    if (contentType.value === 'image' && !imageBase64) {
      setError('Please upload an image to edit.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedContent('');
    setGeneratedImage(null);

    try {
      if (contentType.value === 'image' && imageBase64 && uploadedImageFile) {
        const resultImage = await editImage(prompt, imageBase64, uploadedImageFile.type);
        setGeneratedImage(`data:${uploadedImageFile.type};base64,${resultImage}`);
      } else {
        const result = await generateContent(prompt, contentType, tone);
        setGeneratedContent(result);
      }
    } catch (e) {
      console.error(e);
      setError('An error occurred during generation. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt, contentType, tone, isLoading, imageBase64, uploadedImageFile]);

  const handleSpeak = useCallback(async () => {
    if (!generatedContent.trim() || isSpeaking) return;

    setIsSpeaking(true);
    setError(null);
    try {
      await generateSpeech(generatedContent);
    } catch (e) {
      console.error(e);
      setError('An error occurred with text-to-speech. Please try again.');
    } finally {
      setIsSpeaking(false);
    }
  }, [generatedContent, isSpeaking]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col items-center p-4">
      <div className="w-full max-w-4xl mx-auto">
        <Header />
        <main className="mt-8 space-y-8">
          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <ConfigPanel
              contentType={contentType}
              setContentType={setContentType}
              tone={tone}
              setTone={setTone}
              isDisabled={isLoading}
            />
            {contentType.value === 'image' && (
              <ImageUploader 
                onUpload={handleImageUpload}
                onRemove={handleImageRemove}
                imageFile={uploadedImageFile}
                isDisabled={isLoading}
              />
            )}
            <PromptInput
              prompt={prompt}
              setPrompt={setPrompt}
              onGenerate={handleGenerate}
              isLoading={isLoading}
              isImageMode={contentType.value === 'image'}
            />
          </div>
          <ResultDisplay
            content={generatedContent}
            image={generatedImage}
            isLoading={isLoading}
            error={error}
            onSpeak={handleSpeak}
            isSpeaking={isSpeaking}
          />
        </main>
      </div>
    </div>
  );
};

export default App;