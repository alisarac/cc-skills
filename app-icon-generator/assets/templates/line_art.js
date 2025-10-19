// Line Art Template
// Clean, minimalist line-based designs

// ===== CUSTOMIZATION =====
const config = {
  colors: {
    background: '#FFFFFF',
    lines: '#2C3E50'
  },

  lines: {
    weight: 3,
    count: 8,
    style: 'concentric' // 'concentric', 'parallel', 'radial', 'grid', 'waves'
  }
};

// ===== IMPLEMENTATION =====
background(config.colors.background);
stroke(config.colors.lines);
strokeWeight(config.lines.weight);
noFill();

const cx = width / 2;
const cy = height / 2;

switch(config.lines.style) {
  case 'concentric':
    for (let i = 0; i < config.lines.count; i++) {
      const size = map(i, 0, config.lines.count - 1, width * 0.2, width * 0.9);
      circle(cx, cy, size);
    }
    break;

  case 'parallel':
    const spacing = height / (config.lines.count + 1);
    for (let i = 1; i <= config.lines.count; i++) {
      const y = spacing * i;
      line(0, y, width, y);
    }
    break;

  case 'radial':
    const angleStep = TWO_PI / config.lines.count;
    const radius = min(width, height) * 0.45;
    for (let i = 0; i < config.lines.count; i++) {
      const angle = angleStep * i;
      const x = cx + cos(angle) * radius;
      const y = cy + sin(angle) * radius;
      line(cx, cy, x, y);
    }
    break;

  case 'grid':
    const gridSize = floor(sqrt(config.lines.count));
    const cellWidth = width / gridSize;
    const cellHeight = height / gridSize;
    for (let i = 0; i <= gridSize; i++) {
      line(i * cellWidth, 0, i * cellWidth, height);
      line(0, i * cellHeight, width, i * cellHeight);
    }
    break;

  case 'waves':
    for (let i = 0; i < config.lines.count; i++) {
      const yOffset = map(i, 0, config.lines.count - 1, height * 0.2, height * 0.8);
      beginShape();
      for (let x = 0; x <= width; x += 5) {
        const y = yOffset + sin(x * 0.02 + i * 0.5) * 30;
        vertex(x, y);
      }
      endShape();
    }
    break;
}
