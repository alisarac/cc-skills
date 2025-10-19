// Glitch/Digital Aesthetic Template
// Digital glitch effects and distortions

// ===== CUSTOMIZATION =====
const config = {
  colors: {
    background: '#000000',
    primary: '#00FF00',
    glitch1: '#FF00FF',
    glitch2: '#00FFFF'
  },

  glitch: {
    type: 'rgb-split', // 'rgb-split', 'scan-lines', 'blocks', 'noise'
    intensity: 10 // Pixel offset for glitch effects
  },

  shape: 'text', // 'text', 'circle', 'square'
  text: 'ERR'
};

// ===== IMPLEMENTATION =====
background(config.colors.background);

const cx = width / 2;
const cy = height / 2;
const size = min(width, height) * 0.6;

if (config.glitch.type === 'rgb-split') {
  // RGB channel split glitch
  blendMode(ADD);

  // Red channel (offset left)
  fill(255, 0, 0);
  drawShape(cx - config.glitch.intensity, cy, size);

  // Green channel (centered)
  fill(0, 255, 0);
  drawShape(cx, cy, size);

  // Blue channel (offset right)
  fill(0, 0, 255);
  drawShape(cx + config.glitch.intensity, cy, size);

  blendMode(BLEND);

} else if (config.glitch.type === 'scan-lines') {
  // Draw main shape
  fill(config.colors.primary);
  drawShape(cx, cy, size);

  // Add scan lines
  stroke(config.colors.background);
  strokeWeight(2);
  for (let y = 0; y < height; y += 4) {
    line(0, y, width, y);
  }

  // Add random glitch bars
  noStroke();
  fill(config.colors.glitch1, 100);
  for (let i = 0; i < 5; i++) {
    const y = random(height);
    const h = random(5, 20);
    rect(0, y, width, h);
  }

} else if (config.glitch.type === 'blocks') {
  // Draw base shape
  fill(config.colors.primary);
  drawShape(cx, cy, size);

  // Add glitch blocks
  const blockCount = 10;
  for (let i = 0; i < blockCount; i++) {
    const x = random(width);
    const y = random(height);
    const w = random(20, 100);
    const h = random(5, 30);
    const offset = random(-config.glitch.intensity, config.glitch.intensity);

    fill(i % 2 === 0 ? config.colors.glitch1 : config.colors.glitch2, 150);
    rect(x + offset, y, w, h);
  }
}

function drawShape(x, y, size) {
  push();
  translate(x, y);

  if (config.shape === 'text') {
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(size * 0.4);
    textFont('monospace');
    text(config.text, 0, 0);

  } else if (config.shape === 'circle') {
    noStroke();
    circle(0, 0, size);

  } else if (config.shape === 'square') {
    rectMode(CENTER);
    noStroke();
    square(0, 0, size * 0.8);
  }

  pop();
}
