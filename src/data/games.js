export const games = [
  {
    id: "cyberpunk-2088",
    title: "Cyberpunk 2088: Neon Genesis",
    description: "Cyberpunk 2088: Neon Genesis is an open-world, action-adventure RPG set in the megalopolis of Night Haven, a power-hungry corporate city obsessed with glamour, modification, and cybernetic enhancements.",
    price: 59.99,
    discountPercentage: 20,
    category: "RPG",
    platform: ["PC", "PS5", "Xbox Series X"],
    releaseDate: "2024-11-12",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "Ray Tracing", "Cloud Saves", "Controller Support"],
    reviews: [
      { id: 1, username: "V_Netrunner", rating: 5, comment: "Absolutely immersive. The city feels alive and the graphics are next-gen!", date: "2024-11-15" },
      { id: 2, username: "RetroGamer99", rating: 4, comment: "Amazing story, though ran into a few minor bugs. Still highly recommend.", date: "2024-11-18" }
    ]
  },
  {
    id: "shadow-of-valhalla",
    title: "Shadow of Valhalla",
    description: "Conquer the Norse realms in this brutal, souls-like action RPG. Play as a resurrected Viking warrior searching for revenge against corrupt deities.",
    price: 49.99,
    discountPercentage: 15,
    category: "Action",
    platform: ["PC", "PS5"],
    releaseDate: "2023-08-24",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "Controller Support", "Steam Achievements"],
    reviews: [
      { id: 1, username: "OdinSon", rating: 5, comment: "The combat is tight and challenging. Best Norse game in years.", date: "2023-09-01" }
    ]
  },
  {
    id: "stellar-odyssey",
    title: "Stellar Odyssey",
    description: "Embark on an epic space-exploration RPG. Captain your ship, recruit a diverse crew, and discover alien mysteries in a procedurally generated galaxy.",
    price: 69.99,
    discountPercentage: 0,
    category: "Adventure",
    platform: ["PC", "Xbox Series X", "macOS"],
    releaseDate: "2025-02-10",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "Co-op", "Cloud Saves"],
    reviews: [
      { id: 1, username: "CosmoExplorer", rating: 4, comment: "Beautiful art style and infinite exploration. Can get repetitive, but great fun.", date: "2025-02-15" }
    ]
  },
  {
    id: "tactical-breach",
    title: "Tactical Breach: Siege",
    description: "A fast-paced, tactical 5v5 shooter focusing on close-quarters combat, destructible environments, and team coordination.",
    price: 29.99,
    discountPercentage: 50,
    category: "Shooter",
    platform: ["PC", "PS5", "Xbox Series X"],
    releaseDate: "2022-04-18",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1553481187-be93c21490a9?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Multiplayer", "Co-op", "In-game Chat"],
    reviews: [
      { id: 1, username: "AimGod_FPS", rating: 5, comment: "Insanely competitive. Best shooter mechanics on the market.", date: "2022-05-01" }
    ]
  },
  {
    id: "anno-colony",
    title: "Anno Colony 3000",
    description: "Build, manage, and defend a futuristic mega-city. Navigate diplomatic tensions, climate changes, and resource demands in this deep simulation strategy game.",
    price: 39.99,
    discountPercentage: 10,
    category: "Strategy",
    platform: ["PC", "macOS"],
    releaseDate: "2023-09-15",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "Multiplayer", "Cloud Saves"],
    reviews: [
      { id: 1, username: "MayorBob", rating: 5, comment: "Incredibly deep economic systems. Kept me up until 3 AM!", date: "2023-10-05" }
    ]
  },
  {
    id: "neon-rider",
    title: "Neon Rider: Overdrive",
    description: "An arcade racing game featuring synthwave beats, high-speed anti-gravity vehicles, and stunning neon aesthetics.",
    price: 19.99,
    discountPercentage: 30,
    category: "Sports & Racing",
    platform: ["PC", "PS5", "Xbox Series X", "Nintendo Switch"],
    releaseDate: "2023-01-20",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "Multiplayer", "Controller Support", "Splitscreen"],
    reviews: [
      { id: 1, username: "SynthRider", rating: 5, comment: "The music syncs perfectly with the speed! Adrenaline rush!", date: "2023-01-22" }
    ]
  },
  {
    id: "lost-in-hollow",
    title: "Lost in the Hollow",
    description: "A dark, atmospheric indie platformer. Guide a small spirit through a haunting forest using light-shifting abilities.",
    price: 14.99,
    discountPercentage: 0,
    category: "Indie",
    platform: ["PC", "PS5", "Nintendo Switch", "macOS"],
    releaseDate: "2024-05-02",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "Controller Support", "Steam Achievements"],
    reviews: [
      { id: 1, username: "IndieLover", rating: 5, comment: "A masterpiece of storytelling and atmosphere. Made me cry.", date: "2024-05-10" }
    ]
  },
  {
    id: "medieval-dynasty",
    title: "Medieval Dynasty: Kingdoms",
    description: "Live the life of a peasant in the middle ages, build a thriving village, establish your dynasty, and govern your people.",
    price: 34.99,
    discountPercentage: 25,
    category: "Simulation",
    platform: ["PC", "PS5", "Xbox Series X"],
    releaseDate: "2021-09-23",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "Cloud Saves", "Co-op"],
    reviews: [
      { id: 1, username: "FarmerJoe", rating: 4, comment: "Relaxing yet deep simulator. Great progression loop.", date: "2021-10-01" }
    ]
  },
  {
    id: "apex-legends-mock",
    title: "Project Apex: Warzone",
    description: "Drop, loot, and adapt in a free-to-play battle royale featuring squads of legendary characters fighting for glory on the frontier.",
    price: 0.00,
    discountPercentage: 0,
    category: "Shooter",
    platform: ["PC", "PS5", "Xbox Series X"],
    releaseDate: "2020-02-04",
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Multiplayer", "Controller Support", "In-game Chat"],
    reviews: [
      { id: 1, username: "ApexHunter", rating: 4, comment: "Fast gameplay and great mechanics. Best BR.", date: "2020-03-01" }
    ]
  },
  {
    id: "chronicles-of-elysium",
    title: "Chronicles of Elysium",
    description: "An anime-styled JRPG with breathtaking visual storytelling, dynamic turn-based combat, and a massive fantasy world to uncover.",
    price: 49.99,
    discountPercentage: 10,
    category: "RPG",
    platform: ["PC", "PS5", "Nintendo Switch"],
    releaseDate: "2024-03-10",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "Controller Support", "Cloud Saves"],
    reviews: [
      { id: 1, username: "WeebWarrior", rating: 5, comment: "The visuals and music are phenomenal. Feels like playing an anime movie.", date: "2024-03-15" }
    ]
  },
  {
    id: "deadly-depths",
    title: "Deadly Depths: Submerged",
    description: "Explore the dark, freezing depths of an alien ocean. Craft, build bases, and survive dangerous marine fauna in this underwater survival simulator.",
    price: 29.99,
    discountPercentage: 20,
    category: "Adventure",
    platform: ["PC", "PS5", "macOS"],
    releaseDate: "2023-05-14",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "VR Support", "Controller Support"],
    reviews: [
      { id: 1, username: "SubMariner", rating: 5, comment: "Terrifying and gorgeous at the same time. Must-play!", date: "2023-05-20" }
    ]
  },
  {
    id: "shadow-assassin",
    title: "Shadow Assassin: Shinobi",
    description: "A stealth-action game set in Sengoku-era Japan. Strike from the shadows, utilize ninja tools, and defeat warlords to avenge your clan.",
    price: 59.99,
    discountPercentage: 40,
    category: "Action",
    platform: ["PC", "PS5", "Xbox Series X"],
    releaseDate: "2022-10-11",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "Ray Tracing", "Steam Achievements"],
    reviews: [
      { id: 1, username: "ShinobiX", rating: 5, comment: "Perfect stealth mechanics. The level designs are masterpieces.", date: "2022-10-20" }
    ]
  },
  {
    id: "stellaris-command",
    title: "Stellaris Command: Alliance",
    description: "Command a space-faring empire. Negotiate, colonize, research, and fight in a grand real-time strategy game set in deep space.",
    price: 49.99,
    discountPercentage: 0,
    category: "Strategy",
    platform: ["PC", "macOS"],
    releaseDate: "2024-09-01",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "Multiplayer", "Cloud Saves"],
    reviews: [
      { id: 1, username: "GrandGeneral", rating: 4, comment: "Complex systems, deep lore, infinite replayability. A bit slow for casuals.", date: "2024-09-10" }
    ]
  },
  {
    id: "dirt-rally-extreme",
    title: "Dirt Rally: Extreme Overdrive",
    description: "Get behind the wheel of iconic off-road rally cars. Push your driving skills to the limit across challenging tracks in this hyper-realistic racing simulation.",
    price: 39.99,
    discountPercentage: 35,
    category: "Sports & Racing",
    platform: ["PC", "PS5", "Xbox Series X"],
    releaseDate: "2023-06-30",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "Multiplayer", "Controller Support", "VR Support"],
    reviews: [
      { id: 1, username: "RallyKing", rating: 5, comment: "The physics engine is so realistic. Works amazing with a racing wheel.", date: "2023-07-02" }
    ]
  },
  {
    id: "island-farm-co",
    title: "Island Farm Co.",
    description: "A cozy farm simulator set on a tropical island. Grow crops, look after exotic animals, fish, and build a peaceful life with the locals.",
    price: 19.99,
    discountPercentage: 10,
    category: "Simulation",
    platform: ["PC", "Nintendo Switch", "macOS"],
    releaseDate: "2023-11-22",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "Co-op", "Controller Support"],
    reviews: [
      { id: 1, username: "CozyCat", rating: 5, comment: "Pure relaxation. The perfect game to wind down after a long day.", date: "2023-11-25" }
    ]
  },
  {
    id: "void-wanderer",
    title: "Void Wanderer",
    description: "A roguelike deckbuilding game where you traverse space portals, battle cosmic entities, and draft powerful alien cards to survive.",
    price: 19.99,
    discountPercentage: 15,
    category: "Indie",
    platform: ["PC", "macOS", "Nintendo Switch"],
    releaseDate: "2024-07-15",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "Cloud Saves", "Steam Achievements"],
    reviews: [
      { id: 1, username: "CardSlinger", rating: 5, comment: "So addictive! Every run is completely unique. The synergies are insane.", date: "2024-07-20" }
    ]
  },
  {
    id: "dungeon-delver",
    title: "Dungeon Delver: Dark Alliance",
    description: "Gather your friends in this 4-player co-op hack and slash. Explore ancient catacombs, defeat massive beasts, and loot legendary weapons.",
    price: 24.99,
    discountPercentage: 25,
    category: "Action",
    platform: ["PC", "PS5", "Xbox Series X", "Nintendo Switch"],
    releaseDate: "2022-12-05",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Co-op", "Multiplayer", "Controller Support"],
    reviews: [
      { id: 1, username: "LootGoblin", rating: 4, comment: "Fun with friends, although playing solo can be challenging.", date: "2022-12-10" }
    ]
  },
  {
    id: "chronicles-of-magic",
    title: "Chronicles of Magic: Wizardry",
    description: "Attend a prestigious academy of magic, learn powerful spells, uncover ancient secrets, and duel dark wizards in this open-world RPG.",
    price: 59.99,
    discountPercentage: 0,
    category: "RPG",
    platform: ["PC", "PS5", "Xbox Series X"],
    releaseDate: "2024-02-05",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "Controller Support", "Ray Tracing"],
    reviews: [
      { id: 1, username: "PotterHead", rating: 5, comment: "The spellcasting mechanism is so satisfying! Beautiful world.", date: "2024-02-12" }
    ]
  },
  {
    id: "survival-z",
    title: "Survival Z: Apocalypse",
    description: "A gritty post-apocalyptic survival game. Scavenge for supplies, build secure fortifications, and survive hordes of infected in an expansive open world.",
    price: 39.99,
    discountPercentage: 50,
    category: "Action",
    platform: ["PC", "PS5"],
    releaseDate: "2021-03-12",
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Co-op", "Singleplayer", "Multiplayer"],
    reviews: [
      { id: 1, username: "ZombieSlayer", rating: 4, comment: "Terrifying night cycle! Building bases with friends is the best part.", date: "2021-03-20" }
    ]
  },
  {
    id: "future-football",
    title: "Future Football 2090",
    description: "Experience football evolved. Play with cybernetically augmented athletes, dynamic holographic pitches, and custom jet boosters.",
    price: 59.99,
    discountPercentage: 10,
    category: "Sports & Racing",
    platform: ["PC", "PS5", "Xbox Series X"],
    releaseDate: "2024-09-28",
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Multiplayer", "Controller Support", "Splitscreen"],
    reviews: [
      { id: 1, username: "FIFA_Legend", rating: 4, comment: "A fresh take on sports games. Custom team setups are amazing.", date: "2024-10-01" }
    ]
  },
  {
    id: "galactic-builders",
    title: "Galactic Builders",
    description: "An open-world sandbox game where you mine resources, design interstellar spacecraft, and construct massive orbital space stations.",
    price: 29.99,
    discountPercentage: 0,
    category: "Simulation",
    platform: ["PC", "Xbox Series X"],
    releaseDate: "2023-04-10",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "Co-op", "Cloud Saves"],
    reviews: [
      { id: 1, username: "SpaceEngineer", rating: 5, comment: "The construction physics are top-tier. Built a replica of the ISS!", date: "2023-04-15" }
    ]
  },
  {
    id: "shadow-realm",
    title: "Shadow Realm: Legends",
    description: "A dark tactical RPG focusing on turn-based squad combat, deep class customization, and branching narrative choices.",
    price: 34.99,
    discountPercentage: 30,
    category: "RPG",
    platform: ["PC", "macOS"],
    releaseDate: "2023-02-18",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "Cloud Saves", "Steam Achievements"],
    reviews: [
      { id: 1, username: "TacticianMax", rating: 5, comment: "Engaging turn-based mechanics and excellent story branches.", date: "2023-03-01" }
    ]
  },
  {
    id: "skyward-flight",
    title: "Skyward Flight Simulator",
    description: "Take to the skies in the most realistic flight simulator ever created. Fly passenger jets, stunt planes, and military jets in real-time weather conditions.",
    price: 59.99,
    discountPercentage: 15,
    category: "Simulation",
    platform: ["PC", "Xbox Series X"],
    releaseDate: "2022-08-18",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "Multiplayer", "VR Support", "Controller Support"],
    reviews: [
      { id: 1, username: "CaptainAviation", rating: 5, comment: "Breathtaking visuals. Feels exactly like flying a real plane.", date: "2022-09-01" }
    ]
  },
  {
    id: "neon-samurai",
    title: "Neon Samurai: 2099",
    description: "A fast-paced slash-em-up. Speedrun through levels, deflect bullets with your katana, and execute stunning combat combos to a high-octane synth soundtrack.",
    price: 19.99,
    discountPercentage: 20,
    category: "Action",
    platform: ["PC", "PS5", "Nintendo Switch"],
    releaseDate: "2023-07-07",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "Controller Support", "Steam Achievements"],
    reviews: [
      { id: 1, username: "KatanaLord", rating: 5, comment: "High difficulty, but extremely rewarding. Outstanding gameplay.", date: "2023-07-10" }
    ]
  },
  {
    id: "cozy-grove-mock",
    title: "Ghost Whispers: Cozy Grove",
    description: "Help stranded spirits find peace in this hand-drawn life sim. Fish, gather, and decorate your island as you uncover the mysteries of the haunted valley.",
    price: 14.99,
    discountPercentage: 10,
    category: "Indie",
    platform: ["PC", "macOS", "Nintendo Switch"],
    releaseDate: "2022-04-08",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "Controller Support", "Cloud Saves"],
    reviews: [
      { id: 1, username: "BakingGamer", rating: 4, comment: "Charming art style and sweet stories. Highly relaxing.", date: "2022-04-15" }
    ]
  },
  {
    id: "urban-crisis",
    title: "Urban Crisis: SWAT",
    description: "Lead an elite squad of tactical operators. Strategize room entries, rescue hostages, and defuse crises in high-pressure scenarios.",
    price: 29.99,
    discountPercentage: 40,
    category: "Shooter",
    platform: ["PC", "PS5", "Xbox Series X"],
    releaseDate: "2023-10-30",
    rating: 4.3,
    image: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1553481187-be93c21490a9?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "Co-op", "Controller Support"],
    reviews: [
      { id: 1, username: "SwatCommander", rating: 5, comment: "Realistic CQB simulator. The squad command menus are quick and clean.", date: "2023-11-05" }
    ]
  },
  {
    id: "medieval-rts",
    title: "Empires of Old: Medieval",
    description: "A classic medieval RTS. Build castles, gather resources, train massive armies, and defeat rival nations in epic siege warfare.",
    price: 39.99,
    discountPercentage: 20,
    category: "Strategy",
    platform: ["PC"],
    releaseDate: "2022-02-14",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "Multiplayer", "Steam Achievements"],
    reviews: [
      { id: 1, username: "AoE_Fanatic", rating: 5, comment: "Nostalgic gameplay with modern graphics. Siege engines are satisfying.", date: "2022-02-20" }
    ]
  },
  {
    id: "ocean-sailor",
    title: "Ocean Sailor: Windward",
    description: "Set sail in a beautiful open-ocean sailing simulation. Explore islands, trade goods, customize your ship, and battle heavy storms.",
    price: 24.99,
    discountPercentage: 0,
    category: "Adventure",
    platform: ["PC", "macOS", "Nintendo Switch"],
    releaseDate: "2024-06-01",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "Controller Support", "Cloud Saves"],
    reviews: [
      { id: 1, username: "WindWatcher", rating: 4, comment: "The water physics and sail controls are outstanding. Very immersive.", date: "2024-06-10" }
    ]
  },
  {
    id: "future-racer",
    title: "Velocity: Quantum Drift",
    description: "An ultra-fast futuristic anti-gravity racer. Compete in zero-gravity loops and perform quantum dashes through neon-soaked urban tracks.",
    price: 29.99,
    discountPercentage: 15,
    category: "Sports & Racing",
    platform: ["PC", "PS5", "Xbox Series X"],
    releaseDate: "2024-10-15",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "Multiplayer", "Controller Support", "Ray Tracing"],
    reviews: [
      { id: 1, username: "QuantumDrifter", rating: 5, comment: "Breathtaking sense of speed. My heart is racing every time I play.", date: "2024-10-20" }
    ]
  },
  {
    id: "dungeon-tycoon",
    title: "Dungeon Tycoon: Manager",
    description: "Design your own evil dungeon, hire monster employees, set up deadly traps, and exploit incoming fantasy heroes for gold.",
    price: 19.99,
    discountPercentage: 10,
    category: "Strategy",
    platform: ["PC", "macOS"],
    releaseDate: "2024-01-20",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?q=80&w=800&auto=format&fit=crop",
    screenshots: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop"
    ],
    features: ["Singleplayer", "Steam Achievements", "Cloud Saves"],
    reviews: [
      { id: 1, username: "EvilOverlord", rating: 5, comment: "Incredibly funny and satisfying. Love managing the skeletons.", date: "2024-01-25" }
    ]
  }
];
