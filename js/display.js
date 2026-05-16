// ========================================
// CAVONA SEARCHER - DISPLAY MANAGEMENT
// ========================================

// Display utilities for rendering results
const DisplayManager = {
    // Format category name
    formatCategoryName: function(category) {
        return category
            .split(/(?=[A-Z])/)
            .join(' ')
            .charAt(0).toUpperCase() + 
            category.slice(1);
    },

    // Format URL for display
    formatUrl: function(url) {
        try {
            const urlObj = new URL(url);
            return urlObj.hostname + urlObj.pathname;
        } catch (e) {
            return url;
        }
    },

    // Get safety badge info
    getSafetyBadgeInfo: function(safety) {
        const badgeInfo = {
            verified: {
                icon: '✓',
                text: 'Verified',
                class: 'safety-verified'
            },
            caution: {
                icon: '⚠',
                text: 'Caution',
                class: 'safety-caution'
            },
            danger: {
                icon: '✕',
                text: 'Danger',
                class: 'safety-danger'
            }
        };
        return badgeInfo[safety] || badgeInfo.caution;
    },

    // Highlight search term in text
    highlightSearchTerm: function(text, term) {
        if (!term) return text;
        const regex = new RegExp(`(${term})`, 'gi');
        return text.replace(regex, '<mark>$1</mark>');
    },

    // Format details object
    formatDetails: function(details) {
        if (!details) return {};
        const formatted = {};
        Object.keys(details).forEach(key => {
            formatted[DisplayManager.formatCategoryName(key)] = details[key];
        });
        return formatted;
    },

    // Get view mode text
    getViewModeText: function(mode) {
        return mode === 'extended' ? 'Extended View (Detailed)' : 'Short View (Quick)';
    },

    // Animate card on load
    animateCard: function(card) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(10px)';
        setTimeout(() => {
            card.style.transition = 'all 0.3s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 10);
    },

    // Create breadcrumb navigation
    createBreadcrumb: function(category, searchTerm) {
        let breadcrumb = 'Search';
        if (category !== 'all') {
            breadcrumb += ` > ${DisplayManager.formatCategoryName(category)}`;
        }
        if (searchTerm) {
            breadcrumb += ` > "${searchTerm}"`;
        }
        return breadcrumb;
    }
};