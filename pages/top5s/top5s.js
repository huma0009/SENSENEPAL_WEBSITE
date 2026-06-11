// Top 5's Page - Voting System

let currentUser = null;
let userPoints = 0;
let currentCategory = 'movie';
let userVotes = {};

// Sample Top 5 Data (will come from database eventually)
const top5Data = {
    movie: {
        items: [
            { id: 1, name: "Pashupati Prasad 2", votes: 1245, desc: "Comedy-drama sequel" },
            { id: 2, name: "Halkara", votes: 982, desc: "Political satire" },
            { id: 3, name: "Jai Bhole", votes: 756, desc: "Action spiritual journey" },
            { id: 4, name: "Kabaddi 4", votes: 543, desc: "Hit franchise" },
            { id: 5, name: "Maitighar", votes: 432, desc: "Family drama" }
        ]
    },
    music: {
        items: [
            { id: 1, name: "Hawa Jastai - Sajjan Raj Vaidya", votes: 2341, desc: "Melancholic indie" },
            { id: 2, name: "Kutu Ma Kutu - Yabesh Thapa", votes: 1876, desc: "Folk fusion" },
            { id: 3, name: "Swinga Hai - Albatross", votes: 1234, desc: "Rock revival" },
            { id: 4, name: "Rato Tika - Nabin K Bhattarai", votes: 987, desc: "Dashain anthem" },
            { id: 5, name: "Manchhe - Bipul Chettri", votes: 876, desc: "Timeless folk" }
        ]
    },
    destination: {
        items: [
            { id: 1, name: "Upper Mustang", votes: 987, desc: "Forbidden kingdom" },
            { id: 2, name: "Everest Base Camp", votes: 876, desc: "Roof of the world" },
            { id: 3, name: "Rara Lake", votes: 765, desc: "Deepest lake" },
            { id: 4, name: "Bandipur", votes: 654, desc: "Newari hill town" },
            { id: 5, name: "Ilam", votes: 543, desc: "Tea gardens" }
        ]
    },
    food: {
        items: [
            { id: 1, name: "Momo", votes: 3456, desc: "Nepal's favorite dumpling" },
            { id: 2, name: "Dal Bhat", votes: 2876, desc: "Daily staple" },
            { id: 3, name: "Newari Khaja Set", votes: 1987, desc: "Traditional platter" },
            { id: 4, name: "Yomari", votes: 1234, desc: "Sweet dumpling" },
            { id: 5, name: "Sel Roti", votes: 987, desc: "Rice donut" }
        ]
    },
    personality: {
        items: [
            { id: 1, name: "Sajjan Raj Vaidya", votes: 2345, desc: "Singer-songwriter" },
            { id: 2, name: "Nabin K Bhattarai", votes: 1876, desc: "Singer" },
            { id: 3, name: "Dayahang Rai", votes: 1567, desc: "Actor" },
            { id: 4, name: "Bipul Chettri", votes: 1234, desc: "Folk singer" },
            { id: 5, name: "Anup Bhandari", votes: 987, desc: "Actor/Director" }
        ]
    },
    book: {
        items: [
            { id: 1, name: "Palpasa Café", votes: 987, desc: "Narayan Wagle" },
            { id: 2, name: "Seto Dharti", votes: 876, desc: "Amar Neupane" },
            { id: 3, name: "Jhola", votes: 765, desc: "Krishna Dharabasi" },
            { id: 4, name: "The Guru of Love", votes: 654, desc: "Samrat Upadhyay" },
            { id: 5, name: "Phirphire", votes: 543, desc: "Dhruba Gautam" }
        ]
    },
    place: {
        items: [
            { id: 1, name: "Phewa Lake", votes: 2345, desc: "Pokhara's gem" },
            { id: 2, name: "Nagarkot", votes: 1876, desc: "Sunrise view" },
            { id: 3, name: "Dhulikhel", votes: 1567, desc: "Himalayan view" },
            { id: 4, name: "Tansen", votes: 1234, desc: "Palpali caps" },
            { id: 5, name: "Sailung", votes: 987, desc: "100 mountains" }
        ]
    },
    hotel: {
        items: [
            { id: 1, name: "Hotel Jampa", votes: 1234, desc: "Boutique in Thamel" },
            { id: 2, name: "Dwarika's Hotel", votes: 1098, desc: "Heritage luxury" },
            { id: 3, name: "Patan Guest House", votes: 987, desc: "Cozy courtyard" },
            { id: 4, name: "Temple Tree", votes: 876, desc: "Lakeside Pokhara" },
            { id: 5, name: "Hotel Shanker", votes: 765, desc: "Converted palace" }
        ]
    }
};

// Get current week start (Monday)
function getCurrentWeekStart() {
    const now = new Date();
    const day = now.getDay();
    const diff = (day === 0 ? 6 : day - 1);
    const monday = new Date(now);
    monday.setDate(now.getDate() - diff);
    monday.setHours(0, 0, 0, 0);
    return monday.toISOString().split('T')[0];
}

// Update countdown timer
function updateCountdown() {
    const now = new Date();
    const day = now.getDay();
    const diff = (day === 0 ? 6 : day - 1);
    const nextMonday = new Date(now);
    nextMonday.setDate(now.getDate() - diff + 7);
    nextMonday.setHours(0, 0, 0, 0);
    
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
        weekDateEl.textContent = `Week of ${getCurrentWeekStart()}`;
    }
}

// Render rankings for current category
function renderRankings() {
    const container = document.getElementById('top5sContainer');
    const categoryData = top5Data[currentCategory];
    
    if (!categoryData) {
        container.innerHTML = '<div class="loading-spinner">✨ Coming soon! ✨</div>';
        return;
    }
    
    const hasVoted = userVotes[currentCategory] === true;
    
    const rankingsHtml = `
        <div class="rankings-list">
            ${categoryData.items.map((item, index) => `
                <div class="rank-item" data-item-id="${item.id}">
                    <div class="rank-number rank-${index + 1}">${index + 1}</div>
                    <div class="rank-info">
                        <h4>${escapeHtml(item.name)}</h4>
                        <div class="rank-desc">${escapeHtml(item.desc)}</div>
                        <div class="rank-stats">
                            <span class="vote-count">✧ ${item.votes} votes</span>
                        </div>
                    </div>
                    <div class="rank-action">
                        ${currentUser ? 
                            (hasVoted ? 
                                `<span class="voted-badge">✓ Voted</span>` :
                                `<button class="vote-btn" data-item-id="${item.id}" data-category="${currentCategory}">Vote ↑</button>`
                            ) :
                            `<button class="vote-btn login-to-vote">Login to Vote</button>`
                        }
                    </div>
                </div>
            `).join('')}
            
            <!-- Sixth Spot - User Suggestion -->
            <div class="sixth-spot">
                <button class="sixth-btn" id="suggestSpotBtn">
                    ✨ Your suggestion here? ✨<br>
                    <small>Don't see your favorite? Add it!</small>
                </button>
            </div>
        </div>
    `;
    
    container.innerHTML = rankingsHtml;
    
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
    
    // Suggest button
    const suggestBtn = document.getElementById('suggestSpotBtn');
    if (suggestBtn) {
        suggestBtn.addEventListener('click', () => {
            if (currentUser) {
                document.getElementById('suggestModal').style.display = 'flex';
            } else {
                document.getElementById('loginModal').style.display = 'flex';
            }
        });
    }
}

// Handle vote
async function handleVote(e) {
    const btn = e.currentTarget;
    const itemId = btn.dataset.itemId;
    const category = btn.dataset.category;
    
    btn.disabled = true;
    btn.textContent = 'Voting...';
    
    // Simulate vote (will connect to PHP later)
    setTimeout(() => {
        userVotes[category] = true;
        userPoints += 10;
        updatePointsDisplay();
        
        // Update vote count in UI
        const categoryData = top5Data[category];
        const item = categoryData.items.find(i => i.id == itemId);
        if (item) {
            item.votes += 1;
        }
        
        renderRankings();
        showToast('✓ Vote counted! +10 points');
    }, 500);
}

function updatePointsDisplay() {
    const pointsBadge = document.getElementById('pointsBadge');
    if (pointsBadge) {
        pointsBadge.textContent = `${userPoints} pts`;
    }
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--espresso);
        color: var(--mustard);
        padding: 0.8rem 1.5rem;
        border-radius: 40px;
        z-index: 3000;
        font-size: 0.85rem;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        animation: fadeInOut 2s ease;
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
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

// Tab switching
function initTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentCategory = tab.dataset.category;
            renderRankings();
        });
    });
}

// Check user login status (mock)
function checkUserStatus() {
    // Mock - will connect to PHP later
    const hasUser = localStorage.getItem('sensenepal_user');
    if (hasUser) {
        currentUser = { name: localStorage.getItem('sensenepal_name') };
        userPoints = parseInt(localStorage.getItem('sensenepal_points')) || 0;
        
        document.getElementById('authButtons').style.display = 'none';
        const statsBar = document.getElementById('userStatsBar');
        if (statsBar) {
            statsBar.style.display = 'flex';
            document.getElementById('userName').textContent = currentUser.name;
            updatePointsDisplay();
        }
    }
}

// Suggest form handler
const suggestForm = document.getElementById('suggestForm');
if (suggestForm) {
    suggestForm.onsubmit = (e) => {
        e.preventDefault();
        const category = document.getElementById('suggestCategory').value;
        const name = document.getElementById('suggestName').value;
        
        if (category && name) {
            showToast('✨ Thanks for your suggestion! +50 points pending review');
            document.getElementById('suggestModal').style.display = 'none';
            suggestForm.reset();
            
            // Add bonus points
            userPoints += 50;
            updatePointsDisplay();
            localStorage.setItem('sensenepal_points', userPoints);
        }
    };
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initTabs();
    renderRankings();
    updateCountdown();
    setInterval(updateCountdown, 60000);
    checkUserStatus();
    
    // Suggest modal
    const suggestModal = document.getElementById('suggestModal');
    const suggestBtn = document.getElementById('suggestBtn');
    const closeSuggest = document.querySelector('.close-suggest');
    
    if (suggestBtn) {
        suggestBtn.onclick = () => {
            if (currentUser) {
                suggestModal.style.display = 'flex';
            } else {
                document.getElementById('loginModal').style.display = 'flex';
            }
        };
    }
    if (closeSuggest) closeSuggest.onclick = () => suggestModal.style.display = 'none';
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