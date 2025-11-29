import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "@fontsource/inter";
import ForestScene2D from "./components/game/ForestScene2D";
import GameUI from "./components/game/GameUI";
import StorybookCover from "./components/game/StorybookCover";
import { useAudio } from "./lib/stores/useAudio";
import { useForestGame } from "./lib/stores/useForestGame";
import { useEffect } from "react";

const queryClient = new QueryClient();

function App() {
  const { setBackgroundMusic, setHitSound, setSuccessSound } = useAudio();
  const phase = useForestGame((state) => state.phase);

  useEffect(() => {
    console.log("Setting up audio files...");
    const bgMusic = new Audio("/sounds/forest-ambient.mp3");
    const hitSfx = new Audio("/sounds/hit.mp3");
    const successSfx = new Audio("/sounds/success.mp3");
    
    bgMusic.loop = true;
    bgMusic.volume = 0.13; // Soft background ambience at 13%
    
    // Preload the audio for Safari compatibility
    bgMusic.load();
    
    console.log("Background music object created:", bgMusic.src);
    console.log("Background music volume:", bgMusic.volume);
    
    // Add event listeners to debug
    bgMusic.addEventListener('canplay', () => {
      console.log("Background music ready to play");
    });
    bgMusic.addEventListener('error', (e) => {
      console.error("Background music error:", e);
    });
    bgMusic.addEventListener('loadeddata', () => {
      console.log("Background music loaded and ready");
    });
    
    setBackgroundMusic(bgMusic);
    setHitSound(hitSfx);
    setSuccessSound(successSfx);
  }, [setBackgroundMusic, setHitSound, setSuccessSound]);

  return (
    <QueryClientProvider client={queryClient}>
      {phase === "cover" ? (
        <StorybookCover />
      ) : (
        <div className="fixed inset-0 w-screen h-screen overflow-hidden bg-gradient-to-b from-sky-300 to-green-200">
          <ForestScene2D />
          <GameUI />
        </div>
      )}
    </QueryClientProvider>
  );
}

export default App;
