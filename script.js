const tarjeta = document.getElementById('tarjeta');
const tarjeta_interior = document.getElementsByClassName('tarjeta-interior')[0];
const body = document.body;
let isCardOpen = false;

tarjeta.addEventListener('click', function () {
    if (!isCardOpen) {
        tarjeta.classList.add('open');
        isCardOpen = true;
        setTimeout(launchFireworks, 500);
    }
});

tarjeta_interior.addEventListener('click', function () {
    launchFireworks();
});

function launchFireworks() {
    const confettiCount = 150;
    const colors = [
        '#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5',
        '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4CAF50',
        '#8BC34A', '#CDDC39', '#FFEB3B', '#FFC107', '#FF9800', '#FF5722'
    ];

    // Lado izquierdo
    createFireworkBurst(colors, 30, 150, confettiCount / 2, 'left');
    // Lado derecho
    createFireworkBurst(colors, window.innerWidth - 150, window.innerWidth - 30, confettiCount / 2, 'right');
}

function createFireworkBurst(colors, startXMin, startXMax, count, side) {
    for (let i = 0; i < count; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

        // Posición inicial
        const startX = Math.random() * (startXMax - startXMin) + startXMin;
        const startY = window.innerHeight - (Math.random() * 100 + 50);

        confetti.style.left = `${startX}px`;
        confetti.style.top = `${startY}px`;

        // Dirección de la explosión
        const yExplode = -(Math.random() * (window.innerHeight * 0.4) + (window.innerHeight * 0.1));
        
        // Dispersión horizontal depende del lado
        let xExplode;
        if (side === 'left') {
            xExplode = Math.random() * (window.innerWidth * 0.3); // hacia la derecha
        } else {
            xExplode = -Math.random() * (window.innerWidth * 0.3); // hacia la izquierda
        }

        confetti.style.setProperty('--y-explode', `${yExplode}px`);
        confetti.style.setProperty('--x-explode', `${xExplode}px`);

        confetti.style.animation = `fireworks-explode ${1.8 + Math.random()}s forwards ease-out`;
        document.body.appendChild(confetti);

        confetti.addEventListener('animationend', () => confetti.remove());
    }
}



// --- Emojis Cayendo
const fallingEmojis = ['🎉', '🎈', '✨', '🎁', '💖'];
function createFallingEmoji() {
    const emoji = document.createElement('div');
    emoji.classList.add('falling-emoji');
    emoji.textContent = fallingEmojis[Math.floor(Math.random() * fallingEmojis.length)];

    const startX = Math.random() * window.innerWidth;
    emoji.style.left = `${startX}px`;

    emoji.style.setProperty('--x-offset', `${(Math.random() - 0.5) * 200}px`);
    emoji.style.setProperty('--duration', `${8 + Math.random() * 7}s`);

    body.appendChild(emoji);

    emoji.addEventListener('animationend', () => {
        emoji.remove();
    });
}

setInterval(createFallingEmoji, 700);