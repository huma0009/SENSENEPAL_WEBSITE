document.addEventListener('DOMContentLoaded', function() {
    // Modal elements
    const signupModal = document.getElementById('signupModal');
    const loginModal = document.getElementById('loginModal');
    const signupBtn = document.getElementById('signupBtn');
    const loginBtn = document.getElementById('loginBtn');
    const closeBtns = document.querySelectorAll('.close');
    const footerSignup = document.getElementById('footerSignup');
    
    // Open modals
    if(signupBtn) signupBtn.onclick = () => signupModal.style.display = 'flex';
    if(loginBtn) loginBtn.onclick = () => loginModal.style.display = 'flex';
    if(footerSignup) footerSignup.onclick = (e) => {
        e.preventDefault();
        signupModal.style.display = 'flex';
    };
    
    // Close modals
    closeBtns.forEach(btn => {
        btn.onclick = function() {
            signupModal.style.display = 'none';
            loginModal.style.display = 'none';
        };
    });
    
    window.onclick = function(e) {
        if(e.target === signupModal) signupModal.style.display = 'none';
        if(e.target === loginModal) loginModal.style.display = 'none';
    };
    
    // Signup handler (connects to PHP backend)
    const signupForm = document.getElementById('signupForm');
    if(signupForm) {
        signupForm.onsubmit = async function(e) {
            e.preventDefault();
            const fullname = document.getElementById('fullname').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            const response = await fetch('/sensenepal-deepseek-draft1/php/signup.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fullname, email, password })
            });
            const data = await response.json();
            if(data.success) {
                alert('Signup successful! You can now login.');
                signupModal.style.display = 'none';
                signupForm.reset();
            } else {
                alert('Error: ' + data.message);
            }
        };
    }
    
    // Login handler
    const loginForm = document.getElementById('loginForm');
    if(loginForm) {
        loginForm.onsubmit = async function(e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            const response = await fetch('/sensenepal-deepseek-draft1/php/login.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await response.json();
            if(data.success) {
                alert('Welcome back!');
                loginModal.style.display = 'none';
                loginForm.reset();
                // Reload to reflect logged-in state
                location.reload();
            } else {
                alert('Login failed: ' + data.message);
            }
        };
    }
});