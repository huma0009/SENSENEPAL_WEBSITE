// Get URL parameters
const urlParams = new URLSearchParams(window.location.search);
const startDate = urlParams.get('start_date');
const endDate = urlParams.get('end_date');
const interests = urlParams.get('interests');

// Category display names and icons
const categoryInfo = {
    adventure: { name: 'Adventure Activities', icon: '🏔️', color: '#E76F51' },
    nature: { name: 'Nature & Wildlife', icon: '🌿', color: '#2A9D8F' },
    festivals: { name: 'Festivals & Events', icon: '🎉', color: '#E9C46A' },
    heritage: { name: 'Heritage & Culture', icon: '🛕', color: '#8B4513' },
    lifestyle: { name: 'Lifestyle & Local', icon: '👥', color: '#F4A261' }
};

async function loadRecommendations() {
    const container = document.getElementById('resultsContainer');
    
    if (!startDate || !endDate) {
        container.innerHTML = `
            <div class="trip-header" style="text-align: center; padding: 3rem;">
                <h1>⚠️ No Dates Selected</h1>
                <p>Please go back and select your travel dates.</p>
                <a href="index.html" class="btn-primary" style="display: inline-block; margin-top: 1rem;">← Plan Your Trip</a>
            </div>
        `;
        return;
    }
    
    try {
        const response = await fetch(`php/get-recommendations.php?start_date=${startDate}&end_date=${endDate}&interests=${interests}`);
        const data = await response.json();
        
        if (data.success) {
            renderResults(data);
        } else {
            container.innerHTML = `<div class="trip-header"><p>Error: ${data.message}</p></div>`;
        }
    } catch (error) {
        console.error('Error:', error);
        container.innerHTML = `<div class="trip-header"><p>Failed to load recommendations. Please try again.</p></div>`;
    }
}

function renderResults(data) {
    const container = document.getElementById('resultsContainer');
    
    // Format dates
    const start = new Date(data.start_date);
    const end = new Date(data.end_date);
    const formattedStart = start.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    const formattedEnd = end.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    
    let categoriesHtml = '';
    
    // Build HTML for each category that has recommendations
    for (const [category, items] of Object.entries(data.recommendations)) {
        if (items && items.length > 0) {
            const info = categoryInfo[category] || { name: category, icon: '📍', color: '#666' };
            
            const itemsHtml = items.map(item => `
                <div class="rec-card ${item.is_fixed_date ? 'festival-highlight' : ''}">
                    ${item.is_best_season ? '<div class="best-badge">⭐ BEST TIME FOR THIS</div>' : ''}
                    <h3>${escapeHtml(item.item_name)}</h3>
                    <div class="location">📍 ${escapeHtml(item.location || 'Nepal')}</div>
                    <div class="description">${escapeHtml(item.description)}</div>
                    ${item.intensity ? `<div class="location">🔥 Intensity: ${escapeHtml(item.intensity)}</div>` : ''}
                    <a href="${item.link_url}" class="rec-link">Learn More →</a>
                </div>
            `).join('');
            
            categoriesHtml += `
                <div class="category-section">
                    <div class="category-header">
                        <span class="category-icon">${info.icon}</span>
                        <h2>${info.name}</h2>
                    </div>
                    <div class="recommendation-grid">
                        ${itemsHtml}
                    </div>
                </div>
            `;
        }
    }
    
    // Festivals during trip section
    let festivalsHtml = '';
    if (data.festivals_during_trip && data.festivals_during_trip.length > 0) {
        const festivalItems = data.festivals_during_trip.map(f => `
            <div class="rec-card festival-highlight">
                <div class="best-badge">🎊 DURING YOUR TRIP</div>
                <h3>${escapeHtml(f.item_name)}</h3>
                <div class="location">📍 ${escapeHtml(f.location || 'Nepal')}</div>
                <div class="description">📅 ${escapeHtml(f.fixed_date)} — ${escapeHtml(f.description)}</div>
                <a href="${f.link_url}" class="rec-link">Experience This →</a>
            </div>
        `).join('');
        
        festivalsHtml = `
            <div class="category-section">
                <div class="category-header">
                    <span class="category-icon">🎊</span>
                    <h2>Festivals Happening During Your Trip</h2>
                </div>
                <div class="recommendation-grid">
                    ${festivalItems}
                </div>
            </div>
        `;
    }
    
    // If no recommendations
    if (!categoriesHtml && !festivalsHtml) {
        categoriesHtml = `
            <div class="category-section" style="text-align: center;">
                <p>✨ No specific recommendations found for your dates. But Nepal always has something amazing! ✨</p>
                <p>Check out our <a href="pages/adventure.html">Adventure</a>, <a href="pages/nature.html">Nature</a>, and <a href="pages/heritage.html">Heritage</a> pages for inspiration.</p>
            </div>
        `;
    }
    
    container.innerHTML = `
        <div class="trip-header">
            <h1>✧ Your Nepal Trip Plan ✧</h1>
            <p>${formattedStart} — ${formattedEnd} (${data.days} days)</p>
            <div class="date-badge">Based on your interest in ${data.interests.join(', ')}</div>
        </div>
        
        ${festivalsHtml}
        ${categoriesHtml}
        
        <div class="daily-itinerary">
            <h3>📅 Quick Daily Inspiration</h3>
            <p>${data.days} days in Nepal — here's a suggested flow:</p>
            ${generateDayFlow(data.days, data.interests)}
        </div>
        
        <a href="index.html" class="back-home">← Back to Homepage</a>
    `;
}

function generateDayFlow(days, interests) {
    const hasAdventure = interests.includes('adventure');
    const hasNature = interests.includes('nature');
    const hasHeritage = interests.includes('heritage');
    
    let flow = '<div class="day-card"><div class="day-date">Day 1-2:</div>';
    flow += hasHeritage ? 'Explore Kathmandu Valley\'s UNESCO sites — Durbar Squares, Swayambhunath, Boudhanath' : 'Arrive in Kathmandu, rest and acclimate';
    flow += '</div>';
    
    if (days >= 5) {
        flow += '<div class="day-card"><div class="day-date">Day 3-5:</div>';
        if (hasAdventure) {
            flow += 'Adventure time! Rafting on Trishuli, paragliding in Pokhara, or trekking to Poon Hill';
        } else if (hasNature) {
            flow += 'Nature escape — Chitwan National Park safari or Pokhara\'s Phewa Lake and mountain views';
        } else {
            flow += 'Head to Pokhara for mountain views, boating on Phewa Lake, and relaxation';
        }
        flow += '</div>';
    }
    
    if (days >= 8) {
        flow += '<div class="day-card"><div class="day-date">Day 6-8:</div>';
        flow += hasAdventure ? 'Continue to more adventure — bungee jumping, zipline, or mountain biking' : 'Explore more heritage — Bhaktapur, Patan, and hidden gems like Panauti or Bandipur';
        flow += '</div>';
    }
    
    flow += '<div class="day-card"><div class="day-date">Last Day:</div>';
    flow += 'Shopping for souvenirs, last-minute sightseeing, and departure from Kathmandu';
    flow += '</div>';
    
    return flow;
}

function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

// Load when page ready
document.addEventListener('DOMContentLoaded', loadRecommendations);