let lives = 7;
let gameState = 'playing'; // 'playing' | 'gameover' | 'win'
let feedbackMsg = '';
let feedbackCorrect = true;
let feedbackVisible = false;

function showFeedback(correct) {
  feedbackCorrect = correct;
  feedbackMsg = correct ? '✓ ¡CORRECTO!' : '✗ INCORRECTO';
  feedbackVisible = true;
}

function clearFeedback() {
  feedbackVisible = false;
  feedbackMsg = '';
}

function drawFeedback() {
  if (!feedbackVisible) return;
  ctx.fillStyle = feedbackCorrect ? 'rgba(0,255,100,0.18)' : 'rgba(255,40,40,0.18)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.font = 'bold 52px monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = feedbackCorrect ? '#00ff88' : '#ff4444';
  ctx.fillText(feedbackMsg, canvas.width / 2, canvas.height / 2);
}

function drawLives() {
  ctx.font = 'bold 22px monospace';
  ctx.fillStyle = '#aaddff';
  ctx.textAlign = 'left';
  ctx.fillText('VIDAS:', 105, 102);
  for (let i = 0; i < 7; i++) {
    ctx.font = 'bold 22px monospace';
    ctx.fillStyle = i < lives ? '#ff4444' : '#333333';
    ctx.fillText('♥', 168 + i * 26, 102);
  }
}
function drawCabin() {
  const w = canvas.width;
  const h = canvas.height;

  // Marco lateral izquierdo
  ctx.fillStyle = '#2a3a4a';
  ctx.fillRect(0, 0, 90, h);

  // Marco lateral derecho
  ctx.fillRect(w - 90, 0, 90, h);

  // Marco inferior (consola)
  ctx.fillStyle = '#1a2a3a';
  ctx.fillRect(0, h - 130, w, 130);

  // Detalles metálicos laterales - izquierda
  ctx.fillStyle = '#3a5a6a';
  ctx.fillRect(10, 20, 20, h - 150);
  ctx.fillRect(40, 20, 8, h - 150);
  ctx.fillStyle = '#1a3a4a';
  ctx.fillRect(55, 20, 25, h - 150);

  // Detalles metálicos laterales - derecha
  ctx.fillStyle = '#3a5a6a';
  ctx.fillRect(w - 30, 20, 20, h - 150);
  ctx.fillRect(w - 48, 20, 8, h - 150);
  ctx.fillStyle = '#1a3a4a';
  ctx.fillRect(w - 80, 20, 25, h - 150);

  // Ventana (borde de la cabina)
  ctx.strokeStyle = '#4a7a8a';
  ctx.lineWidth = 3;
  ctx.strokeRect(92, 10, w - 184, h - 145);

  // Esquinas pixel art de la ventana
  const corners = [
    [92, 10], [w - 92, 10], [92, h - 135], [w - 92, h - 135]
  ];
  ctx.fillStyle = '#5a9aaa';
  corners.forEach(([cx, cy]) => {
    ctx.fillRect(cx - 6, cy - 6, 12, 12);
  });

  // Consola inferior - panel central
  ctx.fillStyle = '#0a1a2a';
  ctx.fillRect(w / 2 - 120, h - 120, 240, 100);
  ctx.strokeStyle = '#2a4a6a';
  ctx.lineWidth = 2;
  ctx.strokeRect(w / 2 - 120, h - 120, 240, 100);

  // Pantalla radar (centro consola)
  ctx.fillStyle = '#001a0a';
  ctx.fillRect(w / 2 - 35, h - 110, 70, 55);
  ctx.strokeStyle = '#00aa44';
  ctx.lineWidth = 1;
  ctx.strokeRect(w / 2 - 35, h - 110, 70, 55);

  // Cruz del radar
  ctx.strokeStyle = '#006622';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(w / 2, h - 110);
  ctx.lineTo(w / 2, h - 55);
  ctx.moveTo(w / 2 - 35, h - 82);
  ctx.lineTo(w / 2 + 35, h - 82);
  ctx.stroke();

  // Círculo radar
  ctx.beginPath();
  ctx.arc(w / 2, h - 82, 20, 0, Math.PI * 2);
  ctx.strokeStyle = '#004a1a';
  ctx.stroke();

  // Botón FUEGO (centro)
  ctx.fillStyle = '#aa0000';
  ctx.fillRect(w / 2 - 45, h - 45, 90, 30);
  ctx.strokeStyle = '#ff2222';
  ctx.lineWidth = 2;
  ctx.strokeRect(w / 2 - 45, h - 45, 90, 30);
  ctx.fillStyle = '#ffaaaa';
  ctx.font = 'bold 13px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('FUEGO', w / 2, h - 24);

  // Botón izquierda
  ctx.fillStyle = '#1a3a5a';
  ctx.fillRect(w / 2 - 130, h - 48, 50, 34);
  ctx.strokeStyle = '#3a6a9a';
  ctx.lineWidth = 2;
  ctx.strokeRect(w / 2 - 130, h - 48, 50, 34);
  ctx.fillStyle = '#aaddff';
  ctx.font = 'bold 18px monospace';
  ctx.fillText('◄', w / 2 - 105, h - 25);

  // Botón derecha
  ctx.fillStyle = '#1a3a5a';
  ctx.fillRect(w / 2 + 80, h - 48, 50, 34);
  ctx.strokeStyle = '#3a6a9a';
  ctx.lineWidth = 2;
  ctx.strokeRect(w / 2 + 80, h - 48, 50, 34);
  ctx.fillStyle = '#aaddff';
  ctx.fillText('►', w / 2 + 105, h - 25);

  // Botones decorativos izquierda de la consola
  const bColors = ['#aa4400', '#aa8800', '#0044aa', '#004400'];
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = bColors[i];
    ctx.fillRect(w / 2 - 200 + i * 22, h - 80, 14, 14);
    ctx.strokeStyle = '#ffffff33';
    ctx.lineWidth = 1;
    ctx.strokeRect(w / 2 - 200 + i * 22, h - 80, 14, 14);
  }

  // Botones decorativos derecha de la consola
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = bColors[i];
    ctx.fillRect(w / 2 + 120 + i * 22, h - 80, 14, 14);
    ctx.strokeStyle = '#ffffff33';
    ctx.lineWidth = 1;
    ctx.strokeRect(w / 2 + 120 + i * 22, h - 80, 14, 14);
  }

  // Luces parpadeantes laterales
  const time = Date.now();
  const blink = Math.sin(time * 0.003) > 0;
  ctx.fillStyle = blink ? '#ff4400' : '#440000';
  ctx.fillRect(20, h - 110, 12, 12);
  ctx.fillRect(w - 32, h - 110, 12, 12);

  const blink2 = Math.sin(time * 0.005) > 0;
  ctx.fillStyle = blink2 ? '#00aaff' : '#002244';
  ctx.fillRect(20, h - 90, 12, 12);
  ctx.fillRect(w - 32, h - 90, 12, 12);

// Cañones izquierdo y derecho - grandes y futuristas
  const cannonY = h - 130;

  function drawCannon(x, flip) {
    const dir = flip ? -1 : 1;

    // Base del cañón (soporte ancho)
    ctx.fillStyle = '#2a4a5a';
    ctx.fillRect(x - 18, cannonY, 36, 20);

    // Cuerpo principal del cañón
    ctx.fillStyle = '#3a6a7a';
    ctx.fillRect(x - 13, cannonY - 50, 26, 55);

    // Detalle lateral brillante
    ctx.fillStyle = '#5a9aaa';
    ctx.fillRect(x - 13, cannonY - 50, 6, 55);

    // Detalle oscuro opuesto
    ctx.fillStyle = '#1a3a4a';
    ctx.fillRect(x + 7, cannonY - 50, 6, 55);

    // Anillos del cañón (3 anillos metálicos)
    [cannonY - 45, cannonY - 28, cannonY - 12].forEach(ry => {
      ctx.fillStyle = '#6abacc';
      ctx.fillRect(x - 16, ry, 32, 7);
      ctx.fillStyle = '#2a5a6a';
      ctx.fillRect(x - 16, ry + 5, 32, 2);
    });

    // Boca del cañón (doble tubo)
    ctx.fillStyle = '#1a2a3a';
    ctx.fillRect(x - 10, cannonY - 80, 8, 35);
    ctx.fillRect(x + 2, cannonY - 80, 8, 35);

    // Brillo interior de los tubos
    ctx.fillStyle = '#0af0ff';
    ctx.fillRect(x - 9, cannonY - 78, 3, 30);
    ctx.fillRect(x + 3, cannonY - 78, 3, 30);

    // Energía en la punta (brillo cyan)
    const glow = ctx.createRadialGradient(x, cannonY - 82, 0, x, cannonY - 82, 18);
    glow.addColorStop(0, 'rgba(0, 240, 255, 0.6)');
    glow.addColorStop(1, 'rgba(0, 240, 255, 0)');
    ctx.beginPath();
    ctx.arc(x, cannonY - 82, 18, 0, Math.PI * 2);
    ctx.fillStyle = glow;
    ctx.fill();

    // Punta metálica
    ctx.fillStyle = '#8ae8f8';
    ctx.fillRect(x - 11, cannonY - 85, 22, 6);

    // Detalle tech: pequeños cuadros en el cuerpo
    ctx.fillStyle = '#0af0ff';
    ctx.fillRect(x - 6, cannonY - 22, 4, 4);
    ctx.fillRect(x + 2, cannonY - 22, 4, 4);
    ctx.fillRect(x - 6, cannonY - 35, 4, 4);
    ctx.fillRect(x + 2, cannonY - 35, 4, 4);
  }

  drawCannon(w / 2, false);
}
// Estado del jugador
let targetIndex = 0; // nave apuntada (0 a 3)
const bullets = [];
let canShoot = true;

function drawTarget() {
  const ship = ships[targetIndex];
  if (!ship) return;

  const x = ship.x;
  const y = ship.y - 20;
  const size = 40;
  const time = Date.now();
  const pulse = Math.sin(time * 0.008) * 3;

  // Cruz de la mira
  ctx.strokeStyle = '#00ff88';
  ctx.lineWidth = 2;

  // Línea horizontal
  ctx.beginPath();
  ctx.moveTo(x - size - pulse, y);
  ctx.lineTo(x - 6, y);
  ctx.moveTo(x + 6, y);
  ctx.lineTo(x + size + pulse, y);
  ctx.stroke();

  // Línea vertical
  ctx.beginPath();
  ctx.moveTo(x, y - size - pulse);
  ctx.lineTo(x, y - 6);
  ctx.moveTo(x, y + 6);
  ctx.lineTo(x, y + size + pulse);
  ctx.stroke();

  // Círculo pulsante
  ctx.beginPath();
  ctx.arc(x, y, 10 + pulse * 0.5, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(0, 255, 136, 0.6)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Esquinas de la mira
  const cs = 10;
  ctx.strokeStyle = '#00ff88';
  ctx.lineWidth = 2;
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([dx, dy]) => {
    const cx = x + dx * (size + pulse);
    const cy = y + dy * (size + pulse);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx - dx * cs, cy);
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx, cy - dy * cs);
    ctx.stroke();
  });
}

function shoot() {
  if (!canShoot) return;
  const ship = ships[targetIndex];
  if (!ship) return;

  bullets.push({
    x: canvas.width / 2,
    y: canvas.height - 160,
    targetX: ship.x,
    targetY: ship.y,
    speed: 8,
    shipIndex: targetIndex,
    dx: 0,
    dy: 0,
  });
playShoot();

  // Calcular dirección
  const bullet = bullets[bullets.length - 1];
  const dist = Math.hypot(bullet.targetX - bullet.x, bullet.targetY - bullet.y);
  bullet.dx = (bullet.targetX - bullet.x) / dist * bullet.speed;
  bullet.dy = (bullet.targetY - bullet.y) / dist * bullet.speed;

  canShoot = false;
  setTimeout(() => canShoot = true, 600);
}

function drawBullets() {
  for (let i = bullets.length - 1; i >= 0; i--) {
    const b = bullets[i];
    b.x += b.dx;
    b.y += b.dy;

    // Dibujar proyectil
    ctx.beginPath();
    ctx.arc(b.x, b.y, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#00ffff';
    ctx.fill();

    // Estela del proyectil
    ctx.beginPath();
    ctx.arc(b.x - b.dx * 2, b.y - b.dy * 2, 8, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 255, 255, 0.4)';
    ctx.fill();

    // Verificar si llegó a la nave
    const ship = ships[b.shipIndex];
if (ship && !ship.destroyed && Math.hypot(b.x - ship.x, b.y - ship.y) < 30) {
      ship.destroyed = true;
      createExplosion(ship.x, ship.y, ship.color.engine);
      bullets.splice(i, 1);
      playExplosion();

      const q = getCurrentQuestion();
      const answer = q.answers[b.shipIndex];

      if (answer.correct) {
        playCorrect();
        showFeedback(true);
        setTimeout(() => {
          nextQuestion();
          initShips();
          clearFeedback();
        }, 1800);
      } else {
        playWrong();
        lives--;
        showFeedback(false);
        if (lives <= 0) {
          gameState = 'gameover';
        } else {
          setTimeout(() => {
            initShips();
            clearFeedback();
          }, 1800);
        }
      }
    }

    // Eliminar si sale de pantalla
    if (b.y < 0 || b.x < 0 || b.x > canvas.width) {
      bullets.splice(i, 1);
    }
  }
}