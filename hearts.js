function createHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '💖';
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '0';
    heart.style.transition = 'transform 5s linear, opacity 5s linear';
    heart.style.transform = 'translateY(0)';
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.style.transform = 'translateY(-100vh)';
        heart.style.opacity = '0';
    }, 50);

    setTimeout(() => heart.remove(), 5000);
}

setInterval(createHeart, 300);
