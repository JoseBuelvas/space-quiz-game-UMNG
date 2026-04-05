const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

canvas.width = 800;
canvas.height = 600;

// Estrellas
const stars = [];
for (let i = 0; i < 200; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 2 + 0.5,
    speed: Math.random() * 1.5 + 0.3,
    opacity: Math.random() * 0.8 + 0.2
  });
}

// Galaxia
const galaxy = {
  x: canvas.width / 2,
  y: canvas.height / 2,
  size: 60,
  maxSize: 340,
  speed: 0.08,
  opacity: 0.18
};

function drawStars() {
  stars.forEach(star => {
    // Mover hacia afuera desde el centro (efecto viaje)
    star.x += (star.x - canvas.width / 2) * star.speed * 0.01;
    star.y += (star.y - canvas.height / 2) * star.speed * 0.01;
    star.size += 0.005;

    // Reiniciar estrella cuando sale de pantalla
    if (star.x < 0 || star.x > canvas.width || star.y < 0 || star.y > canvas.height) {
      star.x = canvas.width / 2 + (Math.random() - 0.5) * 100;
      star.y = canvas.height / 2 + (Math.random() - 0.5) * 100;
      star.size = Math.random() * 1 + 0.3;
      star.speed = Math.random() * 1.5 + 0.3;
    }

    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
    ctx.fill();
  });
}

function drawGalaxy() {
  // La galaxia se acerca (crece)
  if (galaxy.size < galaxy.maxSize) {
    galaxy.size += galaxy.speed;
  }

  // Halo exterior difuso
  const halo = ctx.createRadialGradient(
    galaxy.x, galaxy.y, galaxy.size * 0.1,
    galaxy.x, galaxy.y, galaxy.size
  );
  halo.addColorStop(0, `rgba(160, 120, 255, ${galaxy.opacity * 1.5})`);
  halo.addColorStop(0.4, `rgba(100, 80, 200, ${galaxy.opacity})`);
  halo.addColorStop(0.75, `rgba(60, 40, 140, ${galaxy.opacity * 0.5})`);
  halo.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.beginPath();
  ctx.arc(galaxy.x, galaxy.y, galaxy.size, 0, Math.PI * 2);
  ctx.fillStyle = halo;
  ctx.fill();

  // Núcleo brillante
  const core = ctx.createRadialGradient(
    galaxy.x, galaxy.y, 0,
    galaxy.x, galaxy.y, galaxy.size * 0.35
  );
  core.addColorStop(0, `rgba(255, 240, 200, ${galaxy.opacity * 3})`);
  core.addColorStop(0.3, `rgba(200, 160, 255, ${galaxy.opacity * 2})`);
  core.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.beginPath();
  ctx.arc(galaxy.x, galaxy.y, galaxy.size * 0.35, 0, Math.PI * 2);
  ctx.fillStyle = core;
  ctx.fill();

  // Brazos espirales (píxel art simulado con puntos)
  const arms = 3;
  const pointsPerArm = 28;
  for (let a = 0; a < arms; a++) {
    const angleOffset = (a / arms) * Math.PI * 2;
    for (let p = 0; p < pointsPerArm; p++) {
      const t = p / pointsPerArm;
      const angle = angleOffset + t * Math.PI * 2.5;
      const radius = t * galaxy.size * 0.85;
      const px = galaxy.x + Math.cos(angle) * radius;
      const py = galaxy.y + Math.sin(angle) * radius * 0.45;
      const dotSize = Math.random() * 1.5 + 0.5;
      const alpha = (1 - t) * galaxy.opacity * 2.5;

      ctx.beginPath();
      ctx.arc(px, py, dotSize, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(180, 150, 255, ${alpha})`;
      ctx.fill();
    }
  }
}
document.addEventListener('click', () => {
  playMusic();
}, { once: true });

function gameLoop() {
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  drawGalaxy();
  drawStars();
  drawCabin();

  if (gameState === 'playing') {
    updateShips();
    drawQuestionBox();
    drawAnswerLabels();
    drawTarget();
    drawBullets();
    drawFeedback();
    drawLives();
  }

  if (gameState === 'gameover') {
    drawGameOver();
  }

  requestAnimationFrame(gameLoop);
}

  drawGalaxy();
  drawStars();
  drawCabin();
  updateShips();
  drawQuestionBox();
  drawAnswerLabels();
  drawTarget();
  drawBullets();

  requestAnimationFrame(gameLoop);

canvas.addEventListener('click', (e) => {
  const rect = canvas.getBoundingClientRect();
  const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
  const my = (e.clientY - rect.top) * (canvas.height / rect.height);

  if (gameState === 'gameover') {
    const bx = canvas.width / 2 - 120;
    const by = canvas.height / 2 + 40;
    if (mx >= bx && mx <= bx + 240 && my >= by && my <= by + 50) {
      lives = 3;
      currentQuestion = 0;
      gameState = 'playing';
      initShips();
      clearFeedback();
    }
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') {
    targetIndex = Math.max(0, targetIndex - 1);
  }
  if (e.key === 'ArrowRight') {
    targetIndex = Math.min(ships.length - 1, targetIndex + 1);
  }
  if (e.key === ' ') {
    e.preventDefault();
    shoot();
  }
});
initShips();
gameLoop();