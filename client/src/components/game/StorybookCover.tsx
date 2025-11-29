import { useEffect } from "react";
import { useForestGame } from "../../lib/stores/useForestGame";
import { useAudio } from "../../lib/stores/useAudio";

export default function StorybookCover() {
  const startGame = useForestGame((state) => state.startGame);
  const playBackgroundMusic = useAudio((state) => state.playBackgroundMusic);
  
  useEffect(() => {
    // Attempt to autoplay background music on page load
    // Note: Most browsers block autoplay until user interaction
    const attemptAutoplay = async () => {
      try {
        playBackgroundMusic();
        console.log("Background music autoplay attempted");
      } catch (error) {
        console.log("Autoplay blocked, will play on user interaction");
      }
    };
    
    attemptAutoplay();
  }, [playBackgroundMusic]);
  
  const handleStartGame = () => {
    // Ensure background music is playing on user interaction
    // This MUST happen synchronously for Safari compatibility
    console.log("Begin Adventure clicked - starting music");
    
    // Get the audio element directly from the store
    const { backgroundMusic } = useAudio.getState();
    if (backgroundMusic) {
      // Safari requires direct play() call in event handler
      const playPromise = backgroundMusic.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            console.log("Background music started successfully on Safari!");
          })
          .catch(error => {
            console.error("Background music play prevented:", error);
          });
      }
    }
    
    // Start game immediately - no delay needed
    startGame();
  };

  return (
    <div className="fixed inset-0 w-screen h-screen flex items-center justify-center overflow-hidden">
      {/* Background image - bunny looking into forest path */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/storybook/cover-background.png')",
        }}
      ></div>
      
      {/* Soft overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-900/20 via-transparent to-amber-900/40"></div>
      
      {/* Vignette effect */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/30"></div>
      
      {/* Book cover content */}
      <div className="relative z-10 text-center px-8 max-w-4xl mx-auto">
        {/* Title */}
        <h1 
          className="font-storybook-title text-amber-900 mb-6 drop-shadow-lg leading-tight"
          style={{
            fontSize: "clamp(2.5rem, 8vw, 6rem)",
            textShadow: "3px 3px 6px rgba(255,255,255,0.8), 2px 2px 4px rgba(0,0,0,0.2)",
          }}
        >
          Benny's Forest Adventure
        </h1>
        
        {/* Description */}
        <p 
          className="font-storybook-serif text-amber-800 mb-12 max-w-2xl mx-auto leading-relaxed"
          style={{
            fontSize: "clamp(1rem, 3vw, 1.5rem)",
            textShadow: "1px 1px 3px rgba(255,255,255,0.9)",
          }}
        >
          Join Benny the Bunny on a magical journey through the forest, helping animal friends discover their missing letters along the way.
        </p>
        
        {/* Begin button */}
        <button
          onClick={handleStartGame}
          className="group relative px-12 py-5 font-storybook text-white rounded-2xl shadow-2xl transform transition-all duration-300 hover:scale-105 hover:shadow-3xl active:scale-95 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 border-3"
          style={{
            fontSize: "clamp(1.25rem, 4vw, 2rem)",
            borderColor: "#fbbf24",
          }}
        >
          <span className="relative z-10 drop-shadow-md font-bold">
            Begin the Adventure
          </span>
        </button>
      </div>
    </div>
  );
}
