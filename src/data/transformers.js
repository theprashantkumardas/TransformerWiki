export const TRANSFORMERS = [
  // --- AUTOBOTS ---
  {
    id: '1',
    name: 'Optimus Prime',
    faction: 'Autobot',
    rank: 'Commander',
    image: 'https://images.unsplash.com/photo-1676534228087-a5066e2197e0?q=80&w=691&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: 'The noble leader of the Autobots. Optimus Prime is the strongest and most courageous of all Autobots. He believes freedom is the right of all sentient beings.',
    stats: { strength: 10, intelligence: 10, speed: 8, firepower: 10 }
  },
  {
    id: '2',
    name: 'Bumblebee',
    faction: 'Autobot',
    rank: 'Scout',
    image: 'https://images.unsplash.com/photo-1658233427331-088df3be7ad5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: 'Small, eager, and brave. Bumblebee acts as a messenger and spy. Due to his size, he dares to go where others cannot. He is the "little brother" of the Autobots.',
    stats: { strength: 2, intelligence: 8, speed: 4, firepower: 1 }
  },
  {
    id: '3',
    name: 'Grimlock',
    faction: 'Autobot',
    rank: 'Dinobot Leader',
    image: 'https://i.ytimg.com/vi/GMAghUorLnI/maxresdefault.jpg',
    description: 'The most powerful of the Dinobots. Cold and merciless to his enemies, but loyal to those he calls friends. He values strength above all else.',
    stats: { strength: 10, intelligence: 7, speed: 3, firepower: 8 }
  },
  {
    id: '4',
    name: 'Jazz',
    faction: 'Autobot',
    rank: 'Special Ops',
    image: 'https://tfwiki.net/mediawiki/images2/thumb/c/cf/MovieJazz_promorender.jpg/350px-MovieJazz_promorender.jpg',
    description: 'A connoisseur of Earth culture and music. Jazz is charismatic, clever, and often entrusted by Optimus Prime with highly sensitive missions.',
    stats: { strength: 5, intelligence: 9, speed: 7, firepower: 6 }
  },
  {
    id: '5',
    name: 'Ratchet',
    faction: 'Autobot',
    rank: 'Medic',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSSRDuK-pQqvcU6hLmhfSSL1JVIZh7002j6grBgOe54UGPR46o_5xFKM3J09posHWgYcwcmJM3GdVGeSOM-SMpYQFFfFGl-9UqVQSdh1A&s=10',
    description: 'The Autobot medic and mechanic. He prefers tools to weapons, but will fight bravely to protect his fellow Autobots. He is known for his dry wit.',
    stats: { strength: 4, intelligence: 9, speed: 4, firepower: 3 }
  },
  {
    id: '6',
    name: 'Ironhide',
    faction: 'Autobot',
    rank: 'Security',
    image: 'https://preview.redd.it/ttgkybmcwm6e1.jpeg?width=640&crop=smart&auto=webp&s=37c084bdf1bc019af989b98ebe18c434a1fa2fe8',
    description: 'The oldest and toughest of the Autobots. He is the bodyguard for Optimus Prime and has a skin made of trithyllium-steel alloy.',
    stats: { strength: 7, intelligence: 7, speed: 3, firepower: 7 }
  },
  {
    id: '7',
    name: 'Wheeljack',
    faction: 'Autobot',
    rank: 'Engineer',
    image: 'https://static.wikia.nocookie.net/transformers/images/e/ee/Dotm-que-film-nestbase.jpg/revision/latest?cb=20111121184608',
    description: 'The Autobots\' resident mad scientist. He is always inventing new gadgets and weapons—though they often explode during testing.',
    stats: { strength: 7, intelligence: 9, speed: 7, firepower: 6 }
  },

  // --- DECEPTICONS ---
  {
    id: '8',
    name: 'Megatron',
    faction: 'Decepticon',
    rank: 'Tyrant',
    image: 'https://images.unsplash.com/photo-1759267960211-5f445be05c93?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TWVnYXRyb24lMjB0cmFuc2Zvcm1lcnxlbnwwfHwwfHx8MA%3D%3D',
    description: 'The ruthless leader of the Decepticons. He seeks universal conquest and believes the strong should rule the weak. His fusion cannon is legendary.',
    stats: { strength: 10, intelligence: 10, speed: 4, firepower: 10 }
  },
  {
    id: '9',
    name: 'Starscream',
    faction: 'Decepticon',
    rank: 'Air Commander',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1erM0A3AW5i25kIAWa-qf3F_77paquWbYdw&s',
    description: 'Cunning, treacherous, and egotistical. Starscream seeks to usurp Megatron as the Decepticon leader but often fails due to his own arrogance.',
    stats: { strength: 7, intelligence: 9, speed: 10, firepower: 8 }
  },
  {
    id: '10',
    name: 'Soundwave',
    faction: 'Decepticon',
    rank: 'Communications',
    image: 'https://tfwiki.net/mediawiki/images2/thumb/1/1d/Rotf_soundwave_satellite_mode.jpg/375px-Rotf_soundwave_satellite_mode.jpg',
    description: 'The most loyal of Megatron\'s lieutenants. He intercepts signals across the galaxy and houses a team of cassette spies within his chest.',
    stats: { strength: 8, intelligence: 10, speed: 2, firepower: 6 }
  },
  {
    id: '11',
    name: 'Shockwave',
    faction: 'Decepticon',
    rank: 'Scientist / Guardian',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAm3SGdEKJm0NrkteAnyHQbQi2ncc2aGXPWA&s',
    description: 'A cold, logical machine. Shockwave governs Cybertron in Megatron\'s absence. He views emotion as a flaw and logic as the only path.',
    stats: { strength: 9, intelligence: 10, speed: 7, firepower: 9 }
  },
  {
    id: '12',
    name: 'Soundblaster',
    faction: 'Decepticon',
    rank: 'Specialist',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4JptLjFhwm7p4pHoynFCCiNZcAxqNrRcB5Q&s',
    description: 'A rebuilt and more powerful version of Soundwave. He is faster and even more efficient at gathering strategic intel on the Autobots.',
    stats: { strength: 8, intelligence: 10, speed: 5, firepower: 7 }
  },
  {
    id: '13',
    name: 'Blitzwing',
    faction: 'Decepticon',
    rank: 'Triple Changer',
    image: 'https://i.redd.it/pws9x6cc7orb1.png',
    description: 'A Master tactician whose split personality makes him unpredictable. He can transform into both a jet and a tank.',
    stats: { strength: 8, intelligence: 6, speed: 9, firepower: 8 }
  },
  {
    id: '14',
    name: 'Devastator',
    faction: 'Decepticon',
    rank: 'Warrior',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk-SXKCdjLC7W0ChKcCyysdUiM_MwsbdA17g&s',
    description: 'A giant gestalt warrior formed by the combination of the six Constructicons. He is a tower of pure destructive power.',
    stats: { strength: 10, intelligence: 2, speed: 1, firepower: 10 }
  }
];