// SENSENEPAL - Main JavaScript
// Handles navigation, modals, and category page links

document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // MODAL HANDLERS
    // ========================================
    const signupModal = document.getElementById('signupModal');
    const loginModal = document.getElementById('loginModal');
    const planModal = document.getElementById('planModal');
    
    const signupBtn = document.getElementById('signupBtn');
    const loginBtn = document.getElementById('loginBtn');
    const planNavBtn = document.getElementById('planNavBtn');
    const planTripBtn = document.getElementById('planTripBtn');
    
    const closeBtns = document.querySelectorAll('.close, .close-plan');
    
    function openModal(modal) {
        if (modal) modal.style.display = 'flex';
    }
    
    function closeModal(modal) {
        if (modal) modal.style.display = 'none';
    }
    
    if (signupBtn) signupBtn.onclick = () => openModal(signupModal);
    if (loginBtn) loginBtn.onclick = () => openModal(loginModal);
    if (planNavBtn) planNavBtn.onclick = (e) => {
        e.preventDefault();
        openModal(planModal);
    };
    if (planTripBtn) planTripBtn.onclick = () => openModal(planModal);
    
    closeBtns.forEach(btn => {
        btn.onclick = () => {
            closeModal(signupModal);
            closeModal(loginModal);
            closeModal(planModal);
        };
    });
    
    window.onclick = (e) => {
        if (e.target === signupModal) closeModal(signupModal);
        if (e.target === loginModal) closeModal(loginModal);
        if (e.target === planModal) closeModal(planModal);
    };
    
    // ========================================
    // CATEGORY PAGE NAVIGATION
    // ========================================
    
    // Map category to page URL
    const categoryPages = {
        'adventure': 'pages/adventure.html',
        'nature': 'pages/nature.html',
        'heritage': 'pages/heritage.html',
        'festivals': 'pages/festivals.html',
        'lifestyle': 'pages/lifestyle.html',
        'sports': 'pages/sports.html',
        'entertainment': 'pages/entertainment.html',
        'literature': 'pages/literature.html'
    };
    
    // Secondary navigation links (top category bar)
    const secondaryNavLinks = document.querySelectorAll('.secondary-nav a');
    secondaryNavLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.dataset.category;
            if (category && categoryPages[category]) {
                window.location.href = categoryPages[category];
            }
        });
    });
    
    // Category cards (below map)
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            if (category && categoryPages[category]) {
                window.location.href = categoryPages[category];
            }
        });
    });
    
    // Top 5's items - navigate to Top 5's page with category filter
    const top5sItems = document.querySelectorAll('.top5s-item');
    top5sItems.forEach(item => {
        item.addEventListener('click', function() {
            const category = this.dataset.category;
            if (category) {
                window.location.href = `pages/top5s/?category=${category}`;
            } else {
                window.location.href = 'pages/top5s/';
            }
        });
    });
    
    // ========================================
    // PLAN TRIP FORM HANDLER
    // ========================================
    const tripDays = document.getElementById('tripDays');
    const daysLabel = document.getElementById('daysLabel');
    
    if (tripDays && daysLabel) {
        tripDays.addEventListener('input', function() {
            daysLabel.textContent = this.value + ' days';
        });
    }
    
    // Month selection
    const monthCards = document.querySelectorAll('.month-card');
    let selectedMonth = 10;
    
    monthCards.forEach(card => {
        card.addEventListener('click', () => {
            monthCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            selectedMonth = parseInt(card.dataset.month);
        });
    });
    
    // Interest chips in modal
    const modalInterestChips = document.querySelectorAll('.plan-interest-group .interest-chip');
    let selectedInterests = [];
    
    modalInterestChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const interest = chip.dataset.interest;
            if (chip.classList.contains('selected')) {
                chip.classList.remove('selected');
                selectedInterests = selectedInterests.filter(i => i !== interest);
            } else {
                chip.classList.add('selected');
                selectedInterests.push(interest);
            }
        });
    });
    
    // Sidebar interest chips (simplified)
    const sidebarInterestChips = document.querySelectorAll('.interest-buttons .interest-chip');
    let sidebarSelectedInterests = [];
    
    sidebarInterestChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const interest = chip.dataset.interest;
            if (chip.classList.contains('selected')) {
                chip.classList.remove('selected');
                sidebarSelectedInterests = sidebarSelectedInterests.filter(i => i !== interest);
            } else {
                chip.classList.add('selected');
                sidebarSelectedInterests.push(interest);
            }
        });
    });
    
    // Plan form submission (modal version)
    const planForm = document.getElementById('planForm');
    if (planForm) {
        planForm.onsubmit = (e) => {
            e.preventDefault();
            
            const days = parseInt(tripDays.value);
            const currentYear = new Date().getFullYear();
            let year = currentYear;
            if (selectedMonth < new Date().getMonth() + 1) {
                year = currentYear + 1;
            }
            
            const startDate = new Date(year, selectedMonth - 1, 1);
            const endDate = new Date(year, selectedMonth - 1, days);
            
            const startDateStr = startDate.toISOString().split('T')[0];
            const endDateStr = endDate.toISOString().split('T')[0];
            
            if (selectedInterests.length === 0) {
                alert('✨ Please select at least one interest!');
                return;
            }
            
            window.location.href = `plan-results.html?start_date=${startDateStr}&end_date=${endDateStr}&interests=${selectedInterests.join(',')}`;
        };
    }
    
    // Sidebar plan button (simplified)
    const sidebarPlanBtn = document.getElementById('planTripBtn');
    if (sidebarPlanBtn) {
        sidebarPlanBtn.addEventListener('click', () => {
            const startDate = document.getElementById('startDate').value;
            const endDate = document.getElementById('endDate').value;
            
            if (!startDate || !endDate) {
                alert('Please select both start and end dates');
                return;
            }
            
            if (sidebarSelectedInterests.length === 0) {
                alert('✨ Please select at least one interest!');
                return;
            }
            
            window.location.href = `plan-results.html?start_date=${startDate}&end_date=${endDate}&interests=${sidebarSelectedInterests.join(',')}`;
        });
    }
    
    // ========================================
    // AUTH FORM HANDLERS (Mock for now)
    // ========================================
    const signupForm = document.getElementById('signupForm');
    const loginForm = document.getElementById('loginForm');
    
    if (signupForm) {
        signupForm.onsubmit = (e) => {
            e.preventDefault();
            const name = document.getElementById('fullname').value;
            alert(`Welcome to Sensenepal, ${name}! You can now vote and save favorites.`);
            closeModal(signupModal);
        };
    }
    
    if (loginForm) {
        loginForm.onsubmit = (e) => {
            e.preventDefault();
            alert('Logged in successfully!');
            closeModal(loginModal);
        };
    }
    
    // ========================================
    // EXPAND/CONTRACT CATEGORIES
    // ========================================
    const expandBtn = document.getElementById('expandCategoriesBtn');
    const extendedGrid = document.getElementById('extendedCategories');
    
    if (expandBtn && extendedGrid) {
        expandBtn.addEventListener('click', () => {
            if (extendedGrid.style.display === 'none' || extendedGrid.style.display === '') {
                extendedGrid.style.display = 'grid';
                expandBtn.innerHTML = '− Show Less';
            } else {
                extendedGrid.style.display = 'none';
                expandBtn.innerHTML = '+ 4 More Categories';
            }
        });
    }
    
    console.log('Sensenepal main.js loaded');
    
});