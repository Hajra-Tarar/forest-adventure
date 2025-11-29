import { useMemo, useState } from "react";
import { letterTiles } from "../../lib/gameData";
import { useForestGame } from "../../lib/stores/useForestGame";

export default function LetterSelection() {
  const { currentScene, selectedLetter, checkAnswer, completedAnimals, showCelebration } = useForestGame();
  const [feedbackBubbles, setFeedbackBubbles] = useState<{ id: number; message: string; isCorrect: boolean }[]>([]);
  const [bubbleIdCounter, setBubbleIdCounter] = useState(0);

  const correctLetter = currentScene.animal?.missingLetter || 'A';
  
  // Progressive difficulty: 4 options for first animal, then 5 for the rest
  const numOptions = completedAnimals.length === 0 ? 4 : 5;
  
  // Create a small set of letters including the correct one and some distractors
  const limitedLetters = useMemo(() => {
    const distractors = letterTiles.filter(l => l !== correctLetter);
    const shuffled = distractors.sort(() => Math.random() - 0.5);
    const numDistractors = numOptions - 1;
    const selected = [correctLetter, ...shuffled.slice(0, numDistractors)];
    return selected.sort();
  }, [correctLetter, numOptions]);

  // Hide during celebration or non-puzzle scenes (after all hooks)
  if (currentScene.type !== 'puzzle' || showCelebration || !currentScene.animal) {
    return null;
  }

  const handleLetterClick = (letter: string) => {
    // Play feedback sound
    const isCorrect = letter === correctLetter;
    const soundFile = isCorrect ? '/sounds/success.mp3' : '/sounds/hit.mp3';
    const feedbackSound = new Audio(soundFile);
    // Gentler volume for wrong answers, normal for success
    feedbackSound.volume = isCorrect ? 0.7 : 0.3;
    // Slightly higher pitch for wrong answers to make it gentler
    if (!isCorrect) {
      feedbackSound.playbackRate = 1.3;
    }
    feedbackSound.play().catch(error => {
      console.error("Feedback sound play error:", error);
    });
    
    // Show feedback bubble
    const messages = isCorrect 
      ? ["You got it!", "Perfect!", "Amazing!", "Great job!"]
      : ["Try again!", "Uh oh!", "Not quite!", "Keep trying!"];
    const message = messages[Math.floor(Math.random() * messages.length)];
    
    const newBubble = { id: bubbleIdCounter, message, isCorrect };
    setFeedbackBubbles(prev => [...prev, newBubble]);
    setBubbleIdCounter(prev => prev + 1);
    
    // Remove bubble after animation
    setTimeout(() => {
      setFeedbackBubbles(prev => prev.filter(b => b.id !== newBubble.id));
    }, 2000);
    
    checkAnswer(letter);
  };

  return (
    <div className="absolute bottom-2 xs:bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 w-full max-w-2xl px-2 xs:px-4 sm:px-8 z-20">
      {/* Feedback bubbles */}
      {feedbackBubbles.map((bubble) => (
        <div
          key={bubble.id}
          className={`absolute left-1/2 transform -translate-x-1/2 bottom-full mb-4 animate-bubble-float pointer-events-none z-30`}
        >
          <div className={`
            px-4 xs:px-6 py-2 xs:py-3 rounded-full shadow-2xl font-bold text-sm xs:text-base sm:text-lg font-storybook-title
            ${bubble.isCorrect 
              ? 'bg-gradient-to-br from-green-400 to-green-500 text-white border-3 border-green-600' 
              : 'bg-gradient-to-br from-amber-400 to-orange-400 text-white border-3 border-amber-600'
            }
          `}>
            {bubble.message}
          </div>
        </div>
      ))}
      
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 xs:border-3 sm:border-4 border-amber-400 rounded-xl xs:rounded-2xl sm:rounded-3xl p-3 xs:p-4 sm:p-8 shadow-2xl">
        <div className="text-center mb-2 xs:mb-3 sm:mb-6">
          <div className="inline-block bg-gradient-to-r from-amber-400 to-orange-400 text-white px-3 xs:px-4 sm:px-6 py-1 xs:py-1.5 sm:py-2 rounded-full mb-2">
            <p className="text-xs xs:text-sm sm:text-lg font-bold font-storybook">
              Click the missing letter!
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 xs:gap-3 sm:gap-5 justify-center">
          {limitedLetters.map((letter) => (
            <button
              key={letter}
              onClick={() => handleLetterClick(letter)}
              className={`
                w-12 h-12 xs:w-14 xs:h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-lg xs:rounded-xl sm:rounded-2xl font-bold text-2xl xs:text-3xl sm:text-4xl font-storybook-title
                transition-all shadow-lg transform active:scale-95
                ${selectedLetter === letter 
                  ? 'bg-gradient-to-br from-green-400 to-green-500 text-white scale-110 border-2 xs:border-3 sm:border-4 border-green-600 shadow-xl' 
                  : 'bg-gradient-to-br from-white to-amber-100 text-amber-900 border-2 xs:border-3 sm:border-4 border-amber-400 hover:bg-gradient-to-br hover:from-amber-200 hover:to-orange-200 hover:scale-110 hover:border-orange-500'
                }
              `}
            >
              {letter}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
