/* ============================
   SHB-X GAME DATABASE
   All game data stored as JavaScript objects
============================ */

const gamesData = [
    {
        id: 1,
        title: "Cyberpunk 2077",
        genre: "RPG",
        rating: 4.5,
        image: "https://i.pinimg.com/1200x/9d/e1/0a/9de10af30ffe2af573f0718386f41f4e.jpg",
        steamId: "1091500",
        description: "An open-world, action-adventure RPG set in the dark future of Night City — a dangerous megalopolis obsessed with power, glamour, and ceaseless body modification.",
        releaseDate: "2020-12-10",
        developer: "CD PROJEKT RED",
        trailer: "https://www.youtube.com/embed/8X2kIfS6fb8",
        tags: ["Open World", "Sci-Fi", "Story Rich", "First-Person"],
        featured: true
    },
    {
        id: 2,
        title: "Elden Ring",
        genre: "Action RPG",
        rating: 4.8,
        image: "https://i.pinimg.com/1200x/ec/64/d7/ec64d70c62ed7c1f6e48577a1009c753.jpg",
        steamId: "1245620",
        description: "Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between.",
        releaseDate: "2022-02-25",
        developer: "FromSoftware",
        trailer: "https://www.youtube.com/embed/E3Huy2cdih0",
        tags: ["Souls-like", "Dark Fantasy", "Open World", "Difficult"],
        featured: true
    },
    {
        id: 3,
        title: "Red Dead Redemption 2",
        genre: "Action",
        rating: 4.7,
        image: "https://i.pinimg.com/1200x/1a/80/ac/1a80acca774710f694630de7c44404d9.jpg",
        steamId: "1174180",
        description: "America, 1899. The end of the Wild West era has begun. After a robbery goes badly wrong, Arthur Morgan must fight to survive against rival gangs.",
        releaseDate: "2019-11-05",
        developer: "Rockstar Games",
        trailer: "https://www.youtube.com/embed/gmA6MrX81z4",
        tags: ["Western", "Story Rich", "Open World", "Third Person"],
        featured: true
    },
    {
        id: 4,
        title: "God of War",
        genre: "Action",
        rating: 4.9,
        image: "https://i.pinimg.com/736x/97/24/f5/9724f5c1342e3a5e9c53395fa82b0e91.jpg",
        steamId: "1593500",
        description: "Enter the Norse realm with Kratos and Atreus in an epic journey of mythology and fatherhood.",
        releaseDate: "2022-01-14",
        developer: "Santa Monica Studio",
        trailer: "https://www.youtube.com/embed/K0u_kAWLJOA",
        tags: ["Mythology", "Story Rich", "Action", "Third Person"],
        featured: true
    },
    {
        id: 5,
        title: "The Witcher 3",
        genre: "RPG",
        rating: 4.9,
        image: "https://i.pinimg.com/1200x/6c/3d/64/6c3d643ca078f49f8cca4622e9bba018.jpg",
        steamId: "292030",
        description: "The Witcher 3: Wild Hunt is a story-driven, open world adventure set in a dark fantasy universe.",
        releaseDate: "2015-05-18",
        developer: "CD PROJEKT RED",
        trailer: "https://www.youtube.com/embed/c0i88t0Kacs",
        tags: ["Fantasy", "Story Rich", "Open World", "Magic"],
        featured: true
    },
    {
        id: 6,
        title: "Hogwarts Legacy",
        genre: "Action RPG",
        rating: 4.6,
        image: "https://i.pinimg.com/1200x/36/ff/12/36ff12c4affe1352814680d3f8ff2b46.jpg",
        steamId: "990080",
        description: "Experience life as a student at Hogwarts School of Witchcraft and Wizardry in the 1800s.",
        releaseDate: "2023-02-10",
        developer: "Avalanche Software",
        trailer: "https://www.youtube.com/embed/1O6Qstncpnc",
        tags: ["Magic", "Open World", "RPG", "Fantasy"],
        featured: true
    },
    {
        id: 7,
        title: "Spider-Man Remastered",
        genre: "Action",
        rating: 4.7,
        image: "https://i.pinimg.com/736x/e9/55/d4/e955d48bb5ce39d2822979ba22f4165e.jpg",
        steamId: "1817070",
        description: "Swing through Marvel's New York as the iconic Spider-Man in this action-packed adventure.",
        releaseDate: "2022-08-12",
        developer: "Insomniac Games",
        trailer: "https://www.youtube.com/embed/OHeDxg3LP-w",
        tags: ["Superhero", "Open World", "Action", "Story Rich"],
        featured: false
    },
    {
        id: 8,
        title: "Counter-Strike 2",
        genre: "FPS",
        rating: 4.4,
        image: "https://i.pinimg.com/736x/5b/f1/82/5bf18294d5325a0ebfe001d859d6e501.jpg",
        steamId: "730",
        description: "The legendary multiplayer FPS returns with updated graphics and gameplay mechanics.",
        releaseDate: "2023-09-27",
        developer: "Valve",
        trailer: "https://www.youtube.com/embed/wL6h8E8f8jY",
        tags: ["Multiplayer", "Competitive", "FPS", "Tactical"],
        featured: false
    },
    {
        id: 9,
        title: "Baldur's Gate 3",
        genre: "RPG",
        rating: 4.9,
        image: "https://i.pinimg.com/1200x/49/4c/bc/494cbc265b1d0d9a00034de541e1ff69.jpg",
        steamId: "1086940",
        description: "Gather your party and return to the Forgotten Realms in a tale of fellowship and betrayal.",
        releaseDate: "2023-08-03",
        developer: "Larian Studios",
        trailer: "https://www.youtube.com/embed/OcP0WdH7rTs",
        tags: ["Turn-Based", "Story Rich", "D&D", "Party-Based"],
        featured: true
    },
    {
        id: 10,
        title: "Starfield",
        genre: "RPG",
        rating: 4.3,
        image: "https://i.pinimg.com/736x/1d/32/bf/1d32bf3d16490712d4071d8d4db7c35f.jpg",
        steamId: "1716740",
        description: "Explore the stars in Bethesda's newest space exploration RPG adventure.",
        releaseDate: "2023-09-06",
        developer: "Bethesda Game Studios",
        trailer: "https://www.youtube.com/embed/kfYEiTdsyas",
        tags: ["Space", "Open World", "Sci-Fi", "Exploration"],
        featured: true
    },
    {
        id: 11,
        title: "Resident Evil 4",
        genre: "Horror",
        rating: 4.8,
        image: "https://i.pinimg.com/1200x/51/f8/2d/51f82d7f419aeb84b82cb9bb7f56a7ba.jpg",
        steamId: "2050650",
        description: "The remake of the survival horror classic with stunning visuals and modernized gameplay.",
        releaseDate: "2023-03-24",
        developer: "Capcom",
        trailer: "https://www.youtube.com/embed/E69tKrfEQag",
        tags: ["Survival Horror", "Third Person", "Action", "Story Rich"],
        featured: false
    },
    {
        id: 12,
        title: "Hades",
        genre: "Roguelike",
        rating: 4.8,
        image: "https://i.pinimg.com/1200x/55/ff/b1/55ffb1eb41591fd2c387ce4dd6e63a09.jpg",
        steamId: "1145360",
        description: "Defy the god of the dead as you hack and slash out of the Underworld in this roguelike dungeon crawler.",
        releaseDate: "2020-09-17",
        developer: "Supergiant Games",
        trailer: "https://www.youtube.com/embed/91t0ha9x0AE",
        tags: ["Roguelike", "Mythology", "Action", "Indie"],
        featured: false
    }
];

// Function to get all games
function getAllGames() {
    return gamesData;
}

// Function to get featured games
function getFeaturedGames() {
    return gamesData.filter(game => game.featured);
}

// Function to get top rated games
function getTopRatedGames() {
    return gamesData.sort((a, b) => b.rating - a.rating).slice(0, 8);
}

// Function to get game by ID
function getGameById(id) {
    return gamesData.find(game => game.id === parseInt(id));
}

// Function to search games
function searchGames(query) {
    const searchTerm = query.toLowerCase();
    return gamesData.filter(game => 
        game.title.toLowerCase().includes(searchTerm) ||
        game.genre.toLowerCase().includes(searchTerm) ||
        game.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
}

// Function to filter games by genre
function filterGamesByGenre(genre) {
    if (genre === 'all') return gamesData;
    return gamesData.filter(game => game.genre.toLowerCase() === genre.toLowerCase());
}

// Get Steam URL for a game
function getSteamURL(steamId) {
    return `https://store.steampowered.com/app/${steamId}`;
}