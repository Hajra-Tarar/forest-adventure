import { Animal } from "../../lib/gameData";

interface StorybookAnimalProps {
  animal: Animal;
}

export default function StorybookAnimal({ animal }: StorybookAnimalProps) {
  const animalImages: Record<string, string> = {
    "Benny the Bunny": "/storybook/Transparent_Winnie_Pooh_style_bunny_99b574b7.png",
    "Oliver the Owl": "/storybook/Winnie_Pooh_style_owl_703a00b5.png",
    "Bella the Bear": "/storybook/Realistic_brown_bear_storybook_character_b29ef9cc.png",
    "Freddy the Frog": "/storybook/Winnie_Pooh_style_frog_4f8f0239.png",
    "Leo the Lion": "/storybook/Winnie_Pooh_style_lion_d9115dd6.png",
    "Samy the Squirrel": "/storybook/Winnie_Pooh_style_squirrel_7923ecdc.png",
  };

  const imageSrc = animalImages[animal.name];

  // Animal-specific animations
  const getAnimationClass = () => {
    if (animal.name.includes("Bunny")) return "animate-gentle-bounce";
    if (animal.name.includes("Owl")) return "animate-gentle-float";
    if (animal.name.includes("Bear")) return "animate-gentle-sway";
    if (animal.name.includes("Frog")) return "animate-gentle-hop";
    if (animal.name.includes("Lion")) return "animate-gentle-breathe";
    if (animal.name.includes("Squirrel")) return "animate-gentle-twitch";
    return "";
  };

  // Position animals on left or right side of screen - responsive
  const getPositionClass = () => {
    // Alternate between left and right with responsive positioning
    if (animal.name.includes("Bunny")) return "left-2 sm:left-4 md:left-8 top-1/2 transform -translate-y-1/2";
    if (animal.name.includes("Owl")) return "right-2 sm:right-4 md:right-8 top-1/4 sm:top-1/3";
    if (animal.name.includes("Bear")) return "left-2 sm:left-4 md:left-8 top-1/3";
    if (animal.name.includes("Frog")) return "right-2 sm:right-4 md:right-8 top-1/2 transform -translate-y-1/2";
    if (animal.name.includes("Lion")) return "left-2 sm:left-4 md:left-8 top-1/3";
    if (animal.name.includes("Squirrel")) return "right-2 sm:right-4 md:right-8 top-1/3";
    return "right-2 sm:right-4 md:right-8 top-1/2 transform -translate-y-1/2";
  };

  return (
    <div className={`absolute ${getPositionClass()} z-10`}>
      <div className={`relative ${getAnimationClass()}`}>
        <img
          src={imageSrc}
          alt={animal.name}
          className="object-contain drop-shadow-2xl"
          style={{
            width: "calc(8rem * var(--scale-factor))",
            height: "calc(8rem * var(--scale-factor))",
            minWidth: "6rem",
            minHeight: "6rem",
            maxWidth: "18rem",
            maxHeight: "18rem",
            filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.3))",
            mixBlendMode: "multiply",
          }}
        />
      </div>
    </div>
  );
}
