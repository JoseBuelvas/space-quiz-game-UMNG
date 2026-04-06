const ships = [];
const explosions = [];

const SHIP_COLORS = [
  { body: '#4a8aff', accent: '#aaddff', engine: '#0af0ff' }, // azul
  { body: '#ff4a8a', accent: '#ffaadd', engine: '#ff0aaa' }, // rosa
  { body: '#4aff8a', accent: '#aaffcc', engine: '#0affa0' }, // verde
  { body: '#ffaa4a', accent: '#ffddaa', engine: '#ffcc00' }, // dorado
];

function createShip(index) {
  const spacing = 155;
  const startX = 165 + index * spacing;
  return {
    index: index,
    x: startX,
    y: 90,
    width: 80,
    height: 60,
    speed: 0.05,
    color: SHIP_COLORS[index],
    label: 'NAVE ' + (index + 1),
  };
}

function initShips() {
  ships.length = 0;
  for (let i = 0; i < 4; i++) {
    ships.push(createShip(i));
  }
}

function drawPixelShip(x, y, color) {
  const c = color;

  // Motor / propulsor trasero
  const engineGlow = ctx.createRadialGradient(x, y + 35, 0, x, y + 35, 22);
  engineGlow.addColorStop(0, c.engine.replace(')', ', 0.8)').replace('rgb', 'rgba'));
  engineGlow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.beginPath();
  ctx.arc(x, y + 35, 22, 0, Math.PI * 2);
  ctx.fillStyle = engineGlow;
  ctx.fill();

  // Llama del motor
  ctx.fillStyle = c.engine;
  ctx.fillRect(x - 6, y + 28, 12, 14);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x - 3, y + 28, 6, 7);

  // Cuerpo principal (pixel art)
  ctx.fillStyle = c.body;
  ctx.fillRect(x - 20, y, 40, 28);

  // Cabina / cockpit
  ctx.fillStyle = c.accent;
  ctx.fillRect(x - 10, y - 14, 20, 16);

  // Vidrio cockpit
  ctx.fillStyle = '#001a33';
  ctx.fillRect(x - 7, y - 11, 14, 10);
  ctx.fillStyle = '#0af0ff';
  ctx.fillRect(x - 6, y - 10, 5, 4);

  // Alas izquierda
  ctx.fillStyle = c.body;
  ctx.fillRect(x - 38, y + 10, 20, 14);
  ctx.fillStyle = c.accent;
  ctx.fillRect(x - 38, y + 10, 6, 14);

  // Alas derecha
  ctx.fillStyle = c.body;
  ctx.fillRect(x + 18, y + 10, 20, 14);
  ctx.fillStyle = c.accent;
  ctx.fillRect(x + 32, y + 10, 6, 14);

  // Detalles tech en el cuerpo
  ctx.fillStyle = c.accent;
  ctx.fillRect(x - 16, y + 8, 6, 6);
  ctx.fillRect(x + 10, y + 8, 6, 6);

  // Cañones de las alas
  ctx.fillStyle = '#8ae8f8';
  ctx.fillRect(x - 34, y + 6, 4, 10);
  ctx.fillRect(x + 30, y + 6, 4, 10);

  // Etiqueta de la nave
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 10px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('NAVE ' + '', x, y + 50);
}

function createExplosion(x, y, color) {
  for (let i = 0; i < 18; i++) {
    const angle = (Math.PI * 2 / 18) * i;
    const speed = Math.random() * 4 + 1;
    explosions.push({
      x, y,
      dx: Math.cos(angle) * speed,
      dy: Math.sin(angle) * speed,
      size: Math.random() * 6 + 2,
      life: 1.0,
      decay: Math.random() * 0.04 + 0.02,
      color: color,
    });
  }
}

function drawExplosions() {
  for (let i = explosions.length - 1; i >= 0; i--) {
    const p = explosions[i];
    p.x += p.dx;
    p.y += p.dy;
    p.life -= p.decay;
    p.size *= 0.97;

    if (p.life <= 0) {
      explosions.splice(i, 1);
      continue;
    }

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = p.color.replace(')', `, ${p.life})`).replace('rgb', 'rgba');
    ctx.fill();
  }
}
function updateShips() {
  ships.forEach((ship) => {
    if (!ship.destroyed && ship.y < canvas.height - 220) {
      ship.y += ship.speed;
    }
  });

  const gameOver = ships.some(ship => !ship.destroyed && ship.y >= canvas.height - 221);

  ships.forEach(ship => {
    if (!ship.destroyed) drawPixelShip(ship.x, ship.y, ship.color);
  });

  drawExplosions();

if (gameOver) {
    gameState = 'gameover';
  }
}

function drawGameOver() {
  // Fondo semitransparente
  ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Texto GAME OVER
  ctx.fillStyle = '#ff2222';
  ctx.font = 'bold 72px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('GAME OVER', canvas.width / 2, canvas.height / 2 - 40);

  // Subtexto
  ctx.fillStyle = '#aaaaaa';
  ctx.font = '20px monospace';
  ctx.fillText('Una nave llegó demasiado cerca...', canvas.width / 2, canvas.height / 2 + 10);

  // Botón intentar nuevamente
  const bx = canvas.width / 2 - 120;
  const by = canvas.height / 2 + 40;
  ctx.fillStyle = '#1a3a6a';
  ctx.fillRect(bx, by, 240, 50);
  ctx.strokeStyle = '#4a8aff';
  ctx.lineWidth = 2;
  ctx.strokeRect(bx, by, 240, 50);
  ctx.fillStyle = '#aaddff';
  ctx.font = 'bold 18px monospace';
  ctx.fillText('INTENTAR NUEVAMENTE', canvas.width / 2, by + 32);
}