function showLove() {
    const messageBox = document.getElementById('messageBox');
    messageBox.classList.remove('hidden');
    
    // Create celebration effect
    createConfetti();
    createSparkles();
    
    // Play a cute sound effect (optional)
    // You can add a sound effect here if you want
}

function moveButton(button) {
    const maxX = window.innerWidth - button.offsetWidth - 50;
    const maxY = window.innerHeight - button.offsetHeight - 50;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    button.style.position = 'fixed';
    button.style.left = randomX + 'px';
    button.style.top = randomY + 'px';
    
    // Add a little bounce effect
    button.style.transform = 'scale(0.9)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 200);
    
    // Create a heart where the button was
    createHeartAtPosition(button);
}

function createHeartAtPosition(element) {
    const rect = element.getBoundingClientRect();
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'fixed';
    heart.style.left = rect.left + 'px';
    heart.style.top = rect.top + 'px';
    heart.style.fontSize = '30px';
    heart.style.animation = 'float 2s ease-out forwards';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9999';
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 2000);
}

function createConfetti() {
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.innerHTML = ['❤️', '💖', '💗', '💓', '💕', '💘'][Math.floor(Math.random() * 6)];
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10%';
            confetti.style.fontSize = (Math.random() * 20 + 10) + 'px';
            confetti.style.animation = `moveHeart ${Math.random() * 3 + 2}s linear forwards`;
            confetti.style.zIndex = '9999';
            confetti.style.opacity = '0.8';
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }, i * 100);
    }
}

function createSparkles() {
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '✨';
            sparkle.style.position = 'fixed';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.fontSize = (Math.random() * 30 + 10) + 'px';
            sparkle.style.animation = 'sparkle 1s ease-out forwards';
            sparkle.style.zIndex = '9999';
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 1000);
        }, i * 100);
    }
}

// Add floating hearts continuously
function startFloatingHearts() {
    setInterval(() => {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.bottom = '-10%';
        heart.style.fontSize = (Math.random() * 30 + 10) + 'px';
        heart.style.animation = `float ${Math.random() * 4 + 3}s linear forwards`;
        heart.style.opacity = '0.6';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '0';
        
        document.querySelector('.hearts-background').appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 8000);
    }, 500);
}

// Initialize floating hearts when page loads
window.onload = () => {
    startFloatingHearts();
    
    // Add click effect to yes button
    document.querySelector('.yes-btn').addEventListener('click', function(e) {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const x = e.clientX + (Math.random() - 0.5) * 200;
                const y = e.clientY + (Math.random() - 0.5) * 200;
                
                const heart = document.createElement('div');
                heart.innerHTML = '❤️';
                heart.style.position = 'fixed';
                heart.style.left = x + 'px';
                heart.style.top = y + 'px';
                heart.style.fontSize = '20px';
                heart.style.animation = 'float 2s ease-out forwards';
                heart.style.pointerEvents = 'none';
                heart.style.zIndex = '9999';
                
                document.body.appendChild(heart);
                
                setTimeout(() => {
                    heart.remove();
                }, 2000);
            }, i * 100);
        }
    });
};

// Prevent the no button from being clicked
document.querySelector('.no-btn').addEventListener('click', function(e) {
    e.preventDefault();
    moveButton(this);
});