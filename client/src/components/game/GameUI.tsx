import { useState, useEffect } from "react";
import { useForestGame } from "../../lib/stores/useForestGame";
import { useAudio } from "../../lib/stores/useAudio";
import LetterSelection from "./LetterSelection";

function StoryPage({ title, text, onNext, showNext, animalSound, completedAnimals }: { 
  title: string; 
  text: string; 
  onNext: () => void;
  showNext: boolean;
  animalSound?: string;
  completedAnimals?: string[];
}) {
  const canAdvanceScene = useForestGame((state) => state.canAdvanceScene);
  const currentScene = useForestGame((state) => state.currentScene);
  const backgroundMusic = useAudio((state) => state.backgroundMusic);
  const [animalClicked, setAnimalClicked] = useState(false);
  const [showNextButton, setShowNextButton] = useState(false);
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null);
  
  // Check if this is the final celebration story where all animals should be clickable
  const isFinalCelebration = currentScene.id === 'celebration-story';
  
  const playAnimalSound = (soundId?: string) => {
    const soundToPlay = soundId || animalSound;
    if (soundToPlay && backgroundMusic) {
      console.log(`Playing animal sound: /sounds/${soundToPlay}.mp3`);
      
      // Stop any currently playing animal sound
      if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      }
      
      // Mark that animal has been clicked
      if (!animalClicked) {
        setAnimalClicked(true);
        // Start 7-second timer to show Next button
        setTimeout(() => {
          setShowNextButton(true);
          console.log("7 seconds elapsed, Next button now available");
        }, 7000);
      }
      
      // Store original background music volume
      const originalVolume = backgroundMusic.volume;
      
      // Duck background music (reduce to 20%)
      backgroundMusic.volume = originalVolume * 0.2;
      console.log(`Background music ducked to ${backgroundMusic.volume}`);
      
      const audio = new Audio(`/sounds/${soundToPlay}.mp3`);
      audio.volume = 0.95; // Louder animal sound
      setCurrentAudio(audio);
      
      audio.addEventListener('canplay', () => {
        console.log(`${soundToPlay} sound ready`);
      });
      
      audio.addEventListener('error', (e) => {
        console.error(`${soundToPlay} sound error:`, e);
        // Restore background music even on error
        backgroundMusic.volume = originalVolume;
      });
      
      // Restore background music when animal sound ends
      audio.addEventListener('ended', () => {
        console.log(`${soundToPlay} sound ended, restoring background music`);
        backgroundMusic.volume = originalVolume;
        setCurrentAudio(null);
      });
      
      audio.play().then(() => {
        console.log(`${soundToPlay} sound playing successfully at volume ${audio.volume}`);
      }).catch(error => {
        console.error("Animal sound play error:", error);
        // Restore background music on play error
        backgroundMusic.volume = originalVolume;
      });
    }
  };
  
  const handleNextClick = () => {
    // Stop any playing animal audio before advancing
    if (currentAudio) {
      console.log("Stopping animal audio before advancing scene");
      currentAudio.pause();
      currentAudio.currentTime = 0;
      setCurrentAudio(null);
      // Restore background music volume
      if (backgroundMusic) {
        backgroundMusic.volume = 0.13;
      }
    }
    onNext();
  };

  // Get discovered animals icons (from completed animals)
  // For transition scenes, exclude Benny to show only newly met animals
  // For final celebration, include all animals
  const discoveredAnimals = completedAnimals 
    ? (isFinalCelebration 
        ? completedAnimals 
        : completedAnimals.filter(id => id !== 'bunny'))
    : [];
  
  return (
    <div className="absolute inset-0 flex items-center justify-center z-30 p-2 xs:p-4">
      {/* Full screen semi-transparent overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-900/40 via-orange-900/30 to-yellow-900/40 backdrop-blur-sm"></div>
      
      {/* Content centered in middle */}
      <div className="relative z-10 max-w-2xl mx-auto px-2 xs:px-4 sm:px-8 w-full">
        <div className="bg-gradient-to-br from-amber-50/95 to-orange-50/95 rounded-xl xs:rounded-2xl sm:rounded-3xl p-4 xs:p-6 sm:p-10 shadow-2xl border-3 xs:border-4 border-amber-300">
          <div className="text-center">
            {/* Show animal icons for transitions, or single emoji for non-transitions */}
            {completedAnimals ? (
              <>
                <div className="flex gap-3 xs:gap-4 sm:gap-6 justify-center items-center mb-4 xs:mb-6 flex-wrap">
                  {discoveredAnimals.map((animalId, index) => {
                    const isNewlyDiscovered = index === discoveredAnimals.length - 1 && animalId !== 'bunny';
                    // In final celebration, all animals are clickable; otherwise only newly discovered
                    const isClickable = isFinalCelebration ? (canAdvanceScene && animalId !== 'bunny') : (isNewlyDiscovered && canAdvanceScene);
                    const showHighlight = isFinalCelebration ? isClickable : (isNewlyDiscovered && canAdvanceScene);
                    
                    return (
                      <div
                        key={animalId}
                        className="animate-gentle-bounce"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        {isClickable ? (
                          <button
                            onClick={() => playAnimalSound(animalId)}
                            className="transform transition-all hover:scale-110 active:scale-95"
                            aria-label={`Click to hear ${animalId} sound`}
                          >
                            <img
                              src={`/storybook/icon-${animalId}.png`}
                              alt={animalId}
                              className={`w-16 h-16 xs:w-20 xs:h-20 sm:w-24 sm:h-24 rounded-full object-cover shadow-lg border-3 xs:border-4 ${
                                showHighlight 
                                  ? 'border-green-400 ring-4 ring-green-300 ring-offset-2' 
                                  : 'border-amber-400 hover:border-amber-500 ring-2 ring-amber-200'
                              }`}
                            />
                          </button>
                        ) : (
                          <img
                            src={`/storybook/icon-${animalId}.png`}
                            alt={animalId}
                            className="w-16 h-16 xs:w-20 xs:h-20 sm:w-24 sm:h-24 rounded-full object-cover shadow-lg border-3 xs:border-4 border-amber-400"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
                {canAdvanceScene && (
                  <p className="text-xs xs:text-sm sm:text-base text-amber-700 font-storybook-serif mb-2">
                    {isFinalCelebration 
                      ? "👆 Click any animal to hear its sound!" 
                      : animalSound && `👆 Click the ${animalSound} to hear its sound!`
                    }
                  </p>
                )}
              </>
            ) : (
              <div className="inline-block mb-3 xs:mb-4 sm:mb-6">
                <img
                  src="/storybook/icon-bunny.png"
                  alt="Benny the Bunny"
                  className="w-20 h-20 xs:w-24 xs:h-24 sm:w-32 sm:h-32 rounded-full object-cover shadow-lg border-3 xs:border-4 border-amber-400 mb-2"
                />
              </div>
            )}
            <h2 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl font-bold text-amber-900 mb-3 xs:mb-4 sm:mb-6 font-storybook-title leading-tight">
              {title}
            </h2>
            <p className="text-sm xs:text-base sm:text-xl md:text-2xl text-gray-700 leading-relaxed font-storybook mb-4 xs:mb-6 sm:mb-8 px-1 xs:px-2 sm:px-4">
              {text}
            </p>
            {animalSound && canAdvanceScene && !completedAnimals && (
              <p className="text-xs xs:text-sm sm:text-base text-amber-700 font-storybook-serif mb-2">
                👆 Click the {animalSound} to hear its sound!
              </p>
            )}
          </div>
        </div>
      </div>
      
      {/* Next button at bottom right - show after narration completes AND (animal clicked + 7 seconds OR no animal sound) */}
      {showNext && canAdvanceScene && (!animalSound || showNextButton) && (
        <button
          onClick={handleNextClick}
          className="absolute bottom-4 xs:bottom-6 sm:bottom-8 right-4 xs:right-6 sm:right-8 z-20 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 active:scale-95 text-white text-base xs:text-lg sm:text-xl font-bold py-3 xs:py-4 sm:py-5 px-6 xs:px-8 sm:px-10 rounded-full shadow-2xl transform hover:scale-105 transition-all font-storybook animate-gentle-bounce"
        >
          Next →
        </button>
      )}
    </div>
  );
}

function ThoughtBubbleTitle({ title, narrative, word, missingIndex, animalId }: { title: string; narrative: string; word: string; missingIndex: number; animalId?: string }) {
  const { selectedLetter, showCelebration } = useForestGame();
  
  // Position adjustments for specific animals
  const getPositionClasses = () => {
    if (animalId === 'owl' || animalId === 'lion' || animalId === 'squirrel') {
      return ''; // Will use absolute positioning from left edge
    }
    return 'left-1/2 -translate-x-1/2'; // Default centered
  };
  
  const getAbsolutePosition = () => {
    if (animalId === 'lion') {
      return { left: '30%', transform: 'none' }; // 30% from left edge for lion
    }
    if (animalId === 'owl') {
      return { left: '30%', transform: 'none' }; // 30% from left edge for owl
    }
    if (animalId === 'squirrel') {
      return { left: '40%', transform: 'none' }; // 40% from left edge for squirrel
    }
    return {};
  };
  
  // Thought circle position adjustments
  const getThoughtCirclePosition = () => {
    if (animalId === 'owl' || animalId === 'lion' || animalId === 'squirrel') {
      return 'right-8 xs:right-12'; // Move to right side
    }
    return 'left-8 xs:left-12'; // Default left side
  };
  
  const getSmallThoughtCirclePosition = () => {
    if (animalId === 'owl' || animalId === 'lion' || animalId === 'squirrel') {
      return 'right-4 xs:right-6'; // Move to right side
    }
    return 'left-4 xs:left-6'; // Default left side
  };
  
  return (
    <div className={`absolute top-10 xs:top-12 sm:top-16 ${getPositionClasses()} z-20 max-w-md px-2 xs:px-4 w-full`} style={getAbsolutePosition()}>
      <div className="relative">
        {/* Thought bubble */}
        <div className="bg-white border-3 xs:border-4 border-amber-400 rounded-[3rem] p-4 xs:p-6 sm:p-8 shadow-2xl relative">
          <h2 className="text-base xs:text-lg sm:text-2xl font-bold text-amber-900 mb-3 font-storybook-title text-center">
            {title}
          </h2>
          {/* Word display with missing letter - stands out with boxes */}
          <div className="flex gap-1 xs:gap-2 items-center justify-center mb-3">
            {word.split('').map((letter, index) => (
              <div
                key={index}
                className={`
                  px-2 xs:px-3 py-1 xs:py-2 rounded-lg font-bold font-storybook-title text-xl xs:text-2xl sm:text-3xl
                  ${index === missingIndex 
                    ? showCelebration 
                      ? 'bg-gradient-to-br from-green-400 to-green-500 text-white border-2 border-green-600' 
                      : 'bg-gradient-to-br from-yellow-300 to-yellow-400 text-yellow-900 border-2 border-dashed border-yellow-600'
                    : 'bg-gradient-to-br from-amber-200 to-orange-200 text-amber-900 border-2 border-amber-400'
                  }
                `}
              >
                {index === missingIndex ? (
                  showCelebration ? selectedLetter : '_'
                ) : (
                  letter
                )}
              </div>
            ))}
          </div>
          <p className="text-xs xs:text-sm sm:text-base text-gray-700 font-storybook text-center">
            {narrative}
          </p>
        </div>
        {/* Small thought circles */}
        <div className={`absolute -bottom-6 ${getThoughtCirclePosition()}`}>
          <div className="w-4 h-4 xs:w-5 xs:h-5 bg-white border-2 xs:border-3 border-amber-400 rounded-full shadow-md"></div>
        </div>
        <div className={`absolute -bottom-10 ${getSmallThoughtCirclePosition()}`}>
          <div className="w-2 h-2 xs:w-3 xs:h-3 bg-white border-2 border-amber-400 rounded-full shadow-md"></div>
        </div>
      </div>
    </div>
  );
}

function WordDisplay() {
  const { currentScene, selectedLetter, showCelebration } = useForestGame();

  if (currentScene.type !== 'puzzle' || !currentScene.animal) {
    return null;
  }

  const { word, missingIndex } = currentScene.animal;

  return (
    <div className="absolute bottom-16 xs:bottom-20 sm:bottom-24 left-1/2 transform -translate-x-1/2 z-20 max-w-xl px-2 xs:px-4 w-full">
      <div className="flex gap-1 xs:gap-2 sm:gap-3 items-center justify-center">
        {word.split('').map((letter, index) => (
          <div
            key={index}
            className={`
              ${index === missingIndex 
                ? 'w-10 h-14 xs:w-12 xs:h-16 sm:w-16 sm:h-20 md:w-20 md:h-24 bg-gradient-to-br from-yellow-100 to-yellow-200 border-2 xs:border-3 sm:border-4 border-dashed border-yellow-500 rounded-lg xs:rounded-xl sm:rounded-2xl flex items-center justify-center text-xl xs:text-2xl sm:text-3xl md:text-4xl font-bold font-storybook-title shadow-inner' 
                : 'w-10 h-14 xs:w-12 xs:h-16 sm:w-16 sm:h-20 md:w-20 md:h-24 bg-gradient-to-br from-amber-100 to-amber-200 border-2 xs:border-3 sm:border-4 border-amber-500 rounded-lg xs:rounded-xl sm:rounded-2xl flex items-center justify-center text-xl xs:text-2xl sm:text-3xl md:text-4xl font-bold font-storybook-title text-amber-900 shadow-md'
              }
              ${index === missingIndex && showCelebration ? 'bg-gradient-to-br from-green-200 to-green-300 border-green-500' : ''}
              transition-all duration-500
            `}
          >
            {index === missingIndex ? (
              showCelebration ? (
                <span className="text-green-800">{selectedLetter}</span>
              ) : (
                <span className="text-yellow-700 text-2xl xs:text-3xl sm:text-4xl md:text-5xl">_</span>
              )
            ) : (
              letter
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// Celebration overlay removed per user request - celebration scenes (transitions) are kept

function FinalPage() {
  const { reset } = useForestGame();
  
  return (
    <div className="absolute inset-0 flex flex-col items-center z-20 px-4 xs:px-8">
      {/* Content positioned 10% from top */}
      <div className="text-center max-w-4xl mx-auto" style={{ paddingTop: '10vh' }}>
        {/* The End title */}
        <h1 
          className="font-storybook-title text-amber-900 mb-8 xs:mb-12 drop-shadow-lg"
          style={{
            fontSize: "clamp(2.5rem, 8vw, 6rem)",
            textShadow: "3px 3px 6px rgba(255,255,255,0.8), 2px 2px 4px rgba(0,0,0,0.2)",
          }}
        >
          The End
        </h1>
        
        {/* Narrative text */}
        <p 
          className="font-storybook-serif text-amber-800 max-w-2xl mx-auto leading-relaxed px-4"
          style={{
            fontSize: "clamp(1rem, 3vw, 1.5rem)",
            textShadow: "1px 1px 3px rgba(255,255,255,0.9)",
          }}
        >
          Benny and all his forest friends lived happily ever after in the magical forest!
        </p>
      </div>
      
      {/* Read Again button positioned 10% from bottom */}
      <div className="absolute left-1/2 transform -translate-x-1/2" style={{ bottom: '10vh' }}>
        <button
          onClick={reset}
          className="group relative px-12 py-5 font-storybook text-white rounded-2xl shadow-2xl transform transition-all duration-300 hover:scale-105 hover:shadow-3xl active:scale-95 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 border-3"
          style={{
            fontSize: "clamp(1.25rem, 4vw, 2rem)",
            borderColor: "#fbbf24",
          }}
        >
          <span className="relative z-10 drop-shadow-md font-bold">
            Read Again
          </span>
        </button>
      </div>
    </div>
  );
}

export default function GameUI() {
  const { currentScene, nextScene, phase, showCelebration, completedAnimals, canAdvanceScene } = useForestGame();
  const { toggleMute, isMuted, stopNarration } = useAudio();

  // Global keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.key.toLowerCase()) {
        case 'm':
          // Toggle mute
          toggleMute();
          break;
        case 'n':
        case 'escape':
          // Skip narration
          stopNarration();
          break;
        case 'arrowright':
          // Advance to next scene (if allowed)
          if (canAdvanceScene && (currentScene.type === 'intro' || currentScene.type === 'story' || currentScene.type === 'transition')) {
            nextScene();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [toggleMute, stopNarration, nextScene, canAdvanceScene, currentScene.type]);

  // Handle celebration/final scene
  if (currentScene.type === 'celebration' || phase === 'completed') {
    return <FinalPage />;
  }

  return (
    <>
      {/* Sound toggle button - top right */}
      <div className="absolute top-2 xs:top-4 sm:top-6 right-2 xs:right-4 sm:right-6 z-30">
        <button
          onClick={toggleMute}
          className={`w-10 h-10 xs:w-12 xs:h-12 sm:w-14 sm:h-14 rounded-full font-semibold transition-all shadow-lg flex items-center justify-center text-xs xs:text-sm sm:text-base font-storybook-title ${
            isMuted 
              ? "bg-gradient-to-br from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white" 
              : "bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white"
          }`}
          aria-label={isMuted ? "Unmute (press M)" : "Mute (press M)"}
        >
          {isMuted ? "OFF" : "ON"}
        </button>
      </div>

      {/* Progress indicator - top left */}
      {currentScene.type === 'puzzle' && (
        <div className="absolute top-2 xs:top-4 sm:top-6 left-2 xs:left-4 sm:left-6 z-20">
          <div className="bg-gradient-to-br from-white to-amber-50 rounded-lg xs:rounded-xl sm:rounded-2xl px-2 xs:px-3 sm:px-6 py-1.5 xs:py-2 sm:py-3 shadow-lg border-2 xs:border-3 border-amber-400">
            <div className="text-[10px] xs:text-xs sm:text-base font-bold text-amber-900 font-storybook">
              <span className="hidden sm:inline">Friends Helped: {completedAnimals.length}/5</span>
              <span className="sm:hidden">{completedAnimals.length}/5</span>
            </div>
          </div>
        </div>
      )}

      {/* Story page for intro/story/transition scenes */}
      {(currentScene.type === 'intro' || currentScene.type === 'story' || currentScene.type === 'transition') && (
        <StoryPage
          title={currentScene.title}
          text={currentScene.narrative}
          onNext={nextScene}
          showNext={true}
          animalSound={currentScene.animalSound}
          completedAnimals={currentScene.type === 'transition' ? completedAnimals : undefined}
        />
      )}

      {/* Puzzle page with thought bubble and letter selection */}
      {currentScene.type === 'puzzle' && currentScene.animal && (
        <>
          <ThoughtBubbleTitle 
            title={currentScene.title} 
            narrative={currentScene.narrative}
            word={currentScene.animal.word}
            missingIndex={currentScene.animal.missingIndex}
            animalId={currentScene.animal.id}
          />
          <LetterSelection />
        </>
      )}
    </>
  );
}
