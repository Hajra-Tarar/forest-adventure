import { useState, useMemo, useEffect, useRef } from "react";
import { letterTiles } from "../../lib/gameData";
import { useForestGame } from "../../lib/stores/useForestGame";
import { useAudio } from "../../lib/stores/useAudio";

interface LetterTileProps {
  letter: string;
  onClick: (letter: string) => void;
  isSelected: boolean;
  isFocused: boolean;
  onFocus: () => void;
  tileRef: (el: HTMLDivElement | null) => void;
}

function LetterTile({ letter, onClick, isSelected, isFocused, onFocus, tileRef }: LetterTileProps) {
  const { speakLetter } = useAudio();

  const handleMouseEnter = () => {
    speakLetter(letter);
  };

  return (
    <div
      ref={tileRef}
      tabIndex={0}
      className={`
        w-16 h-16 bg-yellow-200 border-2 border-yellow-500 rounded-lg
        flex items-center justify-center cursor-pointer text-3xl font-bold
        hover:bg-yellow-300 transition-all shadow-sm transform hover:scale-110
        ${isSelected ? "ring-4 ring-blue-500 bg-blue-200 scale-110" : ""}
        ${isFocused ? "ring-4 ring-green-500 bg-yellow-300 scale-110" : ""}
        focus:outline-none focus:ring-4 focus:ring-green-500
      `}
      onClick={() => onClick(letter)}
      onMouseEnter={handleMouseEnter}
      onFocus={() => {
        onFocus();
        speakLetter(letter);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(letter);
        }
      }}
      role="button"
      aria-label={`Letter ${letter}`}
    >
      {letter}
    </div>
  );
}

export default function LetterTiles() {
  const { selectedLetter, selectLetter, currentScene, showCelebration, completedAnimals, checkAnswer } = useForestGame();
  const [showAll, setShowAll] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState<number>(0);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Hide letter tiles during celebration or non-character scenes
  if (currentScene.type !== 'character' || showCelebration) {
    return null;
  }

  // Get the correct letter for current animal
  const correctLetter = currentScene.animal?.missingLetter || 'A';
  
  // Progressive difficulty: 3 options for first animal, 4 for second, 5 for third, etc.
  const numOptions = 3 + completedAnimals.length;
  
  // Create a small set of letters including the correct one and some distractors
  const limitedLetters = useMemo(() => {
    const distractors = letterTiles.filter(l => l !== correctLetter);
    const shuffled = distractors.sort(() => Math.random() - 0.5);
    const numDistractors = numOptions - 1;
    const selected = [correctLetter, ...shuffled.slice(0, numDistractors)];
    return selected.sort();
  }, [correctLetter, numOptions]);

  const visibleTiles = showAll ? letterTiles : limitedLetters;

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const numTiles = visibleTiles.length;
      
      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          setFocusedIndex(prev => (prev - 1 + numTiles) % numTiles);
          break;
        case 'ArrowRight':
          e.preventDefault();
          setFocusedIndex(prev => (prev + 1) % numTiles);
          break;
        case 'ArrowUp':
          e.preventDefault();
          setFocusedIndex(prev => Math.max(0, prev - 5));
          break;
        case 'ArrowDown':
          e.preventDefault();
          setFocusedIndex(prev => Math.min(numTiles - 1, prev + 5));
          break;
        case 'Home':
          e.preventDefault();
          setFocusedIndex(0);
          break;
        case 'End':
          e.preventDefault();
          setFocusedIndex(numTiles - 1);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [visibleTiles.length]);

  // Focus the tile when focusedIndex changes
  useEffect(() => {
    if (tileRefs.current[focusedIndex]) {
      tileRefs.current[focusedIndex]?.focus();
    }
  }, [focusedIndex]);

  // Reset focused index when tiles change
  useEffect(() => {
    setFocusedIndex(0);
    tileRefs.current = [];
  }, [visibleTiles.length]);

  const handleLetterClick = (letter: string) => {
    // Select the letter and immediately try to submit it
    selectLetter(letter);
    checkAnswer(letter);
  };

  return (
    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/95 rounded-xl p-4 shadow-lg z-20 pointer-events-auto">
      <div className="text-center mb-3">
        <p className="text-lg font-semibold text-gray-700">
          👆 Click or use arrow keys to select the missing letter!
        </p>
        <p className="text-sm text-gray-500 mt-1">
          Press Enter or Space to choose • Hover or focus to hear the letter
        </p>
      </div>
      <div className="flex flex-wrap gap-3 justify-center mb-2">
        {visibleTiles.map((letter, index) => (
          <LetterTile
            key={letter}
            letter={letter}
            onClick={handleLetterClick}
            isSelected={selectedLetter === letter}
            isFocused={focusedIndex === index}
            onFocus={() => setFocusedIndex(index)}
            tileRef={(el: HTMLDivElement | null) => {
              tileRefs.current[index] = el;
            }}
          />
        ))}
      </div>
      
      <div className="flex justify-center">
        {!showAll ? (
          <button
            onClick={() => setShowAll(true)}
            className="px-5 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium text-sm shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400"
            aria-label="Show all letters"
          >
            More Letters ▼
          </button>
        ) : (
          <button
            onClick={() => setShowAll(false)}
            className="px-5 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 font-medium text-sm shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400"
            aria-label="Show fewer letters"
          >
            Less ▲
          </button>
        )}
      </div>
    </div>
  );
}
