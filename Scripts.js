const flipSound = document.getElementById('flipSound');

document.addEventListener('click', e => {
    const anchor = e.target.closest('a[href^="#"]');
    if (anchor) {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    }

    const pressable = e.target.closest('.btn, .social-link, .skill-tag');
    if (pressable) {
        pressable.style.transform = 'scale(0.95)';
        setTimeout(() => { pressable.style.transform = ''; }, 150);
    }

    if (e.target.closest('#flipBtn')) {
        document.body.classList.toggle('flipped');
        if (flipSound) {
            flipSound.currentTime = 0;
            flipSound.play().catch(()=>{});
        }
    }
});

window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity .5s ease-in';
    requestAnimationFrame(() => {
        requestAnimationFrame(() => { document.body.style.opacity = '1'; });
    });
});