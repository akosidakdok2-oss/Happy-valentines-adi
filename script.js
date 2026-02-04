const landingPage = document.getElementById('landing-page');
const mainPage = document.getElementById('main-page');
const startBtn = document.getElementById('startBtn');
const bgMusic = document.getElementById('bgMusic');

const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const questionUI = document.getElementById('question-ui');
const topImage = document.getElementById('top-image');
const celebration = document.getElementById('celebration');

let yesScale = 1;

// 1. Start Interaction
startBtn.addEventListener('click', () => {
    bgMusic.play().catch(e => console.log("Audio error:", e));
    landingPage.classList.add('hidden');
    mainPage.classList.remove('hidden');
    
    // Position No button relatively at first
    noBtn.style.position = 'relative'; 
});

// 2. No Button Logic (Run Away)
noBtn.addEventListener('click', () => {
    // Grow Yes Button
    yesScale += 0.4;
    yesBtn.style.transform = `scale(${yesScale})`;

    // Move No Button Randomly
    noBtn.style.position = 'fixed'; // Use fixed to move relative to screen
    const randomX = Math.random() * (window.innerWidth - 100);
    const randomY = Math.random() * (window.innerHeight - 50);
    
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
});

// 3. Yes Button Logic (Success)
yesBtn.addEventListener('click', () => {
    // Hide the question text AND the top image
    questionUI.classList.add('hidden');
    topImage.classList.add('hidden'); 
    
    // Show celebration
    celebration.classList.remove('hidden');
    
    setInterval(createHeart, 100);
});

// 4. Hearts
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 2 + 's';
    heart.style.fontSize = Math.random() * 20 + 20 + 'px';
    document.body.appendChild(heart);
    setTimeout(() => { heart.remove(); }, 5000);
}

setInterval(createHeart, 300);