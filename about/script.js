
// Star Cursor Effect

let lastStarTime = 0;

document.addEventListener('mousemove', (event) => {

    const now = Date.now();

    if (now - lastStarTime < 35) return;

    lastStarTime = now;

    const star = document.createElement('span');
    star.classList.add('star');

    const starShapes = ['✦', '✧', '⋆', '★'];

    star.textContent =
        starShapes[Math.floor(Math.random() * starShapes.length)];

    star.style.left = event.clientX + 'px';
    star.style.top = event.clientY + 'px';

    const size = Math.random() * 18 + 5;
    star.style.fontSize = size + 'px';
    const moveX = (Math.random() - 0.5) * 180;
    const moveY = Math.random() * 80 + 85;
    const rotate = Math.random() * 180 - 90;
    star.style.setProperty('--moveX', moveX + 'px');
    star.style.setProperty('--moveY', moveY + 'px');
    star.style.setProperty('--rotate', rotate + 'deg');

    document.body.appendChild(star);

    setTimeout(() => {
        star.remove();
    }, 900);
});
