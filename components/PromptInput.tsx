import React, { useEffect } from 'react';
import useSpeechRecognition from '../hooks/useSpeechRecognition';
import { MicrophoneIcon } from './icons/MicrophoneIcon';

interface PromptInputProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
  isImageMode: boolean;
}

export const PromptInput: React.FC<PromptInputProps> = ({ prompt, setPrompt, onGenerate, isLoading, isImageMode }) => {
  const { text, isListening, startListening, stopListening, hasRecognitionSupport, error } = useSpeechRecognition(setPrompt);

  useEffect(() => {
    if (text) {
        setPrompt(text);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  const handleMicClick = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };
  
  const placeholder = isImageMode 
    ? "e.g., 'make the sky a vibrant sunset' or 'add a cat wearing a hat'..."
    : "Enter your content idea here...";

  return (
    <div className="mt-6">
      <div className="relative">
        <textarea
          className="w-full h-32 p-4 pr-12 bg-gray-700 border-2 border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors text-lg placeholder-gray-400"
          placeholder={placeholder}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          disabled={isLoading || isListening}
        />
        {hasRecognitionSupport && (
          <button
            onClick={handleMicClick}
            className={`absolute top-3 right-3 p-2 rounded-full transition-colors ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-600 hover:bg-gray-500'}`}
            title={isListening ? 'Stop Listening' : 'Start Listening'}
            disabled={isLoading}
          >
            <MicrophoneIcon className="w-6 h-6" />
          </button>
        )}
      </div>
      {error && <p className="text-red-400 text-sm mt-2 text-center">{error}</p>}
      <button
        onClick={onGenerate}
        disabled={isLoading || !prompt.trim()}
        className="mt-4 w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 px-4 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 disabled:transform-none"
      >
        {isLoading ? 'Generating...' : 'Generate Content'}
      </button>
    </div>
  );
};
