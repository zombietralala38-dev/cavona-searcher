// ========================================
// CAVONA SEARCHER - FILTER MANAGEMENT
// ========================================

// Filter utilities for advanced searching
const FilterManager = {
    // Get all categories
    getCategories: function() {
        const categories = new Set();
        resourcesDatabase.forEach(resource => {
            categories.add(resource.category);
        });
        return Array.from(categories);
    },

    // Get all safety levels
    getSafetyLevels: function() {
        return ['verified', 'caution', 'danger'];
    },

    // Filter by multiple criteria
    filterByCriteria: function(criteria) {
        return resourcesDatabase.filter(resource => {
            // Category filter
            if (criteria.category && criteria.category !== 'all') {
                if (resource.category !== criteria.category) return false;
            }

            // Safety filter
            if (criteria.safety && criteria.safety !== 'all') {
                if (criteria.safety === 'verified' && resource.safety !== 'verified') return false;
                if (criteria.safety === 'caution' && resource.safety !== 'caution') return false;
            }

            // Search term filter
            if (criteria.searchTerm) {
                const term = criteria.searchTerm.toLowerCase();
                return resource.name.toLowerCase().includes(term) ||
                       resource.description.toLowerCase().includes(term);
            }

            return true;
        });
    },

    // Get statistics
    getStats: function() {
        return {
            total: resourcesDatabase.length,
            byCategory: {
                educational: resourcesDatabase.filter(r => r.category === 'educational').length,
                news: resourcesDatabase.filter(r => r.category === 'news').length,
                research: resourcesDatabase.filter(r => r.category === 'research').length
            },
            bySafety: {
                verified: resourcesDatabase.filter(r => r.safety === 'verified').length,
                caution: resourcesDatabase.filter(r => r.safety === 'caution').length,
                danger: resourcesDatabase.filter(r => r.safety === 'danger').length
            }
        };
    }
};