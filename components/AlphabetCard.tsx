
import React from 'react';
import type { Alphabet } from '../types';

interface AlphabetCardProps {
  alphabet: Alphabet;
  onClick: () => void;
  isLoading: boolean;
  isPlaying: boolean;
}

export const AlphabetCard: React.FC<AlphabetCardProps> = ({ alphabet, onClick, isLoading, isPlaying }) => {
  const baseClasses = "aspect-square rounded-2xl shadow-lg flex flex-col items-center justify-center p-2 transition-all duration-300 ease-in-out transform";
  const interactiveClasses = "cursor-pointer hover:shadow-2xl hover:-translate-y-2 hover:scale-105";
  const stateClasses = isLoading 
    ? "bg-yellow-300 animate-pulse" 
    : isPlaying
    ? "bg-green-300 scale-105 shadow-2xl"
    : "bg-white hover:bg-yellow-100";
  
  const isDisabled = isLoading || isPlaying;

  return (
    <div
      className={`${baseClasses} ${isDisabled ? 'cursor-not-allowed' : interactiveClasses} ${stateClasses}`}
      onClick={!isDisabled ? onClick : undefined}
      aria-label={`ตัวอักษร ${alphabet.name}`}
      role="button"
      aria-busy={isLoading}
    >
      <span className="text-5xl md:text-6xl font-bold text-gray-800">{alphabet.letter}</span>
      <span className="text-sm md:text-base text-center text-gray-600 mt-1">{alphabet.name}</span>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/50 rounded-2xl">
          <div className="w-8 h-8 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  );
};
