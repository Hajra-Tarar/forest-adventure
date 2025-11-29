export interface Animal {
  id: string;
  name: string;
  description: string;
  word: string;
  missingLetter: string;
  missingIndex: number;
}

export interface GameScene {
  id: string;
  type: 'intro' | 'story' | 'puzzle' | 'transition' | 'celebration';
  title: string;
  narrative: string;
  narration?: string; // Audio narration text
  animal?: Animal;
  animalSound?: string; // Animal ID for sound file
  nextSceneDelay?: number;
}

export const animals: Animal[] = [
  {
    id: "owl",
    name: "Oliver the Owl",
    description: "Wise old owl",
    word: "OWL",
    missingLetter: "L",
    missingIndex: 2
  },
  {
    id: "bear",
    name: "Bella the Bear",
    description: "Big gentle bear",
    word: "BEAR",
    missingLetter: "A",
    missingIndex: 2
  },
  {
    id: "frog",
    name: "Freddy the Frog",
    description: "Happy green frog",
    word: "FROG",
    missingLetter: "G",
    missingIndex: 3
  },
  {
    id: "lion",
    name: "Leo the Lion",
    description: "Proud lion",
    word: "LION",
    missingLetter: "O",
    missingIndex: 2
  },
  {
    id: "squirrel",
    name: "Samy the Squirrel",
    description: "Playful squirrel",
    word: "SQUIRREL",
    missingLetter: "I",
    missingIndex: 3
  }
];

export const gameScenes: GameScene[] = [
  {
    id: "intro",
    type: "intro",
    title: "Benny's Letter Adventure",
    narrative: "Once upon a time, in a sunny forest, there lived a little bunny named Benny. Hop, hop, hop! Benny loved to help her friends. One bright morning, Benny heard a sound from up in a tree. \"Hoo-hoo! Help!\" called a voice. Who could it be?",
    narration: "Once upon a time, in a sunny forest, there lived a little bunny named Benny. Hop, hop, hop! Benny loved to help her friends. One bright morning, Benny heard a sound from up in a tree. \"Hoo-hoo! Help!\" called a voice. Who could it be?",
    nextSceneDelay: 5000
  },
  {
    id: "story-owl",
    type: "story",
    title: "Who Am I?",
    narrative: "Benny looked up in the tree. A friend was there! \"Hello, Benny!\" the friend said. \"Hoo-hoo! I can fly in the night. I have big round eyes. I say hoo-hoo! Who am I? Can you help me spell my name?\" Benny smiled. \"Of course! Let's find out together!\"",
    narration: "Benny looked up in the tree. A friend was there! \"Hello, Benny!\" the friend said. \"Hoo-hoo! I can fly in the night. I have big round eyes. I say hoo-hoo! Who am I? Can you help me spell my name?\" Benny smiled. \"Of course! Let's find out together!\"",
    animal: animals[0]
  },
  {
    id: "puzzle-owl",
    type: "puzzle",
    title: "Help Spell the Word!",
    narrative: "Let's say it together: OW-LLLL. What letter makes the LLLL sound?",
    narration: "Let's say it together: OW-LLLL. What letter makes the LLLL sound?",
    animal: animals[0]
  },
  {
    id: "transition-1",
    type: "transition",
    title: "Yes! I'm an Owl!",
    narrative: "\"Yes! The letter L!\" hooted the friend. \"O-W-L! OWL! I'm an owl! You did it!\" Oliver the Owl was so happy! He flapped his wings and danced on his branch. \"Thank you, Benny! You're the best!\" Benny waved goodbye and hopped down the path. Who will she meet next?",
    narration: "\"Yes! The letter L!\" hooted the friend. \"O-W-L! OWL! I'm an owl! You did it!\" Oliver the Owl was so happy! He flapped his wings and danced on his branch. \"Thank you, Benny! You're the best!\" Benny waved goodbye and hopped down the path. Who will she meet next?",
    animalSound: "owl",
    nextSceneDelay: 3000
  },
  {
    id: "story-bear",
    type: "story",
    title: "Who Am I?",
    narrative: "Hop, hop, hop! Benny came to a river. A big friend sat by the water. \"Hi, Benny!\" the friend said. \"I'm big and brown. I like honey and berries. I sleep in the winter. Who am I? Can you help me spell my name?\" \"Sure!\" said Benny. \"Let's find it together!\"",
    narration: "Hop, hop, hop! Benny came to a river. A big friend sat by the water. \"Hi, Benny!\" the friend said. \"I'm big and brown. I like honey and berries. I sleep in the winter. Who am I? Can you help me spell my name?\" \"Sure!\" said Benny. \"Let's find it together!\"",
    animal: animals[1]
  },
  {
    id: "puzzle-bear",
    type: "puzzle",
    title: "Help Spell the Word!",
    narrative: "Let's say it: BEH-AIR. What letter makes the AIR sound?",
    narration: "Let's say it: BEH-AIR. What letter makes the AIR sound?",
    animal: animals[1]
  },
  {
    id: "transition-2",
    type: "transition",
    title: "Yes! I'm a Bear!",
    narrative: "\"Hooray! The letter A!\" said the friend. \"B-E-A-R! BEAR! I'm a bear! You did it!\" Bella the Bear was so happy! She drew her name in the sand with her big paw. Then she gave Benny a big, soft bear hug. \"Thank you, Benny!\" Off hopped Benny to help more friends!",
    narration: "\"Hooray! The letter A!\" said the friend. \"B-E-A-R! BEAR! I'm a bear! You did it!\" Bella the Bear was so happy! She drew her name in the sand with her big paw. Then she gave Benny a big, soft bear hug. \"Thank you, Benny!\" Off hopped Benny to help more friends!",
    animalSound: "bear",
    nextSceneDelay: 3000
  },
  {
    id: "story-frog",
    type: "story",
    title: "Who Am I?",
    narrative: "Hop, hop, hop! Benny came to a pond with pretty flowers. A friend sat on a big green leaf. \"Ribbit! Ribbit! Hi, Benny!\" the friend said. \"I'm green! I can jump and swim! I say ribbit! I like to sit on lily pads! Who am I? Can you help me spell my name?\" \"Let's try together!\" said Benny.",
    narration: "Hop, hop, hop! Benny came to a pond with pretty flowers. A friend sat on a big green leaf. \"Ribbit! Ribbit! Hi, Benny!\" the friend said. \"I'm green! I can jump and swim! I say ribbit! I like to sit on lily pads! Who am I? Can you help me spell my name?\" \"Let's try together!\" said Benny.",
    animal: animals[2]
  },
  {
    id: "puzzle-frog",
    type: "puzzle",
    title: "Help Spell the Word!",
    narrative: "Say FRRR-OGG. What sound is at the end?",
    narration: "Say FRRR-OGG. What sound is at the end?",
    animal: animals[2]
  },
  {
    id: "transition-3",
    type: "transition",
    title: "Yes! I'm a Frog!",
    narrative: "\"Yes! The letter G!\" croaked the friend. \"F-R-O-G! FROG! I'm a frog! You're so smart!\" Freddy the Frog jumped up high and... SPLASH! He landed in the water! Splash, splash, splash! All the baby frogs clapped. \"Thank you, Benny!\" said Freddy. Benny giggled and hopped away to help more friends.",
    narration: "\"Yes! The letter G!\" croaked the friend. \"F-R-O-G! FROG! I'm a frog! You're so smart!\" Freddy the Frog jumped up high and... SPLASH! He landed in the water! Splash, splash, splash! All the baby frogs clapped. \"Thank you, Benny!\" said Freddy. Benny giggled and hopped away to help more friends.",
    animalSound: "frog",
    nextSceneDelay: 3000
  },
  {
    id: "story-lion",
    type: "story",
    title: "Who Am I?",
    narrative: "Hop, hop, hop! Benny came to a sunny meadow. A friend sat on a big rock. \"Hello, Benny!\" the friend roared in a big voice. \"I have a big fluffy mane! I'm the king of the animals! I go ROAR! Who am I? Can you help me spell my name?\" Benny thought hard. \"Don't worry! We'll figure it out!\"",
    narration: "Hop, hop, hop! Benny came to a sunny meadow. A friend sat on a big rock. \"Hello, Benny!\" the friend roared in a big voice. \"I have a big fluffy mane! I'm the king of the animals! I go ROAR! Who am I? Can you help me spell my name?\" Benny thought hard. \"Don't worry! We'll figure it out!\"",
    animal: animals[3]
  },
  {
    id: "puzzle-lion",
    type: "puzzle",
    title: "Help Spell the Word!",
    narrative: "Let's say it together: LI-ON. What sound is in the middle?",
    narration: "Let's say it together: LI-ON. What sound is in the middle?",
    animal: animals[3]
  },
  {
    id: "transition-4",
    type: "transition",
    title: "Yes! I'm a Lion!",
    narrative: "\"Perfect! The letter O!\" roared the friend. \"L-I-O-N! LION! I'm a lion! You did it!\" Leo the Lion stood up tall and went ROAR! It was a happy roar! \"You're wonderful, Benny! Thank you!\" he said. Benny smiled and waved. One more friend to help!",
    narration: "\"Perfect! The letter O!\" roared the friend. \"L-I-O-N! LION! I'm a lion! You did it!\" Leo the Lion stood up tall and went ROAR! It was a happy roar! \"You're wonderful, Benny! Thank you!\" he said. Benny smiled and waved. One more friend to help!",
    animalSound: "lion",
    nextSceneDelay: 3000
  },
  {
    id: "story-squirrel",
    type: "story",
    title: "Who Am I?",
    narrative: "Hop, hop, hop! Benny looked up in a big tree. A friend with a fluffy tail sat there! \"Hi, Benny!\" the friend said. \"I'm small and quick! I have a big fluffy tail! I like to collect acorns! I live in trees! Who am I? My name is long! Can you help me spell it?\" Benny said, \"Of course! Let's figure it out!\"",
    narration: "Hop, hop, hop! Benny looked up in a big tree. A friend with a fluffy tail sat there! \"Hi, Benny!\" the friend said. \"I'm small and quick! I have a big fluffy tail! I like to collect acorns! I live in trees! Who am I? My name is long! Can you help me spell it?\" Benny said, \"Of course! Let's figure it out!\"",
    animal: animals[4]
  },
  {
    id: "puzzle-squirrel",
    type: "puzzle",
    title: "Help Spell the Word!",
    narrative: "Let's try: SKWIRR-EL. Listen carefully. What letter is missing?",
    narration: "Let's try: SKWIRR-EL. Listen carefully. What letter is missing?",
    animal: animals[4]
  },
  {
    id: "transition-5",
    type: "transition",
    title: "Yes! I'm a Squirrel!",
    narrative: "\"Yay! The letter I!\" squeaked the friend. \"S-Q-U-I-R-R-E-L! SQUIRREL! I'm a squirrel! You did it!\" Samy the Squirrel was so happy she did a flip! Her fluffy tail went round and round! \"Thank you, Benny! You're the best!\" Benny waved goodbye and smiled. What an amazing day helping all her friends!",
    narration: "\"Yay! The letter I!\" squeaked the friend. \"S-Q-U-I-R-R-E-L! SQUIRREL! I'm a squirrel! You did it!\" Samy the Squirrel was so happy she did a flip! Her fluffy tail went round and round! \"Thank you, Benny! You're the best!\" Benny waved goodbye and smiled. What an amazing day helping all her friends!",
    animalSound: "squirrel",
    nextSceneDelay: 3000
  },
  {
    id: "celebration-story",
    type: "transition",
    title: "The Best Day Ever!",
    narrative: "Hop, hop, hop! Benny came home to her cozy burrow. The sun was going down. The sky turned pink and orange. Guess what? All her friends came to visit! Oliver the Owl flew down. Bella the Bear brought honey. Freddy the Frog hopped over. Leo the Lion walked up with a smile. And Samy the Squirrel brought yummy acorns! \"Thank you, Benny!\" they all said together. They played and laughed under the pretty stars. Everyone could spell their names now! Benny felt so happy. \"I love my friends!\" she said. \"And I love letters too! Letters help us learn and share!\" All the animals cheered. It was the best day ever in the forest!",
    narration: "Hop, hop, hop! Benny came home to her cozy burrow. The sun was going down. The sky turned pink and orange. Guess what? All her friends came to visit! Oliver the Owl flew down. Bella the Bear brought honey. Freddy the Frog hopped over. Leo the Lion walked up with a smile. And Samy the Squirrel brought yummy acorns! \"Thank you, Benny!\" they all said together. They played and laughed under the pretty stars. Everyone could spell their names now! Benny felt so happy. \"I love my friends!\" she said. \"And I love letters too! Letters help us learn and share!\" All the animals cheered. It was the best day ever in the forest!",
    nextSceneDelay: 3000
  },
  {
    id: "celebration",
    type: "celebration",
    title: "The End",
    narrative: "Benny and all his forest friends lived happily ever after in the magical forest!",
    narration: "Benny and all his forest friends lived happily ever after in the magical forest!"
  }
];

export const letterTiles = [
  "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M",
  "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"
];
