// ========================================
// PROGRESS BAR
// ========================================

function updateProgressBar() {
    const progressBar = document.getElementById('progress-bar');
    if (!progressBar) return;
    
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
}

window.addEventListener('scroll', updateProgressBar);

// ========================================
// HEADER SCROLL EFFECT
// ========================================

let lastScroll = 0;

window.addEventListener('scroll', () => {
    const header = document.querySelector('.main-header');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ========================================
// VIDEO AUDIO CONTROLS
// ========================================

const video = document.getElementById('hero-video');
const muteToggle = document.getElementById('mute-toggle');
const volumeSlider = document.getElementById('volume-slider');
const soundWaves = document.getElementById('sound-waves');

if (video && muteToggle && volumeSlider) {
    // Toggle Mute
    muteToggle.addEventListener('click', () => {
        if (video.muted) {
            video.muted = false;
            volumeSlider.value = video.volume * 100;
            if (soundWaves) soundWaves.style.display = 'block';
        } else {
            video.muted = true;
            if (soundWaves) soundWaves.style.display = 'none';
        }
    });
    
    // Volume Slider
    volumeSlider.addEventListener('input', (e) => {
        const volume = e.target.value / 100;
        video.volume = volume;
        video.muted = volume === 0;
        
        if (soundWaves) {
            soundWaves.style.display = volume === 0 ? 'none' : 'block';
        }
    });
    
    // Initial state
    video.volume = 0;
    video.muted = true;
    if (soundWaves) soundWaves.style.display = 'none';
}

// ========================================
// STATS COUNTER ANIMATION
// ========================================

function animateCounter(element) {
    const target = parseFloat(element.getAttribute('data-target'));
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    
    const isDecimal = target % 1 !== 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        if (isDecimal) {
            element.textContent = current.toFixed(1);
        } else if (target >= 1000) {
            element.textContent = Math.floor(current).toLocaleString() + '+';
        } else {
            element.textContent = Math.floor(current);
        }
    }, duration / steps);
}

// Intersection Observer for Stats
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(num => {
                if (!num.classList.contains('animated')) {
                    num.classList.add('animated');
                    animateCounter(num);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats-section');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// ========================================
// SCROLL REVEAL FOR CARDS
// ========================================

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 100);
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

function observeCards() {
    const cards = document.querySelectorAll('.launch-card');
    cards.forEach(card => {
        revealObserver.observe(card);
    });
}

// Call this after cards are loaded
if (document.querySelector('.launches-grid')) {
    setTimeout(observeCards, 100);
}

// ========================================
// ROCKET EASTER EGG
// ========================================

const logoEasterEgg = document.getElementById('logo-easter-egg');
const rocketAnimation = document.getElementById('rocket-easter-egg');

if (logoEasterEgg && rocketAnimation) {
    let clickCount = 0;
    let clickTimer;
    
    logoEasterEgg.addEventListener('click', () => {
        clickCount++;
        
        clearTimeout(clickTimer);
        clickTimer = setTimeout(() => {
            clickCount = 0;
        }, 500);
        
        if (clickCount === 3) {
            clickCount = 0;
            launchRocket();
        }
    });
    
    function launchRocket() {
        rocketAnimation.classList.remove('launch');
        void rocketAnimation.offsetWidth; // Trigger reflow
        rocketAnimation.classList.add('launch');
        
        setTimeout(() => {
            rocketAnimation.classList.remove('launch');
        }, 3000);
    }
}

// ========================================
// PARALLAX EFFECT ON VIDEO
// ========================================

window.addEventListener('scroll', () => {
    const videoContainer = document.querySelector('.video-container');
    if (videoContainer && window.scrollY < window.innerHeight) {
        const scrolled = window.scrollY;
        videoContainer.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// ========================================
// PAGE LOAD FADE IN
// ========================================

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

console.log('🚀 Launch Schedule - Ready for liftoff!');