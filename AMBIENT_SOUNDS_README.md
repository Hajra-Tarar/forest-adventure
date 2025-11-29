# Ambient Sounds Guide

The storybook game now supports scene-based ambient sounds that change based on the environment. 

## Current Implementation

The audio system (`client/src/lib/stores/useAudio.tsx`) includes a `playSceneAmbient()` function that plays different ambient sounds for different scene types:

- **forest**: Birds chirping, gentle breeze
- **pond**: Water sounds, frogs  
- **sunset**: Evening crickets, soft wind

## Current Sound Files

Currently, all scenes use the same `background.mp3` file at a very low volume (0.08). The system is built to support multiple different ambient sounds.

## Adding New Ambient Sounds

To add scene-specific ambient sounds:

1. Add new sound files to `client/public/sounds/`:
   - `forest-ambient.mp3` - Forest birds and gentle breeze
   - `pond-ambient.mp3` - Water sounds, frogs croaking
   - `sunset-ambient.mp3` - Evening crickets, soft wind

2. Update the `ambientSounds` mapping in `client/src/lib/stores/useAudio.tsx`:

```typescript
const ambientSounds: Record<string, string> = {
  'forest': '/sounds/forest-ambient.mp3',
  'pond': '/sounds/pond-ambient.mp3',
  'sunset': '/sounds/sunset-ambient.mp3',
};
```

## Sound Requirements

- Format: MP3
- Volume: Will be played at 0.08 (8%) for subtle background ambience
- Loop: All ambient sounds loop continuously
- Duration: Recommended 30-60 seconds for seamless looping
- Style: Calm, soothing nature sounds suitable for children ages 3-6

## Recommended Free Sound Sources

- Freesound.org
- Pixabay Audio Library
- Incompetech (royalty-free)
- YouTube Audio Library

Make sure any sounds used are royalty-free or properly licensed.
