import { create } from "zustand";

interface AudioState {
  backgroundMusic: HTMLAudioElement | null;
  hitSound: HTMLAudioElement | null;
  successSound: HTMLAudioElement | null;
  currentAmbientSound: HTMLAudioElement | null;
  isMuted: boolean;
  currentNarration: SpeechSynthesisUtterance | null;
  
  // Setter functions
  setBackgroundMusic: (music: HTMLAudioElement) => void;
  setHitSound: (sound: HTMLAudioElement) => void;
  setSuccessSound: (sound: HTMLAudioElement) => void;
  
  // Control functions
  toggleMute: () => void;
  playHit: () => void;
  playSuccess: () => void;
  playBackgroundMusic: () => void;
  playSceneAmbient: (sceneType: string) => void;
  stopAmbient: () => void;
  playNarration: (text: string, onComplete?: () => void) => void;
  stopNarration: () => void;
  speakLetter: (letter: string) => void;
}

export const useAudio = create<AudioState>((set, get) => ({
  backgroundMusic: null,
  hitSound: null,
  successSound: null,
  currentAmbientSound: null,
  isMuted: false, // Start unmuted to auto-play narration
  currentNarration: null,
  
  setBackgroundMusic: (music) => set({ backgroundMusic: music }),
  setHitSound: (sound) => set({ hitSound: sound }),
  setSuccessSound: (sound) => set({ successSound: sound }),
  
  toggleMute: () => {
    const { isMuted, backgroundMusic } = get();
    const newMutedState = !isMuted;
    
    // Update the muted state
    set({ isMuted: newMutedState });
    
    // Control background music based on new mute state
    if (backgroundMusic) {
      if (newMutedState) {
        backgroundMusic.pause();
        console.log('Background music paused (muted)');
      } else {
        backgroundMusic.play().catch(error => {
          console.log('Background music play prevented:', error);
        });
        console.log('Background music resumed (unmuted)');
      }
    }
    
    // Log the change
    console.log(`Sound ${newMutedState ? 'muted' : 'unmuted'}`);
  },
  
  playHit: () => {
    const { hitSound, isMuted, backgroundMusic } = get();
    if (hitSound && !isMuted) {
      // Clone the sound to allow overlapping playback
      const soundClone = hitSound.cloneNode() as HTMLAudioElement;
      soundClone.volume = 0.3;
      
      // Temporarily duck background music
      if (backgroundMusic && !backgroundMusic.paused) {
        const originalVolume = backgroundMusic.volume;
        backgroundMusic.volume = originalVolume * 0.3;
        
        soundClone.addEventListener('ended', () => {
          if (backgroundMusic) {
            backgroundMusic.volume = originalVolume;
          }
        });
      }
      
      soundClone.play().catch(error => {
        console.log("Hit sound play prevented:", error);
      });
    } else if (isMuted) {
      console.log("Hit sound skipped (muted)");
    }
  },
  
  playSuccess: () => {
    const { successSound, isMuted, backgroundMusic } = get();
    if (successSound && !isMuted) {
      successSound.currentTime = 0;
      
      // Temporarily duck background music
      if (backgroundMusic && !backgroundMusic.paused) {
        const originalVolume = backgroundMusic.volume;
        backgroundMusic.volume = originalVolume * 0.3;
        
        setTimeout(() => {
          if (backgroundMusic) {
            backgroundMusic.volume = originalVolume;
          }
        }, 1000);
      }
      
      successSound.play().catch(error => {
        console.log("Success sound play prevented:", error);
      });
    } else if (isMuted) {
      console.log("Success sound skipped (muted)");
    }
  },
  
  playBackgroundMusic: () => {
    const { backgroundMusic } = get();
    console.log("playBackgroundMusic called. Music exists:", !!backgroundMusic);
    if (backgroundMusic) {
      console.log("Attempting to play background music, volume:", backgroundMusic.volume);
      backgroundMusic.play().then(() => {
        console.log("Background music started successfully!");
      }).catch(error => {
        console.error("Background music play prevented:", error);
      });
    } else {
      console.log("Background music audio object not set!");
    }
  },

  stopAmbient: () => {
    const { currentAmbientSound } = get();
    if (currentAmbientSound) {
      currentAmbientSound.pause();
      currentAmbientSound.currentTime = 0;
    }
  },

  playSceneAmbient: (sceneType: string) => {
    const { currentAmbientSound, isMuted } = get();
    
    // Stop current ambient sound
    if (currentAmbientSound) {
      currentAmbientSound.pause();
      currentAmbientSound.currentTime = 0;
    }
    
    // Map scene types to ambient sound files - using new whispering trees ambient
    const ambientSounds: Record<string, string> = {
      'forest': '/sounds/forest-ambient.mp3',  // Soft, whimsical forest ambience
      'pond': '/sounds/forest-ambient.mp3',    // Same peaceful sound for pond
      'sunset': '/sounds/forest-ambient.mp3',  // Same peaceful sound for sunset
    };
    
    const soundFile = ambientSounds[sceneType] || ambientSounds['forest'];
    
    // Create new ambient audio
    const ambient = new Audio(soundFile);
    ambient.loop = true;
    ambient.volume = 0.12; // Slightly higher volume for the new peaceful ambient track
    
    set({ currentAmbientSound: ambient });
    
    if (!isMuted) {
      ambient.play().catch(error => {
        console.log("Ambient sound play prevented:", error);
      });
      console.log(`Playing ${sceneType} ambient sounds`);
    }
  },
  
  playForestSound: () => {
    const { currentAmbientSound, isMuted } = get();
    if (currentAmbientSound) {
      if (isMuted) {
        currentAmbientSound.pause();
        console.log("Forest sounds paused (muted)");
        return;
      }
      
      currentAmbientSound.play().catch(error => {
        console.log("Forest sounds play prevented:", error);
      });
    }
  },

  playNarration: (text: string, onComplete?: () => void) => {
    const { isMuted } = get();
    
    // Stop any existing narration
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    
    if (isMuted) {
      console.log("Narration skipped (muted)");
      // Still call completion callback even if muted
      if (onComplete) onComplete();
      return;
    }

    // Check if Speech Synthesis is supported
    if (!window.speechSynthesis) {
      console.log("Speech synthesis not supported");
      if (onComplete) onComplete();
      return;
    }

    // Create new narration
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Configure voice settings for children's storybook narration
    utterance.rate = 0.75; // Slower and clearer for young children (ages 3-6)
    utterance.pitch = 1.15; // Slightly higher for warm, friendly children's narrator voice
    utterance.volume = 1.0;
    
    // Add completion callback
    utterance.onend = () => {
      console.log("Narration completed");
      if (onComplete) onComplete();
    };
    
    utterance.onerror = (event) => {
      console.error("Narration error:", event);
      if (onComplete) onComplete();
    };
    
    // Wait for voices to load, then select the best one for children
    const setVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      
      // Prioritize voices that work well for children's stories
      const preferredVoice = voices.find(voice => 
        // Try to find Google UK Female (excellent for children)
        voice.name.includes('Google UK English Female') ||
        voice.name.includes('Google US English Female') ||
        // macOS/iOS voices
        voice.name.includes('Samantha') ||
        voice.name.includes('Karen') ||
        voice.name.includes('Victoria') ||
        voice.name.includes('Moira') ||
        // Other female voices
        (voice.name.includes('Female') && voice.lang.startsWith('en')) ||
        (voice.name.toLowerCase().includes('female') && voice.lang.startsWith('en'))
      ) || voices.find(voice => voice.lang.startsWith('en'));
      
      if (preferredVoice) {
        utterance.voice = preferredVoice;
        console.log(`Using voice: ${preferredVoice.name}`);
      }
    };

    // Try to set voice immediately
    setVoice();
    
    // If voices aren't loaded yet, wait for them
    if (window.speechSynthesis.getVoices().length === 0) {
      window.speechSynthesis.onvoiceschanged = setVoice;
    }

    set({ currentNarration: utterance });
    
    window.speechSynthesis.speak(utterance);
    console.log(`Playing narration: "${text}"`);
  },

  stopNarration: () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      set({ currentNarration: null });
      console.log("Narration stopped");
    }
  },

  speakLetter: (letter: string) => {
    const { isMuted } = get();
    
    if (isMuted || !window.speechSynthesis) {
      return;
    }

    // Create short utterance for letter
    const utterance = new SpeechSynthesisUtterance(letter);
    utterance.rate = 0.8;
    utterance.pitch = 1.2;
    utterance.volume = 0.8;
    
    // Use a clear voice for letter pronunciation
    const voices = window.speechSynthesis.getVoices();
    const clearVoice = voices.find(voice => 
      voice.name.includes('Google UK English Female') ||
      voice.name.includes('Google US English Female') ||
      voice.name.includes('Samantha') ||
      voice.lang.startsWith('en')
    );
    
    if (clearVoice) {
      utterance.voice = clearVoice;
    }
    
    window.speechSynthesis.speak(utterance);
  }
}));
