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