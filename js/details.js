
let currentGame = null;

document.addEventListener('DOMContentLoaded', function() {
    // Get game ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const gameId = urlParams.get('id');
    
    if (gameId) {
        loadGameDetails(gameId);
        loadGameReviews(gameId);
        loadSimilarGames(gameId);
    } else {
        // Redirect to games page if no ID
        window.location.href = 'games.html';
    }
    
    // Set up review form listeners
    setupReviewFormListeners();
});

// Function to load game details
function loadGameDetails(gameId) {
    currentGame = getGameById(gameId);
    
    if (!currentGame) {
        alert('Game not found!');
        window.location.href = 'games.html';
        return;
    }
    
    // Update page title
    document.title = `${currentGame.title} - SHB-X`;
    
    // Fill in game details
    document.getElementById('gameTitle').textContent = currentGame.title;
    document.getElementById('gameGenre').textContent = currentGame.genre;
    document.getElementById('gameRating').textContent = `${generateStarRating(currentGame.rating)} ${currentGame.rating}/5`;
    document.getElementById('gameDeveloper').textContent = `Developer: ${currentGame.developer}`;
    document.getElementById('gameRelease').textContent = `Release Date: ${formatDate(currentGame.releaseDate)}`;
    document.getElementById('gameDescription').textContent = currentGame.description;
    document.getElementById('gameImage').src = currentGame.image;
    document.getElementById('gameImage').alt = currentGame.title;
    document.getElementById('gameTrailer').src = currentGame.trailer;
    
    // Set Steam button link
    const steamBtn = document.getElementById('getSteamBtn');
    steamBtn.href = getSteamURL(currentGame.steamId);
    
    // Load tags
    const tagsContainer = document.getElementById('gameTags');
    tagsContainer.innerHTML = '';
    currentGame.tags.forEach(tag => {
        const tagBadge = document.createElement('span');
        tagBadge.className = 'tag-badge';
        tagBadge.textContent = tag;
        tagsContainer.appendChild(tagBadge);
    });
}

// Function to set up review form listeners
function setupReviewFormListeners() {
    const writeReviewBtn = document.getElementById('writeReviewBtn');
    const reviewForm = document.getElementById('reviewForm');
    const cancelBtn = document.getElementById('cancelReviewBtn');
    const submitForm = document.getElementById('reviewSubmitForm');
    
    // Show review form
    writeReviewBtn.addEventListener('click', function() {
        reviewForm.style.display = 'block';
        reviewForm.scrollIntoView({ behavior: 'smooth' });
    });
    
    // Hide review form
    cancelBtn.addEventListener('click', function() {
        reviewForm.style.display = 'none';
        submitForm.reset();
    });
    
    // Submit review
    submitForm.addEventListener('submit', function(e) {
        e.preventDefault();
        submitReview();
    });
}

// Function to submit a review
function submitReview() {
    const reviewerName = document.getElementById('reviewerName').value.trim();
    const rating = parseInt(document.getElementById('reviewRating').value);
    const reviewText = document.getElementById('reviewText').value.trim();
    
    if (!reviewerName || !rating || !reviewText) {
        alert('Please fill in all fields');
        return;
    }
    
    const review = {
        id: Date.now(),
        gameId: currentGame.id,
        reviewerName: reviewerName,
        rating: rating,
        text: reviewText,
        date: new Date().toISOString()
    };
    
    // Save to localStorage
    saveReviewToStorage(review);
    
    // Reload reviews
    loadGameReviews(currentGame.id);
    
    // Hide and reset form
    document.getElementById('reviewForm').style.display = 'none';
    document.getElementById('reviewSubmitForm').reset();
    
    // Show success message
    alert('Review submitted successfully!');
}

// Function to load game reviews
function loadGameReviews(gameId) {
    const reviews = getGameReviews(parseInt(gameId));
    const reviewsList = document.getElementById('reviewsList');
    
    reviewsList.innerHTML = '';
    
    if (reviews.length === 0) {
        reviewsList.innerHTML = '<p class="no-reviews">No reviews yet. Be the first to review!</p>';
        return;
    }
    
    // Sort reviews by date (newest first)
    reviews.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    reviews.forEach(review => {
        const reviewCard = createReviewCard(review);
        reviewsList.appendChild(reviewCard);
    });
}

// Function to create a review card
function createReviewCard(review) {
    const card = document.createElement('div');
    card.className = 'review-card';
    
    const reviewDate = new Date(review.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    card.innerHTML = `
        <div class="review-header">
            <div class="reviewer-info">
                <h4>${review.reviewerName}</h4>
                <span class="review-date">${reviewDate}</span>
            </div>
            <div class="review-rating">
                ${generateStarRating(review.rating)} ${review.rating}/5
            </div>
        </div>
        <p class="review-text">${review.text}</p>
    `;
    
    return card;
}

// Function to load similar games (same genre)
function loadSimilarGames(gameId) {
    const currentGame = getGameById(gameId);
    const allGames = getAllGames();
    
    // Filter games by same genre, excluding current game
    const similarGames = allGames.filter(game => 
        game.genre === currentGame.genre && game.id !== currentGame.id
    ).slice(0, 3); // Show only 3 similar games
    
    const container = document.getElementById('similarGames');
    container.innerHTML = '';
    
    if (similarGames.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: var(--text-gray);">No similar games found</p>';
        return;
    }
    
    similarGames.forEach(game => {
        const gameCard = createGameCard(game);
        container.appendChild(gameCard);
    });
}

// Update the main.js getGameReviews function to work with integer IDs
function getGameReviews(gameId) {
    const allReviews = getReviewsFromStorage();
    return allReviews.filter(review => review.gameId === parseInt(gameId));
}