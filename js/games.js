

let currentGames = [];

document.addEventListener('DOMContentLoaded', function() {
    // Load all games initially
    currentGames = getAllGames();
    displayGames(currentGames);
    
    // Check if there's a search query from homepage
    const searchQuery = sessionStorage.getItem('searchQuery');
    if (searchQuery) {
        document.getElementById('gameSearchInput').value = searchQuery;
        performGameSearch(searchQuery);
        sessionStorage.removeItem('searchQuery'); // Clear after use
    }
    
    // Set up event listeners
    setupFilterListeners();
});

// Function to set up all filter event listeners
function setupFilterListeners() {
    // Search input
    const searchInput = document.getElementById('gameSearchInput');
    searchInput.addEventListener('input', function() {
        performGameSearch(this.value);
    });
    
    // Genre filter
    const genreFilter = document.getElementById('genreFilter');
    genreFilter.addEventListener('change', applyFilters);
    
    // Sort filter
    const sortFilter = document.getElementById('sortFilter');
    sortFilter.addEventListener('change', applyFilters);
    
    // Clear filters button
    const clearBtn = document.getElementById('clearFilters');
    clearBtn.addEventListener('click', clearAllFilters);
}

// Function to perform search
function performGameSearch(query) {
    if (query.trim() === '') {
        currentGames = getAllGames();
    } else {
        currentGames = searchGames(query);
    }
    applyFilters();
}

// Function to apply all filters
function applyFilters() {
    let filteredGames = [...currentGames];
    
    // Apply genre filter
    const selectedGenre = document.getElementById('genreFilter').value;
    if (selectedGenre !== 'all') {
        filteredGames = filteredGames.filter(game => 
            game.genre.toLowerCase() === selectedGenre.toLowerCase()
        );
    }
    
    // Apply sorting
    const sortBy = document.getElementById('sortFilter').value;
    filteredGames = sortGames(filteredGames, sortBy);
    
    // Display filtered games
    displayGames(filteredGames);
    updateResultsCount(filteredGames.length);
}

// Function to sort games
function sortGames(games, sortBy) {
    let sorted = [...games];
    
    switch(sortBy) {
        case 'rating':
            sorted.sort((a, b) => b.rating - a.rating);
            break;
        case 'title':
            sorted.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case 'newest':
            sorted.sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate));
            break;
    }
    
    return sorted;
}

// Function to clear all filters
function clearAllFilters() {
    document.getElementById('gameSearchInput').value = '';
    document.getElementById('genreFilter').value = 'all';
    document.getElementById('sortFilter').value = 'rating';
    
    currentGames = getAllGames();
    displayGames(currentGames);
    updateResultsCount(currentGames.length);
}

// Function to display games in the grid
function displayGames(games) {
    const container = document.getElementById('allGamesGrid');
    const noResults = document.getElementById('noResults');
    
    container.innerHTML = '';
    
    if (games.length === 0) {
        container.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }
    
    container.style.display = 'grid';
    noResults.style.display = 'none';
    
    games.forEach(game => {
        const gameCard = createGameCardWithButton(game);
        container.appendChild(gameCard);
    });
}

// Function to create game card with "Get Game" button
function createGameCardWithButton(game) {
    const card = document.createElement('div');
    card.className = 'game-card';
    
    card.innerHTML = `
        <img src="${game.image}" alt="${game.title}" class="game-card-image" onclick="viewGameDetails(${game.id})">
        <div class="game-card-content">
            <h3 class="game-card-title" onclick="viewGameDetails(${game.id})" style="cursor: pointer;">
                ${game.title}
            </h3>
            <span class="game-card-genre">${game.genre}</span>
            <div class="game-card-rating">
                ${generateStarRating(game.rating)} ${game.rating}/5
            </div>
            <a href="${getSteamURL(game.steamId)}" target="_blank" class="btn-get-game">
                Get Game on Steam
            </a>
        </div>
    `;
    
    return card;
}

// Function to update results count
function updateResultsCount(count) {
    const resultsInfo = document.getElementById('resultsCount');
    
    if (count === getAllGames().length) {
        resultsInfo.textContent = 'Showing all games';
    } else {
        resultsInfo.textContent = `Showing ${count} game${count !== 1 ? 's' : ''}`;
    }
}