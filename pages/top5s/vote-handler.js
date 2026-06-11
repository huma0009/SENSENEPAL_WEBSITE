// Top 5's Vote Handler
let currentUser = null;
let userPoints = 0;
let currentRankings = {};
let userVotes = {};

// Get current week start (Monday)
function getCurrentWeekStart() {
    const now = new Date();
    const day = now.getDay();
    const diff = (day === 0 ? 6 : day - 1);
    const monday = new Date(now);
    monday.setDate(now.getDate() - diff);
    monday.setHours(0,0,0,0);
    return monday.toISOString().split('T')[0];
}

// Load rankings for a category
async function loadRankings(category) {
    const container = document.getElementById('top5sContainer');
    container.innerHTML = '<div class="loading-spinner">🌀 Loading...</div>';
    
    try {
        const response = await fetch(`./get-rankings.php?category=${category}&week_start=${getCurrentWeekStart()}`);
        const data = await response.json();
        
        if (data.success) {
            currentRankings[category] = data.items;
            renderRankings(category, data.items);
        } else {
            container.innerHTML = `<div class="loading-spinner">⚠️ ${data.message}</div>`;
        }
    } catch (error) {
        console.error('Load error:', error);
        container.innerHTML = '<div class="loading-spinner">⚠️ Failed to load. Check console.</div>';
    }
}

// Render rankings
function renderRankings(category, items) {
    const container = document.getElementById('top5sContainer');
    
    if (!items || items.length === 0) {
        container.innerHTML = '<div class="loading-spinner">✨ No items this week. Check back soon!</div>';
        return;
    }
    
    const hasVoted = userVotes[category] === true;
    
    const html = `
        <div class="rankings-list">
            ${items.map((item, index) => `
                <div class="rank-item" data-item-id="${item.id}">
                    <div class="rank-number rank-${index + 1}">${index + 1}</div>
                    <img class="rank-image" src="${item.image_url || '../../assets/images/top5s/placeholder.jpg'}" alt="${escapeHtml(item.item_name)}" onerror="this.src='../../assets/images/top5s/placeholder.jpg'">
                    <div class="rank-info">
                        <h4>${escapeHtml(item.item_name)}</h4>
                        <div class="rank-desc">${escapeHtml(item.description || '')}</div>
                        ${item.location_city ? `<div class="rank-location">📍 ${escapeHtml(item.location_city)}${item.location_region ? ', ' + escapeHtml(item.location_region) : ''}</div>` : ''}
                        <div class="rank-votes">✧ ${item.vote_count} votes</div>
                    </div>
                    <div class="rank-action">
                        ${currentUser ? 
                            (hasVoted ? 
                                `<span class="voted-badge">✓ Voted</span>` :
                                `<button class="vote-btn" data-item-id="${item.id}" data-category="${category}">Vote ↑</button>`
                            ) :
                            `<button class="vote-btn login-to-vote">Login to Vote</button>`
                        }
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    container.innerHTML = html;
    
    // Attach vote event listeners
    if (currentUser && !hasVoted) {
        document.querySelectorAll('.vote-btn[data-item-id]').forEach(btn => {
            btn.addEventListener('click', handleVote);
        });
    } else if (!currentUser) {
        document.querySelectorAll('.login-to-vote').forEach(btn => {
            btn.addEventListener('click', () => {
                document.getElementById('loginModal').style.display = 'flex';
            });
        });
    }
}

// Handle vote submission
async function handleVote(e) {
    const btn = e.currentTarget;
    const itemId = btn.dataset.itemId;
    const category = btn.dataset.category;
    
    btn.disabled = true;
    btn.textContent = 'Voting...';
    
    try {
        const response = await fetch('./vote.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                item_id: itemId,
                category: category,
                week_start: getCurrentWeekStart()
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            userVotes[category] = true;
            userPoints = data.new_points;
            updatePointsDisplay();
            await loadRankings(category);
            showToast('✓ Vote counted! +10 points');
        } else {
            alert(data.message || 'Vote failed');
            btn.disabled = false;
            btn.textContent = 'Vote ↑';
        }
    } catch (error) {
        console.error('Vote error:', error);
        alert('Network error. Try again.');
        btn.disabled = false;
        btn.textContent = 'Vote ↑';
    }
}

// Helper functions
function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #2B2D2A;
        color: #E9C46A;
        padding: 0.8rem 1.5rem;
        border-radius: 40px;
        z-index: 3000;
        font-size: 0.9rem;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        animation: fadeInOut 2s ease;
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
}

function updatePointsDisplay() {
    const pointsBadge = document.getElementById('pointsBadge');
    if (pointsBadge) {
        pointsBadge.textContent = `${userPoints} pts`;
    }
}

// Update countdown timer
function updateCountdown() {
    const now = new Date();
    const day = now.getDay();
    const diff = (day === 0 ? 6 : day - 1);
    const nextMonday = new Date(now);
    nextMonday.setDate(now.getDate() - diff + 7);
    nextMonday.setHours(0,0,0,0);
    
    const diffMs = nextMonday - now;
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diffMs % (86400000)) / 3600000);
    const minutes = Math.floor((diffMs % 3600000) / 60000);
    
    const countdownEl = document.getElementById('countdown');
    if (countdownEl) {
        countdownEl.textContent = `Resets in: ${days}d ${hours}h ${minutes}m`;
    }
    
    const weekDateEl = document.getElementById('weekDate');
    if (weekDateEl) {
        const weekStart = getCurrentWeekStart();
        weekDateEl.textContent = `Week of ${weekStart}`;
    }
}

// Tab switching
function initTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    let activeCategory = 'movie';
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            activeCategory = tab.dataset.category;
            loadRankings(activeCategory);
        });
    });
    
    loadRankings(activeCategory);
}

// Check user login status
async function checkUserStatus() {
    try {
        const response = await fetch('/sensenepal-deepseek-draft1/php/check-session.php');
        const data = await response.json();
        
        if (data.logged_in) {
            currentUser = data.user;
            userPoints = data.points || 0;
            
            document.getElementById('authButtons').style.display = 'none';
            const greeting = document.getElementById('userGreeting');
            if (greeting) {
                greeting.style.display = 'flex';
                document.getElementById('userName').textContent = `✌ ${data.user.fullname.split(' ')[0]}`;
                updatePointsDisplay();
            }
            
            // Load user's votes for this week
            const votesResponse = await fetch(`./get-rankings.php?action=user_votes&week_start=${getCurrentWeekStart()}`);
            const votesData = await votesResponse.json();
            if (votesData.success) {
                userVotes = votesData.votes || {};
            }
            
            const activeTab = document.querySelector('.tab-btn.active');
            if (activeTab) {
                loadRankings(activeTab.dataset.category);
            }
        }
    } catch (error) {
        console.log('User not logged in:', error);
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    checkUserStatus();
    updateCountdown();
    setInterval(updateCountdown, 60000);
});

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInOut {
        0% { opacity: 0; transform: translateX(-50%) translateY(10px); }
        15% { opacity: 1; transform: translateX(-50%) translateY(0); }
        85% { opacity: 1; transform: translateX(-50%) translateY(0); }
        100% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
    }
`;
document.head.appendChild(style);