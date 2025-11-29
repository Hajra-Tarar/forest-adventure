import { useEffect, useState } from "react";
import { useForestGame } from "../../lib/stores/useForestGame";
import { useAudio } from "../../lib/stores/useAudio";
import StorybookAnimal from "./StorybookAnimals";

// Animated background elements
function AnimatedElements({ sceneType }: { sceneType: string }) {
  // Floating fireflies/butterflies
  if (sceneType === "forest") {
    return (
      <>
        <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-yellow-200 rounded-full opacity-70 animate-gentle-float"></div>
        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-yellow-300 rounded-full opacity-60 animate-gentle-float animation-delay-200"></div>
        <div className="absolute top-1/2 left-1/3 w-2.5 h-2.5 bg-yellow-200 rounded-full opacity-50 animate-gentle-float animation-delay-500"></div>
      </>
    );
  }
  
  // Gentle clouds
  if (sceneType === "sunset") {
    return (
      <>
        <div className="absolute top-12 left-12 w-32 h-12 bg-white/30 rounded-full animate-gentle-float blur-sm"></div>
        <div className="absolute top-20 right-16 w-40 h-14 bg-white/25 rounded-full animate-gentle-float animation-delay-300 blur-sm"></div>
      </>
    );
  }

  // Water ripples
  if (sceneType === "pond") {
    return (
      <>
        <div className="absolute bottom-32 left-1/3 w-16 h-16 border-4 border-blue-300/20 rounded-full animate-ripple"></div>
        <div className="absolute bottom-40 right-1/4 w-20 h-20 border-4 border-blue-300/15 rounded-full animate-ripple animation-delay-300"></div>
      </>
    );
  }

  return null;
}

// Storybook painted backgrounds
function PaintedBackground({ scene }: { scene: string }) {
  const backgrounds: Record<string, { image: string; type: string }> = {
    intro: { image: "/storybook/Magical_forest_daytime_background_842fe758.png", type: "forest" },
    owl: { image: "/storybook/scene-owl.png", type: "forest" },
    bear: { image: "/storybook/scene-bear.png", type: "forest" },
    frog: { image: "/storybook/scene-frog.png", type: "pond" },
    lion: { image: "/storybook/scene-lion.png", type: "sunset" },
    squirrel: { image: "/storybook/scene-squirrel.png", type: "forest" },
    "story-lion": { image: "/storybook/story-lion.png", type: "sunset" },
    "story-squirrel": { image: "/storybook/story-squirrel.png", type: "forest" },
    celebration: { image: "/storybook/scene-celebration.png", type: "sunset" },
  };

  const bg = backgrounds[scene] || backgrounds.intro;

  return (
    <>
      {/* Painted background image with texture overlay */}
      <div 
        className="absolute inset-0 w-full h-full animate-gentle-breathe"
        style={{
          backgroundImage: `url('${bg.image}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          filter: "brightness(1.05) contrast(1.05)",
          minHeight: "100vh",
          minWidth: "100vw",
        }}
      />
      
      {/* Subtle vignette for depth */}
      <div 
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.15) 100%)",
        }}
      />

      {/* Warm atmospheric overlay for storybook feel */}
      <div 
        className="absolute inset-0 w-full h-full pointer-events-none mix-blend-overlay opacity-20"
        style={{
          background: "linear-gradient(to bottom, rgba(255,248,220,0.3), rgba(255,235,205,0.2))",
        }}
      />

      {/* Animated elements */}
      <AnimatedElements sceneType={bg.type} />
    </>
  );
}

export default function ForestScene2D() {
  const { currentScene, phase, showCelebration } = useForestGame();
  const { playNarration, stopNarration } = useAudio();
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Play narration when scene changes
  useEffect(() => {
    // Stop previous narration
    stopNarration();
    
    // Mark narration as playing
    const { setNarrationPlaying, setCanAdvanceScene, currentScene: scene } = useForestGame.getState();
    setNarrationPlaying(true);
    setCanAdvanceScene(false);
    
    // Play new scene narration after a short delay (for page turn effect)
    const narrationTimer = setTimeout(() => {
      if (currentScene.narration) {
        playNarration(currentScene.narration, () => {
          // Narration completed
          setNarrationPlaying(false);
          setCanAdvanceScene(true);
          console.log("Narration finished - scene can now advance");
        });
      } else {
        // No narration, allow immediate advance
        setNarrationPlaying(false);
        setCanAdvanceScene(true);
      }
    }, 1000);

    return () => {
      clearTimeout(narrationTimer);
    };
  }, [currentScene, playNarration, stopNarration]);

  // Page turn transition effect
  useEffect(() => {
    setIsTransitioning(true);
    const timer = setTimeout(() => {
      setIsTransitioning(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [currentScene]);

  // Determine which background scene to show
  const getSceneKey = () => {
    if (currentScene.type === 'intro') {
      return 'intro';
    }
    
    if (currentScene.type === 'transition') {
      return 'intro';
    }
    
    if (currentScene.type === 'celebration' || phase === 'completed') {
      return 'celebration';
    }

    // For story and puzzle types, use the animal ID to get the specific background
    // For lion and squirrel, use different backgrounds for story vs puzzle pages
    const animalId = currentScene.animal?.id || 'intro';
    if ((animalId === 'lion' || animalId === 'squirrel') && currentScene.type === 'story') {
      return `story-${animalId}`;
    }
    return animalId;
  };

  const sceneKey = getSceneKey();

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Page turn transition overlay */}
      {isTransitioning && (
        <div className="absolute inset-0 bg-amber-50 z-50 animate-page-turn pointer-events-none" />
      )}

      {/* Painted storybook background */}
      <PaintedBackground scene={sceneKey} />
    </div>
  );
}
