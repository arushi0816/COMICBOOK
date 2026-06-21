// Main JavaScript for AI Comics World - Anime Edition

document.addEventListener('DOMContentLoaded', function() {
    // Initialize anime-style animations
    initAnimeScrollAnimations();
    initAnimeCardEffects();
    initAnimeButtonEffects();
    initAnimeParticleSystem();
    initAnimeLoadingStates();
    initAnimeSoundEffects();
});

// Anime-style scroll animations
function initAnimeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('anime-visible');
                // Add staggered animation delay
                const delay = Array.from(entry.target.parentNode.children).indexOf(entry.target) * 200;
                setTimeout(() => {
                    entry.target.style.animation = 'animeSlideInUp 0.8s ease-out forwards';
                }, delay);
            }
        });
    }, observerOptions);

    // Observe all anime elements
    document.querySelectorAll('.anime-universe-card, .anime-feature-card, .anime-marvel-card, .anime-dc-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        observer.observe(el);
    });
}

// Anime card effects
function initAnimeCardEffects() {
    const cards = document.querySelectorAll('.anime-universe-card, .anime-feature-card, .anime-marvel-card, .anime-dc-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.03) rotateX(5deg)';
            this.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.4)';
            
            // Add sparkle effect
            createSparkleEffect(this);
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1) rotateX(0deg)';
            this.style.boxShadow = '';
        });
    });
}

// Create sparkle effect for cards
function createSparkleEffect(element) {
    const sparkle = document.createElement('div');
    sparkle.className = 'anime-sparkle-effect';
    sparkle.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        width: 4px;
        height: 4px;
        background: #FFD700;
        border-radius: 50%;
        pointer-events: none;
        animation: sparkleBurst 0.6s ease-out forwards;
        z-index: 10;
    `;
    
    element.style.position = 'relative';
    element.appendChild(sparkle);
    
    setTimeout(() => {
        if (sparkle.parentNode) {
            sparkle.parentNode.removeChild(sparkle);
        }
    }, 600);
}

// Anime button effects
function initAnimeButtonEffects() {
    const buttons = document.querySelectorAll('.anime-btn, .anime-marvel-btn, .anime-dc-btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create anime ripple effect
            createAnimeRipple(this, e);
            
            // Add button bounce effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
        
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) rotateY(5deg)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotateY(0deg)';
        });
    });
}

// Create anime ripple effect
function createAnimeRipple(button, event) {
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: radial-gradient(circle, rgba(255,255,255,0.6) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        animation: animeRipple 0.8s ease-out forwards;
        z-index: 1;
    `;
    
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);
    
    setTimeout(() => {
        if (ripple.parentNode) {
            ripple.parentNode.removeChild(ripple);
        }
    }, 800);
}

// Anime particle system
function initAnimeParticleSystem() {
    const heroSection = document.querySelector('.anime-hero-section');
    if (!heroSection) return;
    
    // Create floating particles
    for (let i = 0; i < 20; i++) {
        createFloatingParticle(heroSection);
    }
}

function createFloatingParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'anime-floating-particle';
    particle.style.cssText = `
        position: absolute;
        width: ${Math.random() * 4 + 2}px;
        height: ${Math.random() * 4 + 2}px;
        background: rgba(255, 215, 0, ${Math.random() * 0.5 + 0.2});
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        pointer-events: none;
        animation: floatUp ${Math.random() * 10 + 10}s linear infinite;
        z-index: 1;
    `;
    
    container.appendChild(particle);
    
    // Remove particle after animation
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
        // Create new particle
        createFloatingParticle(container);
    }, (Math.random() * 10 + 10) * 1000);
}

// Anime loading states
function initAnimeLoadingStates() {
    const links = document.querySelectorAll('a[href]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href').startsWith('/')) {
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
                this.style.opacity = '0.7';
                
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.style.opacity = '1';
                }, 2000);
            }
        });
    });
}

// Anime sound effects (visual feedback)
function initAnimeSoundEffects() {
    // Add visual feedback for interactions
    document.addEventListener('click', function(e) {
        if (e.target.matches('.anime-btn, .anime-marvel-btn, .anime-dc-btn')) {
            createClickEffect(e.clientX, e.clientY);
        }
    });
}

function createClickEffect(x, y) {
    const effect = document.createElement('div');
    effect.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, rgba(255,215,0,0.8) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        animation: clickBurst 0.6s ease-out forwards;
        z-index: 9999;
        transform: translate(-50%, -50%);
    `;
    
    document.body.appendChild(effect);
    
    setTimeout(() => {
        if (effect.parentNode) {
            effect.parentNode.removeChild(effect);
        }
    }, 600);
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add anime effect CSS
const animeStyle = document.createElement('style');
animeStyle.textContent = `
    @keyframes animeSlideInUp {
        from {
            opacity: 0;
            transform: translateY(50px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes sparkleBurst {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
        }
        50% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.8;
        }
        100% {
            transform: translate(-50%, -50%) scale(2);
            opacity: 0;
        }
    }
    
    @keyframes animeRipple {
        0% {
            transform: scale(0);
            opacity: 1;
        }
        100% {
            transform: scale(1);
            opacity: 0;
        }
    }
    
    @keyframes floatUp {
        0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes clickBurst {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 1;
        }
        50% {
            transform: translate(-50%, -50%) scale(1.5);
            opacity: 0.7;
        }
        100% {
            transform: translate(-50%, -50%) scale(3);
            opacity: 0;
        }
    }
    
    .anime-visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(animeStyle);

// Console welcome message
console.log(`
    🎌 Welcome to AI Comics World - Anime Edition! 🎌
    Built with Django and anime magic! ✨
    
    Features:
    - Marvel Universe (Anime Red & Gold theme) ⚡
    - DC Universe (Anime Blue & White theme) 🛡️
    - Anime-style animations and effects 🌟
    - Floating particles and sparkles ✨
    - 3D hover effects and transitions 🎭
    - Japanese text elements (アニメ版) 🇯🇵
    - Responsive design 📱
    - Admin interface for comic management 👨‍💻
    
    Enjoy the anime experience! 楽しんでください！ 🚀
`);

