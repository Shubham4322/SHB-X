/* ============================
   SHB-X MAIN JAVASCRIPT
   Homepage functionality
============================ */

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile Navigation Toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
    
    // Load Featured Games on Homepage
    const featuredGamesContainer = document.getElementById('featuredGames');
    if (featuredGamesContainer) {
        loadFeaturedGames();
    }
    
    // Search Functionality
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
    
    // Update Stats
    updateStats();
});

// Function to load featured games
function loadFeaturedGames() {
    const featuredGames = getFeaturedGames();
    const container = document.getElementById('featuredGames');
    
    container.innerHTML = '';
    
    // Show only first 6 featured games on homepage
    featuredGames.slice(0, 6).forEach(game => {
        const gameCard = createGameCard(game);
        container.appendChild(gameCard);
    });
}

// Function to create a game card element
function createGameCard(game) {
    const card = document.createElement('div');
    card.className = 'game-card';
    card.onclick = () => viewGameDetails(game.id);
    
    card.innerHTML = `
        <img src="${game.image}" alt="${game.title}" class="game-card-image">
        <div class="game-card-content">
            <h3 class="game-card-title">${game.title}</h3>
            <span class="game-card-genre">${game.genre}</span>
            <div class="game-card-rating">
                ${generateStarRating(game.rating)} ${game.rating}/5
            </div>
        </div>
    `;
    
    return card;
}

// Function to generate star rating HTML
function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '';
    
    // Full stars
    for (let i = 0; i < fullStars; i++) {
        stars += '★';
    }
    
    // Half star
    if (hasHalfStar) {
        stars += '⯨';
    }
    
    // Empty stars
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '☆';
    }
    
    return stars;
}

// Function to navigate to game details page
function viewGameDetails(gameId) {
    window.location.href = `game-details.html?id=${gameId}`;
}

// Function to perform search
function performSearch() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.trim();
    
    if (query) {
        // Save search query to sessionStorage
        sessionStorage.setItem('searchQuery', query);
        // Redirect to games page
        window.location.href = 'games.html';
    }
}

// Function to update stats on homepage
function updateStats() {
    const totalGamesElement = document.getElementById('totalGames');
    const totalReviewsElement = document.getElementById('totalReviews');
    
    if (totalGamesElement) {
        const gameCount = getAllGames().length;
        totalGamesElement.textContent = `${gameCount}+`;
    }
    
    if (totalReviewsElement) {
        // Get total reviews from localStorage
        const reviews = getReviewsFromStorage();
        const reviewCount = reviews.length;
        totalReviewsElement.textContent = `${reviewCount}+`;
    }
}

// LocalStorage Functions for Reviews
function getReviewsFromStorage() {
    const reviews = localStorage.getItem('gameReviews');
    return reviews ? JSON.parse(reviews) : [];
}

function saveReviewToStorage(review) {
    const reviews = getReviewsFromStorage();
    reviews.push(review);
    localStorage.setItem('gameReviews', JSON.stringify(reviews));
}

function getGameReviews(gameId) {
    const allReviews = getReviewsFromStorage();
    return allReviews.filter(review => review.gameId === gameId);
}

// Utility function to format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}