// Function to add a background shadow to the header when scrolling
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
        header.style.background = '#ffffff';
    } else {
        header.style.boxShadow = '0 8px 25px rgba(0,0,0,0.05)';
        header.style.background = '#f1f5ff';
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

console.log("Portfolio of Sanika Joshilkar loaded successfully.");