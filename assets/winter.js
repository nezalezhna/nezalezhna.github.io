// Falling snow over the first screen.
const canvas = document.querySelector('.snow');
const ctx = canvas.getContext('2d');
const still = matchMedia('(prefers-reduced-motion: reduce)');
let width, height, flakes = [], frame = 0, last = 0, visible = true;

const makeFlake = (anywhere) => {
    const depth = Math.random() ** 2; // most flakes are far away: small and slow
    return {
        x: Math.random() * width,
        y: anywhere ? Math.random() * height : -8,
        r: 0.9 + depth * 3.1,
        speed: 22 + depth * 62,
        sway: 8 + Math.random() * 22,
        phase: Math.random() * 6.28,
        alpha: 0.45 + Math.random() * 0.5,
    };
};

function resize() {
    const box = canvas.getBoundingClientRect();
    if (box.width === width && Math.abs(box.height - height) < 1) return;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    ({ width, height } = box);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.fillStyle = '#fff';
    const count = Math.max(60, Math.min(190, Math.round(width * height / 7000)));
    flakes = Array.from({ length: count }, () => makeFlake(true));
    draw(0);
}

function draw(seconds) {
    const wind = Math.sin(performance.now() / 7000) * 14;
    ctx.clearRect(0, 0, width, height);
    for (const [i, s] of flakes.entries()) {
        s.y += s.speed * seconds;
        s.phase += seconds;
        s.x += (wind + Math.cos(s.phase) * s.sway) * seconds * (s.r / 2);
        if (s.y > height + 8) flakes[i] = makeFlake(false);
        if (s.x < -8) s.x = width + 8;
        if (s.x > width + 8) s.x = -8;
        ctx.globalAlpha = s.alpha;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, 6.29);
        ctx.fill();
    }
}

function tick(now) {
    draw(Math.min((now - last) / 1000, 0.05));
    last = now;
    frame = requestAnimationFrame(tick);
}

function update() {
    cancelAnimationFrame(frame);
    if (!visible || still.matches) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
}

new ResizeObserver(resize).observe(canvas);
new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }).observe(canvas);
still.addEventListener('change', update);
