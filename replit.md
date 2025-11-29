# Overview

This is an interactive educational storybook game built with React and Express that teaches children (ages 3-7) letter recognition and spelling through a magical forest adventure. Players meet various illustrated animal characters and complete word puzzles by clicking on letters to fill in missing characters. The application features a painted storybook aesthetic with hand-painted backgrounds, soft Winnie the Pooh-style illustrated animal icons, gentle animations, sound effects, and a narrative-driven progression system inspired by classic children's books like The Gruffalo and Guess How Much I Love You.

## Child-Friendly Design Principles (Ages 3-7)

The application is specifically designed with young children in mind:

**Large Touch Targets**: All interactive elements (buttons, letter tiles, animal icons) are sized generously (48-80px minimum) for easy tapping with small fingers.

**Simple Navigation**: Clear "Next" buttons with arrows, minimal navigation complexity, and intuitive flow from page to page.

**Positive Reinforcement**: Encouraging feedback messages ("You got it!", "Perfect!", "Amazing!"), gentle error sounds, and celebration animations.

**Visual Clarity**: High contrast text (dark text on light backgrounds), large fonts (16-24px minimum), rounded corners, and soft color palettes.

**Gentle Animations**: Smooth, non-jarring transitions (page turns, gentle bounces, soft fades) that feel like turning pages in a real book.

**Immediate Feedback**: Instant visual and audio responses to all interactions (letter clicks, button presses, animal sounds).

**Progressive Difficulty**: Starts with 4 letter options for first animal, increases to 5 for remaining animals.

**Accessible Icons**: Soft, approachable Winnie the Pooh-style animal portraits that match the realistic painted backgrounds while remaining gentle and non-threatening.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Technology Stack**: React 18 with TypeScript, using Vite as the build tool and bundler.

**UI Framework**: The application uses Radix UI primitives extensively for accessible, unstyled components, styled with Tailwind CSS for utility-first styling. The design system includes a comprehensive set of shadcn/ui components.

**State Management**: Zustand is used for state management with two primary stores:
- `useForestGame`: Manages game progression, scenes, score, letter selection, and completion status
- `useAudio`: Handles background music, sound effects, and mute/unmute functionality
- `useGame`: Controls overall game phase transitions (ready, playing, ended)

The stores use the `subscribeWithSelector` middleware for fine-grained reactivity.

**Component Structure**: The application follows a component-based architecture with clear separation:
- Game components (`ForestScene2D`, `GameUI`, `LetterTiles`) handle the core gameplay
- UI components in `client/src/components/ui/` provide reusable interface elements
- The main `App.tsx` orchestrates the overall application and audio initialization

**Visual Design**: The application features a hand-painted storybook aesthetic with:
- Hand-painted watercolor forest backgrounds with depth and atmospheric effects
- Illustrated animal characters (bunny, owl, bear, frog, lion, squirrel) in realistic painterly style
- Storybook typography using Google Fonts: Patrick Hand (body text), DM Serif Display (headings), and Chewy (titles)
- Gentle animations: floating fireflies, swaying elements, breathing backgrounds, animal-specific movements
- Soft page-turn transitions between scenes with warm lighting and vignette effects
- Painted textures and atmospheric overlays for authentic storybook feel

**Styling Approach**: CSS-in-JS through Tailwind with a custom design token system defined in `tailwind.config.ts`. The application uses custom storybook fonts (font-storybook, font-storybook-serif, font-storybook-title) and extensive custom keyframe animations for gentle, child-friendly movements. Visual assets are stored in `/client/public/storybook/` directory.

## Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript in ESM module format.

**Development Setup**: The server uses Vite middleware in development mode for hot module replacement and seamless client-server integration. Production builds bundle the server code separately using esbuild.

**Route Structure**: The application uses a placeholder route registration system in `server/routes.ts`. All API routes are prefixed with `/api`. Currently minimal backend functionality is implemented.

**Storage Layer**: An abstraction pattern is implemented through the `IStorage` interface with a `MemStorage` in-memory implementation. This provides CRUD operations for user data and can be easily swapped for a database-backed implementation.

**Request Logging**: Custom middleware logs API requests with timing information, truncating long responses for readability.

**Error Handling**: Centralized error handling middleware catches errors and returns appropriate HTTP status codes and messages.

## Data Storage Solutions

**Database ORM**: Drizzle ORM is configured for PostgreSQL with migrations stored in `./migrations` and schema defined in `shared/schema.ts`.

**Current Schema**: Defines a `users` table with id, username, and password fields. Includes Zod validation schemas for type-safe insertions.

**Database Provider**: Configured to use Neon Database serverless PostgreSQL (`@neondatabase/serverless`).

**Current Implementation**: The application currently uses in-memory storage (`MemStorage` class) rather than the configured database. This allows for rapid development and testing without database dependencies, with a clear migration path to persistent storage.

## External Dependencies

**UI Component Libraries**:
- Radix UI: Provides accessible, unstyled component primitives (accordion, dialog, dropdown, tabs, etc.)
- Tailwind CSS: Utility-first CSS framework with PostCSS for processing
- class-variance-authority & clsx: For conditional class name composition
- cmdk: Command palette component

**State & Data Management**:
- Zustand: Lightweight state management
- @tanstack/react-query: Server state management and caching
- Zod: Runtime type validation

**Graphics & Animation**:
- @react-three/fiber, @react-three/drei, @react-three/postprocessing: Three.js React integration (installed but not actively used in current 2D implementation)
- react-day-picker: Date picker component
- date-fns: Date manipulation utilities

**Development Tools**:
- Vite: Build tool and dev server
- TypeScript: Type safety
- esbuild: Production bundling for server
- tsx: TypeScript execution for development
- @replit/vite-plugin-runtime-error-modal: Enhanced error display in Replit environment
- vite-plugin-glsl: GLSL shader support for potential 3D graphics

**Database & Backend**:
- Drizzle ORM with drizzle-kit: Database schema management and migrations
- @neondatabase/serverless: Neon PostgreSQL driver
- Express: Web server framework
- connect-pg-simple: PostgreSQL session store (installed but not configured)

**Audio Support**: The application expects audio files in the `/public/sounds/` directory:
- Background music: `forest-ambient.mp3` ("Through the Whispering Trees") plays continuously at 13% volume from the landing page throughout the story
- Sound effects: `hit.mp3`, `success.mp3`
- Animal sounds: `owl.mp3`, `bear.mp3`, `frog.mp3`, `lion.mp3`, `squirrel.mp3` - played in transition scenes when users click on animal emojis

The application features narration using the Web Speech Synthesis API, which provides automated text-to-speech narration for each scene with a warm, child-friendly voice without requiring external API keys or services. In transition scenes, after the narration completes, users can click on the animal emoji to hear the relevant animal sound.

**Accessibility Features**: The application includes comprehensive accessibility support:
- **Keyboard Navigation**: Full keyboard support for navigating and selecting letters using arrow keys, Enter, and Space
- **Text-to-Speech for Letters**: Letters are spoken aloud when hovered or focused, helping children learn letter sounds
- **Visual Focus Indicators**: Green ring indicators show which letter is currently focused via keyboard navigation
- **Global Keyboard Shortcuts**: 
  - M: Toggle mute/unmute
  - N/Escape: Skip narration
  - Arrow Right: Advance to next scene (when available)
  - H/?: Display keyboard shortcuts help overlay
- **Screen Reader Support**: ARIA labels on interactive elements for assistive technology
- **Help Overlay**: Question mark button (❓) in top-right corner provides keyboard shortcut reference

**Font Assets**: Uses Inter font family via @fontsource/inter, with custom font JSON configuration for potential text rendering.