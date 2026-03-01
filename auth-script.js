document.getElementById('toSignup').addEventListener('click', () => {
    document.getElementById('authCard').classList.add('show-signup');
});

document.getElementById('toLogin').addEventListener('click', () => {
    document.getElementById('authCard').classList.remove('show-signup');
});

const handleAuth = (e) => {
    e.preventDefault();
    document.getElementById('loader').style.display = 'flex';
    setTimeout(() => {
        window.location.href = 'home.html';
    }, 1200);
};

document.getElementById('loginForm').addEventListener('submit', handleAuth);
document.getElementById('signupForm').addEventListener('submit', handleAuth);