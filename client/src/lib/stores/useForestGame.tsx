import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { gameScenes, type GameScene } from "../gameData";

export type GamePhase = "cover" | "playing" | "completed";

interface ForestGameState {
  phase: GamePhase;
  currentSceneIndex: number;
  currentScene: GameScene;
  showCelebration: boolean;
  completedAnimals: string[];
  selectedLetter: string | null;
  score: number;
  isNarrationPlaying: boolean;
  canAdvanceScene: boolean;
  
  // Actions
  startGame: () => void;
  nextScene: () => void;
  selectLetter: (letter: string) => void;
  checkAnswer: (letter: string) => boolean;
  reset: () => void;
  setNarrationPlaying: (playing: boolean) => void;
  setCanAdvanceScene: (canAdvance: boolean) => void;
}

export const useForestGame = create<ForestGameState>()(
  subscribeWithSelector((set, get) => ({
    phase: "cover",
    currentSceneIndex: 0,
    currentScene: gameScenes[0],
    showCelebration: false,
    completedAnimals: ['bunny'], // Benny is always discovered from the start
    selectedLetter: null,
    score: 0,
    isNarrationPlaying: false,
    canAdvanceScene: false,
    
    startGame: () => {
      set({ 
        phase: "playing",
        currentSceneIndex: 0,
        currentScene: gameScenes[0]
      });
    },
    
    nextScene: () => {
      const { currentSceneIndex, canAdvanceScene } = get();
      
      // Only allow scene advance if narration has completed or if manually triggered
      if (!canAdvanceScene) {
        console.log("Cannot advance - narration still playing");
        return;
      }
      
      const nextIndex = currentSceneIndex + 1;
      
      if (nextIndex < gameScenes.length) {
        set({ 
          currentSceneIndex: nextIndex,
          currentScene: gameScenes[nextIndex],
          showCelebration: false,
          selectedLetter: null,
          canAdvanceScene: false // Reset for next scene
        });
      } else {
        set({ phase: "completed" });
      }
    },
    
    setNarrationPlaying: (playing: boolean) => {
      set({ isNarrationPlaying: playing });
    },
    
    setCanAdvanceScene: (canAdvance: boolean) => {
      set({ canAdvanceScene: canAdvance });
    },
    
    selectLetter: (letter: string) => {
      set({ selectedLetter: letter });
    },
    
    checkAnswer: (letter: string) => {
      const { currentScene, completedAnimals, score } = get();
      
      if (currentScene.animal && letter === currentScene.animal.missingLetter) {
        const newCompleted = [...completedAnimals, currentScene.animal.id];
        const newScore = score + 100;
        
        set({ 
          completedAnimals: newCompleted, 
          score: newScore,
          selectedLetter: letter,
          showCelebration: true,
          canAdvanceScene: true // Allow immediate advance for character scenes
        });
        
        // Auto-advance to next scene after celebration (can skip narration for character scenes)
        setTimeout(() => {
          get().nextScene();
        }, 3000);
        
        return true;
      }
      
      return false;
    },
    
    reset: () => {
      set({
        phase: "cover",
        currentSceneIndex: 0,
        currentScene: gameScenes[0],
        showCelebration: false,
        completedAnimals: ['bunny'], // Benny is always discovered from the start
        selectedLetter: null,
        score: 0,
        isNarrationPlaying: false,
        canAdvanceScene: false
      });
    }
  }))
);
