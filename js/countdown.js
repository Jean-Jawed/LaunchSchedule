// ========================================
// COUNTDOWN TIMER
// ========================================

function updateCountdown(element) {
    const targetDate = new Date(element.getAttribute('data-target'));
    const now = new Date();
    const diff = targetDate - now;
    
    if (diff <= 0) {
        // Launch has happened
        const timeSinceLaunch = Math.abs(diff);
        const hours = Math.floor(timeSinceLaunch / (1000 * 60 * 60));
        const minutes = Math.floor((timeSinceLaunch % (1000 * 60 * 60)) / (1000 * 60));
        
        element.textContent = `T+${hours}h ${minutes}m`;
        element.classList.remove('imminent');
        return;
    }
    
    // Calculate time remaining
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    // Format countdown
    let countdownText = 'T-';
    
    if (days > 0) {
        countdownText += `${days}d ${hours}h ${minutes}m`;
    } else if (hours > 0) {
        countdownText += `${hours}h ${minutes}m ${seconds}s`;
    } else {
        countdownText += `${minutes}m ${seconds}s`;
    }
    
    element.textContent = countdownText;
    
    // Add imminent class if less than 1 hour
    if (diff < 3600000) {
        element.classList.add('imminent');
    } else {
        element.classList.remove('imminent');
    }
}

function startAllCountdowns() {
    const countdownElements = document.querySelectorAll('.countdown-time');
    
    // Update all countdowns immediately
    countdownElements.forEach(element => {
        updateCountdown(element);
    });
    
    // Update every second
    setInterval(() => {
        countdownElements.forEach(element => {
            updateCountdown(element);
        });
    }, 1000);
}

// Auto-start if countdown elements exist
if (document.querySelector('.countdown-time')) {
    setTimeout(startAllCountdowns, 100);
}

console.log('⏱️ Countdown Module loaded');