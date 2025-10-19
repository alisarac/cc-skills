// Waves Template
// Flowing wave patterns (nature-inspired)

// ===== CUSTOMIZATION =====
const config = {
  colors: {
    background: '#F0F8FF',
    waves: ['#667EEA', '#764BA2', '#F093FB', '#4ECDC4']
  },

  waves: {
    count: 4,
    amplitude: 50, // Wave height
    frequency: 0.02, // Wave frequency
    opacity: 180,
    strokeWeight: 0
  }
};

// ===== IMPLEMENTATION =====
background(config.colors.background);

if (config.waves.strokeWeight > 0) {
  strokeWeight(config.waves.strokeWeight);
} else {
  noStroke();
}

// Draw waves from bottom to top
const waveSpacing = height / (config.waves.count + 1);

for (let i = 0; i < config.waves.count; i++) {
  const waveColor = color(config.colors.waves[i % config.colors.waves.length]);
  waveColor.setAlpha(config.waves.opacity);
  fill(waveColor);

  if (config.waves.strokeWeight > 0) {
    stroke(config.colors.waves[i % config.colors.waves.length]);
  }

  const baseY = height - (i + 1) * waveSpacing;

  beginShape();
  vertex(0, height);

  for (let x = 0; x <= width; x += 5) {
    const y = baseY + sin(x * config.waves.frequency + i * 0.5) * config.waves.amplitude;
    vertex(x, y);
  }

  vertex(width, height);
  endShape(CLOSE);
}
