document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Tab Switching
    const tabs = document.querySelectorAll('.nav-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            document.querySelector('.nav-tab.active').classList.remove('active');
            this.classList.add('active');
        });
    });

    // 2. Simple Like Toggle
    const likeButtons = document.querySelectorAll('.action-btn:first-child');
    likeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            if(icon.classList.contains('fa-regular')) {
                icon.className = 'fa-solid fa-thumbs-up text-primary';
                this.style.color = '#0866FF';
            } else {
                icon.className = 'fa-regular fa-thumbs-up';
                this.style.color = '#65676B';
            }
        });
    });

    // 3. Search Bar Interaction
    const searchInput = document.querySelector('.search-container input');
    searchInput.addEventListener('focus', () => {
        document.querySelector('.search-container').style.boxShadow = 'inset 0 0 0 1px #0866FF';
    });
    searchInput.addEventListener('blur', () => {
        document.querySelector('.search-container').style.boxShadow = 'none';
    });
});