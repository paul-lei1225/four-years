
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

ctx.imageSmoothingEnabled = false;

const TILE = 32;
const W = 20;
const H = 12;

const map = Array.from({ length: H }, (_, y) =>
  Array.from({ length: W }, (_, x) => {
    if ((x > 7 && x < 12 && y > 2 && y < 5) || (x > 14 && y > 7)) return 1;
    if (y === 6 && x > 2 && x < 18) return 1;
    if (x === 3 && y > 2 && y < 10) return 1;
    if (x > 15 && y < 4) return 2;
    if ((x * 7 + y * 11) % 23 === 0) return 3;
    return 0;
  })
);

const player = { x: 2.5, y: 6.5 };

const hearts = [
  {
    x: 8.5,
    y: 2.5,
    title: 'The beginning',
    copy: 'The funny thing about four years is how quickly it goes by. Somewhere along the way, you became my favorite person, my favorite adventure, and my favorite part of every day.'
  },
  {
    x: 16.5,
    y: 6.5,
    title: 'All our adventures',
    copy: 'Every trip, laugh, little tradition, and unexpected adventure. I would choose them all again with you.'
  },
  {
    x: 10.5,
    y: 9.5,
    title: 'Everything ahead',
    copy: 'All the places we have not seen and all the memories we have not made yet. I cannot wait.'
  }
];

let collected = 0;
let started = false;
let keys = {};

function rect(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), w, h);
}

function tile(x, y, type) {
  const p = x * TILE;
  const q = y * TILE;

  if (type === 0) {
    rect(p, q, 32, 32, '#8dbb68');
    rect(p + (x * 13 + y * 7) % 25, q + (x * 5 + y * 17) % 25, 3, 3, '#78a95c');

    if ((x + y * 3) % 7 === 0) {
      rect(p + 19, q + 8, 3, 3, '#b6d77b');
    }
  }

  if (type === 1) {
    rect(p, q, 32, 32, '#c9aa78');
    rect(p + 4, q + 7, 4, 3, '#b99567');
    rect(p + 20, q + 22, 5, 3, '#d9bd8c');
  }

  if (type === 2) {
    rect(p, q, 32, 32, '#6eacc0');
    rect(p + 5, q + 9, 11, 2, '#a5d7d6');
    rect(p + 19, q + 23, 8, 2, '#a5d7d6');
  }

  if (type === 3) {
    rect(p, q, 32, 32, '#8dbb68');
    rect(p + 9, q + 11, 4, 4, '#f6d58a');
    rect(p + 7, q + 9, 3, 3, '#f4f0d4');
    rect(p + 12, q + 9, 3, 3, '#f4f0d4');
    rect(p + 10, q + 15, 3, 3, '#f4f0d4');
  }
}

function tree(x, y) {
  const p = x * TILE;
  const q = y * TILE;

  rect(p + 13, q + 20, 8, 12, '#80583d');
  rect(p + 5, q + 5, 23, 20, '#477b4a');
  rect(p + 1, q + 11, 30, 13, '#568b50');
  rect(p + 9, q + 2, 14, 13, '#609653');
  rect(p + 8, q + 10, 4, 3, '#83b56a');
}

function character(x, y, shirt, injured = false) {
  const p = x * TILE;
  const q = y * TILE;

  // Shadow and legs
  rect(p + 7, q + 26, 19, 4, '#547347');
  rect(p + 10, q + 21, 5, 8, '#51443e');
  rect(p + 19, q + 21, 5, 8, '#51443e');

  // Body
  rect(p + 8, q + 12, 18, 12, shirt);
  rect(p + 7, q + 14, 3, 8, shirt);
  rect(p + 24, q + 14, 3, 8, shirt);

  // Face
  rect(p + 9, q + 4, 16, 13, '#e8b995');

  // Black hair
  rect(p + 8, q + 3, 18, 7, '#241e20');
  rect(p + 7, q + 6, 4, 8, '#241e20');
  rect(p + 23, q + 6, 4, 8, '#241e20');

  // Eyes
  rect(p + 12, q + 10, 2, 2, '#342b29');
  rect(p + 20, q + 10, 2, 2, '#342b29');

  // Paul's bandage
  if (injured) {
    rect(p + 14, q + 3, 8, 3, '#f5f0e5');
    rect(p + 16, q + 4, 3, 2, '#df7180');
  }
}

function heart(x, y) {
  const p = x * TILE;
  const q = y * TILE + 2;

  rect(p + 7, q + 3, 6, 6, '#e95f73');
  rect(p + 19, q + 3, 6, 6, '#e95f73');
  rect(p + 4, q + 7, 24, 10, '#e95f73');
  rect(p + 7, q + 17, 18, 5, '#e95f73');
  rect(p + 11, q + 22, 10, 4, '#e95f73');
  rect(p + 13, q + 6, 3, 3, '#ffd6d5');
}

function draw(drawCharacters = true) {
  ctx.clearRect(0, 0, 640, 384);

  // Valley
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      tile(x, y, map[y][x]);
    }
  }

  // Trees
  [
    [1, 1], [5, 1], [13, 1], [18, 1],
    [1, 9], [5, 9], [14, 9], [18, 10],
    [6, 4], [13, 5]
  ].forEach(([x, y]) => tree(x, y));

  // Cottage
  rect(510, 28, 83, 54, '#b96f58');
  rect(502, 25, 99, 14, '#814d43');
  rect(519, 42, 19, 19, '#e9d39a');
  rect(555, 45, 18, 37, '#73513f');

  // Collectibles
  hearts.forEach(h => {
    if (!h.got) heart(h.x, h.y);
  });

  if (drawCharacters) {
    character(player.x, player.y, '#d88a9a');
    character(17.2, 2.2, '#7599b5', true);

    rect(546, 94, 70, 18, '#fff4df');
    ctx.fillStyle = '#55483e';
    ctx.font = '10px monospace';
    ctx.fillText('PAUL', 559, 106);
  }
}

function move() {
  if (!started) return;

  let dx = 0;
  let dy = 0;

  if (keys.ArrowLeft || keys.a) dx = -1;
  if (keys.ArrowRight || keys.d) dx = 1;
  if (keys.ArrowUp || keys.w) dy = -1;
  if (keys.ArrowDown || keys.s) dy = 1;

  if (dx && dy) {
    dx *= 0.707;
    dy *= 0.707;
  }

  if (dx || dy) {
    player.x = Math.max(0.5, Math.min(19.2, player.x + dx * 0.085));
    player.y = Math.max(0.5, Math.min(11.2, player.y + dy * 0.085));
  }

  // Collect hearts
  for (let h of hearts) {
    if (!h.got && Math.hypot(player.x - h.x, player.y - h.y) < 0.75) {
      h.got = true;
      collected++;

      document.getElementById('hearts').textContent =
        '♥ '.repeat(collected) + '♡ '.repeat(3 - collected);

      document.getElementById('status').textContent =
        collected + ' of 3 hearts found';

      document.getElementById('memory-kicker').textContent =
        'HEART ' + collected + ' OF 3 FOUND';

      document.getElementById('memory-title').textContent = h.title;
      document.getElementById('memory-copy').textContent = h.copy;

      document.getElementById('memory').classList.add('show');

      started = false;
    }
  }

  draw();

  if (started) {
    requestAnimationFrame(move);
  }
}

// ==========================================
// FINAL CUTSCENE: PAUL KISSES ANDREA
// ==========================================

function startKissCutscene() {
  started = false;
  keys = {};

  const duration = 5900;
  const startTime = performance.now();

  function drawPixelHeart(x, y, scale = 1, color = '#e95f73') {
    const s = scale;

    ctx.fillStyle = color;
    ctx.fillRect(x + 3*s, y, 3*s, 3*s);
    ctx.fillRect(x + 9*s, y, 3*s, 3*s);
    ctx.fillRect(x, y + 3*s, 15*s, 6*s);
    ctx.fillRect(x + 3*s, y + 9*s, 9*s, 3*s);
    ctx.fillRect(x + 6*s, y + 12*s, 3*s, 3*s);
  }

  function frame(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Draw valley with a sunset tint
    draw(false);

    ctx.fillStyle = 'rgba(238, 145, 112, 0.25)';
    ctx.fillRect(0, 0, 640, 384);

    // Andrea waits
    const andreaX = 8.0;
    const andreaY = 6.1;

    // Paul walks toward Andrea
    const walkProgress = Math.min(elapsed / 2450, 1);
    const paulX = 14.0 - walkProgress * 5.0;
    const paulY = 6.1;

    character(andreaX, andreaY, '#d88a9a');

    // Paul leans in for the kiss
    const kissProgress = Math.max(
      0,
      Math.min((elapsed - 2450) / 850, 1)
    );

    const lean = kissProgress * 0.45;

    character(
      paulX - lean,
      paulY - kissProgress * 0.08,
      '#7599b5',
      false
    );

    // Andrea blushes
    if (elapsed > 2850) {
      const blushAlpha = Math.min((elapsed - 2850) / 500, 1);

      ctx.globalAlpha = blushAlpha;

      rect(
        andreaX * TILE + 22,
        andreaY * TILE + 14,
        4, 3,
        '#ee8795'
      );

      rect(
        paulX * TILE - 5,
        paulY * TILE + 14,
        4, 3,
        '#ee8795'
      );

      ctx.globalAlpha = 1;
    }

    // Floating hearts
    if (elapsed > 3000) {
      const heartTime = elapsed - 3000;

      for (let i = 0; i < 5; i++) {
        const rise = (heartTime / 34 + i * 19) % 82;
        const drift = Math.sin((heartTime / 220) + i) * 9;

        const hx = 9.0 * TILE + drift + (i - 2) * 13;
        const hy = 5.0 * TILE - rise;

        ctx.globalAlpha = Math.max(0.2, 1 - rise / 100);

        drawPixelHeart(
          hx,
          hy,
          i % 2 === 0 ? 1 : 0.75,
          i % 2 === 0 ? '#e95f73' : '#f5c66d'
        );

        ctx.globalAlpha = 1;
      }
    }

    // Cutscene caption
    ctx.fillStyle = 'rgba(255, 248, 233, 0.92)';
    ctx.fillRect(170, 22, 300, 30);

    ctx.strokeStyle = '#80634e';
    ctx.lineWidth = 2;
    ctx.strokeRect(170, 22, 300, 30);

    ctx.fillStyle = '#624c3e';
    ctx.textAlign = 'center';
    ctx.font = '10px monospace';

    ctx.fillText(
      elapsed < 2450
        ? 'PAUL IS BACK ON HIS FEET...'
        : elapsed < 3300
          ? '...AND HAS SOMETHING FOR ANDREA'
          : 'A LITTLE KISS FOR HIS FAVORITE PERSON',
      320,
      41
    );

    ctx.textAlign = 'left';

    if (progress < 1) {
      requestAnimationFrame(frame);
    } else {
      document.getElementById('ending').classList.add('show');
    }
  }

  requestAnimationFrame(frame);
}

// ==========================================
// KEYBOARD CONTROLS
// ==========================================

document.addEventListener('keydown', e => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
    e.preventDefault();
  }

  keys[e.key] = true;
});

document.addEventListener('keyup', e => {
  keys[e.key] = false;
});

// ==========================================
// START GAME
// ==========================================

document.getElementById('start').onclick = () => {
  document.getElementById('intro').classList.remove('show');
  started = true;
  requestAnimationFrame(move);
};

// ==========================================
// CONTINUE AFTER HEART COLLECTION
// ==========================================

document.getElementById('continue').onclick = () => {
  document.getElementById('memory').classList.remove('show');

  if (collected === 3) {
    startKissCutscene();
  } else {
    started = true;
    requestAnimationFrame(move);
  }
};

// ==========================================
// RESTART GAME
// ==========================================

document.getElementById('again').onclick = () => {
  location.reload();
};

// Initial draw
draw();
