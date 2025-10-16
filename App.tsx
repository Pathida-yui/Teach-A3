
import React, { useState, useCallback } from 'react';
import { thaiAlphabet } from './constants/thaiAlphabet';
import type { Alphabet } from './types';
import { AlphabetCard } from './components/AlphabetCard';
import { generateSpeech } from './services/geminiService';
import { useAudioPlayer } from './hooks/useAudioPlayer';

const App: React.FC = () => {
  const [loadingLetter, setLoadingLetter] = useState<string | null>(null);
  const { playAudio, isPlaying } = useAudioPlayer();

  const handleCardClick = useCallback(async (alphabet: Alphabet) => {
    if (loadingLetter || isPlaying) return;

    setLoadingLetter(alphabet.letter);
    try {
      const audioBase64 = await generateSpeech(`อ่านว่า ${alphabet.pronunciation}`);
      await playAudio(audioBase64);
    } catch (error) {
      console.error("Failed to generate or play speech:", error);
      alert("ขออภัยค่ะ ไม่สามารถสร้างเสียงได้ในขณะนี้");
    } finally {
      setLoadingLetter(null);
    }
  }, [loadingLetter, isPlaying, playAudio]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-100 to-orange-200 text-gray-800 p-4 sm:p-8">
      <main className="container mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-orange-600">มาเรียน ก-ฮ กันเถอะ!</h1>
          <p className="text-lg sm:text-xl text-orange-500 mt-2">กดที่ตัวอักษรเพื่อฟังเสียง</p>
        </header>
        
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-4">
          {thaiAlphabet.map((alphabet) => (
            <AlphabetCard
              key={alphabet.letter}
              alphabet={alphabet}
              onClick={() => handleCardClick(alphabet)}
              isLoading={loadingLetter === alphabet.letter}
              isPlaying={isPlaying && loadingLetter === alphabet.letter}
            />
          ))}
        </div>

        <footer className="text-center mt-12 text-sm text-gray-500">
          <p>สร้างสรรค์ด้วย Gemini API</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
