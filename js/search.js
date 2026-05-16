// ========================================
// CAVONA SEARCHER - SEARCH FUNCTIONALITY
// ========================================

let currentSearchResults = [];
let currentViewMode = 'short'; // 'short' or 'extended'
let currentCategory = 'all';
let currentSafetyFilter = 'all';

// Initialize event listeners
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const categoryFilter = document.getElementById('categoryFilter');
    const safetyFilter = document.getElementById('safetyFilter');
    const shortViewBtn = document.getElementById('shortViewBtn');
    const extendedViewBtn = document.getElementById('extendedViewBtn');

    // Search events
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Filter events
    categoryFilter.addEventListener('change', function() {
        currentCategory = this.value;
        if (currentSearchResults.length > 0) {
            displayResults(applyFilters(currentSearchResults));
        }
    });

    safetyFilter.addEventListener('change', function() {
        currentSafetyFilter = this.value;
        if (currentSearchResults.length > 0) {
            displayResults(applyFilters(currentSearchResults));
        }
    });

    // View mode events
    shortViewBtn.addEventListener('click', function() {
        currentViewMode = 'short';
        shortViewBtn.classList.add('active');
        extendedViewBtn.classList.remove('active');
        if (currentSearchResults.length > 0) {
            displayResults(applyFilters(currentSearchResults));
        }
    });

    extendedViewBtn.addEventListener('click', function() {
        currentViewMode = 'extended';
        extendedViewBtn.classList.add('active');
        shortViewBtn.classList.remove('active');
        if (currentSearchResults.length > 0) {
            displayResults(applyFilters(currentSearchResults));
        }
    });
});

// Perform search
function performSearch() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.trim().toLowerCase();

    if (query === '') {
        showEmptyState('Please enter a search term');
        return;
    }

    // Search through database
    const results = resourcesDatabase.filter(resource => {
        return resource.name.toLowerCase().includes(query) ||
               resource.description.toLowerCase().includes(query) ||
               resource.category.toLowerCase().includes(query) ||
               Object.values(resource.details).some(detail => 
                   String(detail).toLowerCase().includes(query)
               );
    });

    currentSearchResults = results;

    if (results.length === 0) {
        showEmptyState('No resources found matching "' + query + '"');
    } else {
        displayResults(applyFilters(results));
    }
}

// Apply filters to results
function applyFilters(results) {
    let filtered = results;

    // Category filter
    if (currentCategory !== 'all') {
        filtered = filtered.filter(r => r.category === currentCategory);
    }

    // Safety filter
    if (currentSafetyFilter === 'verified') {
        filtered = filtered.filter(r => r.safety === 'verified');
    } else if (currentSafetyFilter === 'caution') {
        filtered = filtered.filter(r => r.safety === 'caution');
    }

    return filtered;
}

// Display results
function displayResults(results) {
    const resultsList = document.getElementById('resultsList');
    const resultsInfo = document.getElementById('resultsInfo');

    if (results.length === 0) {
        showEmptyState('No results match your filters');
        return;
    }

    resultsList.innerHTML = '';
    resultsInfo.textContent = `Found ${results.length} result${results.length !== 1 ? 's' : ''}`;

    results.forEach(resource => {
        const card = createResultCard(resource);
        resultsList.appendChild(card);
    });
}

// Create individual result card
function createResultCard(resource) {
    const card = document.createElement('div');
    card.className = 'result-card';

    const safetyIcon = resource.safety === 'verified' ? '✓' : 
                       resource.safety === 'caution' ? '⚠' : '✕';
    const safetyClass = `safety-${resource.safety}`;
    const categoryLabel = resource.category.charAt(0).toUpperCase() + 
                         resource.category.slice(1).replace(/([A-Z])/g, ' $1');

    let cardHTML = `
        <div class="result-header">
            <div>
                <div class="result-category">${categoryLabel}</div>
                <h3 class="result-title">${resource.name}</h3>
                <a href="${resource.url}" target="_blank" class="result-url">${resource.url}</a>
                <p class="result-description">${resource.description}</p>
            </div>
            <div class="safety-badge ${safetyClass}">${safetyIcon} ${resource.safety.toUpperCase()}</div>
        </div>
    `;

    if (currentViewMode === 'extended' && resource.details) {
        cardHTML += `
            <div class="result-details visible">
                ${Object.entries(resource.details).map(([key, value]) => `
                    <div class="detail-item">
                        <strong>${key.charAt(0).toUpperCase() + key.slice(1)}:</strong>
                        <span>${value}</span>
                    </div>
                `).join('')}
            </div>
        `;
    }

    card.innerHTML = cardHTML;
    return card;
}

// Show empty state
function showEmptyState(message) {
    const resultsList = document.getElementById('resultsList');
    const resultsInfo = document.getElementById('resultsInfo');

    resultsList.innerHTML = `
        <div class="empty-state">
            <div class="empty-state-icon">🔍</div>
            <h2>No Results</h2>
            <p>${message}</p>
        </div>
    `;
    resultsInfo.textContent = '';
    currentSearchResults = [];
}