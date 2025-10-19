import React from 'react';
import { SpeakerIcon } from './icons/SpeakerIcon';
import { LoadingSpinner } from './icons/LoadingSpinner';

interface ResultDisplayProps {
  content: string;
  image: string | null;
  isLoading: boolean;
  error: string | null;
  onSpeak: () => void;
  isSpeaking: boolean;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ content, image, isLoading, error, onSpeak, isSpeaking }) => {
  const hasTextContent = content && !image;
  const hasImageContent = image && !content;

  return (
    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg min-h-[200px] flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-200">Generated Content</h2>
        {hasTextContent && !isLoading && (
          <button 
            onClick={onSpeak}
            disabled={isSpeaking}
            className="p-2 rounded-full bg-gray-700 hover:bg-purple-600 transition-colors disabled:opacity-50 disabled:cursor-wait"
            title="Read Aloud"
          >
            <SpeakerIcon className={`w-6 h-6 ${isSpeaking ? 'text-purple-400 animate-pulse' : 'text-gray-300'}`} />
          </button>
        )}
      </div>
      <div className="prose prose-invert max-w-none flex-grow text-gray-300">
        {isLoading && !content && !image &&(
          <div className="flex justify-center items-center h-full">
            <LoadingSpinner />
          </div>
        )}
        {error && <p className="text-red-400 text-center">{error}</p>}
        
        {hasImageContent && (
          <div className="flex justify-center items-center">
            <img src={image} alt="Generated content" className="rounded-lg max-w-full max-h-96" />
          </div>
        )}

        {hasTextContent && (
          <div className="whitespace-pre-wrap">
            {content}
            {isLoading && (
                <span className="inline-block w-2 h-5 bg-purple-400 ml-1 animate-pulse"></span>
            )}
          </div>
        )}

         {!isLoading && !content && !image && !error && (
            <p className="text-gray-500 text-center pt-10">Your generated content will appear here...</p>
        )}
      </div>
    </div>
  );
};
