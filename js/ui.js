function drawStartScreen() {
  const w = canvas.width;
  const h = canvas.height;

  // Fondo semitransparente
  ctx.fillStyle = 'rgba(0, 5, 20, 0.92)';
  ctx.fillRect(0, 0, w, h);

  // Título principal
  ctx.textAlign = 'center';
  const time = Date.now();
  const pulse = Math.sin(time * 0.003) * 4;

  ctx.font = `bold ${52 + pulse * 0.5}px monospace`;
  ctx.fillStyle = '#0af0ff';
  ctx.fillText('SPACE UMNG', w / 2, 90);
  ctx.fillStyle = '#ffffff';
  ctx.fillText('QUIZ GAME', w / 2, 148);

  // Línea decorativa
  ctx.strokeStyle = '#4a8aff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(100, 165);
  ctx.lineTo(w - 100, 165);
  ctx.stroke();
  // Esquinas decorativas
  ctx.fillStyle = '#4a8aff';
  [[100,165],[w-100,165]].forEach(([cx,cy]) => {
    ctx.fillRect(cx - 5, cy - 5, 10, 10);
  });

  // Descripción del juego
  ctx.font = 'bold 13px monospace';
  ctx.fillStyle = '#aaddff';
  ctx.fillText('— JUEGO DE TRIVIA ESPACIAL —', w / 2, 195);

  ctx.font = '12px monospace';
  ctx.fillStyle = '#cccccc';
  const desc = [
    '20 preguntas sobre vida universitaria te esperan.',
    'Cada pregunta tiene 4 naves acercándose a tu base.',
    'Solo una nave lleva la respuesta correcta.',
    'Destrúyela antes de que lleguen a tu posición.',
  ];
  desc.forEach((line, i) => {
    ctx.fillText(line, w / 2, 225 + i * 22);
  });

  // Caja mecánicas
  ctx.fillStyle = 'rgba(0, 20, 50, 0.8)';
  ctx.fillRect(80, 315, w - 160, 145);
  ctx.strokeStyle = '#4a8aff';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(80, 315, w - 160, 145);

  ctx.font = 'bold 13px monospace';
  ctx.fillStyle = '#0af0ff';
  ctx.fillText('⚙  MECÁNICAS DEL JUEGO', w / 2, 338);

  ctx.font = '12px monospace';
  const mecanicas = [
    ['✓', '#00ff88', 'Disparar nave CORRECTA  →  avanzas a la siguiente pregunta'],
    ['✗', '#ff4444', 'Disparar nave INCORRECTA →  pierdes una vida'],
    ['♥', '#ff4444', 'Tienes 7 vidas — ¡úsalas bien!'],
    ['☠', '#ffaa00', 'Las naves llegan a tu base  →  Game Over inmediato'],
  ];
  mecanicas.forEach(([icon, color, text], i) => {
    const y = 362 + i * 24;
    ctx.fillStyle = color;
    ctx.textAlign = 'left';
    ctx.fillText(icon, 108, y);
    ctx.fillStyle = '#dddddd';
    ctx.fillText(text, 128, y);
  });
  ctx.textAlign = 'center';

  // Caja controles
  ctx.fillStyle = 'rgba(0, 20, 50, 0.8)';
  ctx.fillRect(80, 472, w - 160, 58);
  ctx.strokeStyle = '#4a8aff';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(80, 472, w - 160, 58);

  ctx.font = 'bold 13px monospace';
  ctx.fillStyle = '#0af0ff';
  ctx.fillText('🎮  CONTROLES', w / 2, 492);

  ctx.font = '12px monospace';
  ctx.fillStyle = '#dddddd';
  ctx.fillText('◄ ►  Mover la mira entre naves          ESPACIO  Disparar', w / 2, 516);

  // Botón EMPEZAR
  const bx = w / 2 - 130;
  const by = 548;
  const blink2 = Math.sin(time * 0.005) > 0;
  ctx.fillStyle = blink2 ? '#0a2a6a' : '#0a1a4a';
  ctx.fillRect(bx, by, 260, 48);
  ctx.strokeStyle = blink2 ? '#0af0ff' : '#4a8aff';
  ctx.lineWidth = 2;
  ctx.strokeRect(bx, by, 260, 48);
  // Esquinas pixel art botón
  ctx.fillStyle = blink2 ? '#0af0ff' : '#4a8aff';
  [[bx,by],[bx+260,by],[bx,by+48],[bx+260,by+48]].forEach(([cx,cy]) => {
    ctx.fillRect(cx - 4, cy - 4, 8, 8);
  });
  ctx.font = 'bold 18px monospace';
  ctx.fillStyle = blink2 ? '#0af0ff' : '#aaddff';
  ctx.fillText('▶  EMPEZAR', w / 2, by + 30);
}

function drawQuestionBox() {
  const q = getCurrentQuestion();
  const w = canvas.width;

  // Caja de la pregunta arriba
  ctx.fillStyle = 'rgba(0, 10, 30, 0.85)';
  ctx.fillRect(95, 12, w - 190, 60);
  ctx.strokeStyle = '#4a8aff';
  ctx.lineWidth = 2;
  ctx.strokeRect(95, 12, w - 190, 60);

  // Esquinas pixel art
  ctx.fillStyle = '#4a8aff';
  [[95,12],[w-95,12],[95,72],[w-95,72]].forEach(([cx,cy]) => {
    ctx.fillRect(cx-4, cy-4, 8, 8);
  });

  // Texto de la pregunta
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 15px monospace';
  ctx.textAlign = 'center';

  // Partir texto largo en dos líneas si hace falta
  const maxWidth = w - 220;
  const words = q.question.split(' ');
  let line1 = '';
  let line2 = '';
  let building = '';
  for (let word of words) {
    const test = building ? building + ' ' + word : word;
    if (ctx.measureText(test).width < maxWidth) {
      building = test;
    } else {
      line1 = building;
      building = word;
    }
  }
  if (!line1) {
    line1 = building;
  } else {
    line2 = building;
  }

  if (line2) {
    ctx.fillText(line1, w / 2, 36);
    ctx.fillText(line2, w / 2, 54);
  } else {
    ctx.fillText(line1, w / 2, 46);
  }
}

function drawAnswerLabels() {
  const q = getCurrentQuestion();
  ships.forEach((ship, i) => {
    const answer = q.answers[i];
    if (!answer) return;

    const boxW = 110;
    const boxH = 28;
    const bx = ship.x - boxW / 2;
    const by = ship.y + 55;

    // Todas iguales — fondo azul oscuro, borde azul claro, letras blancas
    ctx.fillStyle = 'rgba(0, 10, 30, 0.85)';
    ctx.fillRect(bx, by, boxW, boxH);
    ctx.strokeStyle = '#4a8aff';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(bx, by, boxW, boxH);

    // Esquinitas pixel art
    ctx.fillStyle = '#4a8aff';
    [[bx,by],[bx+boxW,by],[bx,by+boxH],[bx+boxW,by+boxH]].forEach(([cx,cy]) => {
      ctx.fillRect(cx-3, cy-3, 6, 6);
    });

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(answer.text, ship.x, by + 18);
  });
}
// ============ AUDIO ENGINE ============
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playShoot() {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.type = 'square';
  osc.frequency.setValueAtTime(880, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(110, audioCtx.currentTime + 0.15);
  gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
  osc.start(audioCtx.currentTime);
  osc.stop(audioCtx.currentTime + 0.15);
}

function playExplosion() {
  const bufferSize = audioCtx.sampleRate * 0.4;
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2);
  }
  const source = audioCtx.createBufferSource();
  source.buffer = buffer;
  const gain = audioCtx.createGain();
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 400;
  source.connect(filter);
  filter.connect(gain);
  gain.connect(audioCtx.destination);
  gain.gain.setValueAtTime(1.2, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.4);
  source.start(audioCtx.currentTime);
}

function playCorrect() {
  const notes = [523, 659, 784, 1047];
  notes.forEach((freq, i) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.type = 'square';
    osc.frequency.value = freq;
    const t = audioCtx.currentTime + i * 0.1;
    gain.gain.setValueAtTime(0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
    osc.start(t);
    osc.stop(t + 0.15);
  });
}

function playWrong() {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(200, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(80, audioCtx.currentTime + 0.3);
  gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
  osc.start(audioCtx.currentTime);
  osc.stop(audioCtx.currentTime + 0.3);
}

function playMusic() {
  const notes = [
    261, 293, 329, 349, 392, 349, 329, 293,
    261, 293, 329, 392, 440, 392, 329, 261,
  ];
  const duration = 0.18;
  let time = audioCtx.currentTime;

  function playLoop() {
    notes.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.type = 'square';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.07, time + i * duration);
      gain.gain.exponentialRampToValueAtTime(0.001, time + i * duration + duration * 0.8);
      osc.start(time + i * duration);
      osc.stop(time + i * duration + duration);
    });
    time += notes.length * duration;
    setTimeout(playLoop, notes.length * duration * 1000 - 100);
  }
  playLoop();
}