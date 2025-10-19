// Concentric Circles/Rings Template
// Creates patterns of concentric shapes with color variations

// ===== CUSTOMIZATION =====
const config = {
  // Color palette
  colors: {
    background: '#FFFFFF',
    rings: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8']
  },

  // Ring configuration
  rings: {
    count: 5,
    spacing: 'equal', // 'equal' or 'growing'
    strokeWeight: 20,
    filled: false // true for filled circles, false for just strokes
  },

  // Shape type
  shape: 'circle', // Options: 'circle', 'square', 'rounded-square', 'hexagon'

  // Center position
  center: {
    x: 0.5, // 0-1 (0.5 = center)
    y: 0.5  // 0-1 (0.5 = center)
  },

  // Color pattern
  colorPattern: 'sequential' // 'sequential', 'alternating', 'gradient'
};

// ===== IMPLEMENTATION =====

background(config.colors.background);

const cx = width * config.center.x;
const cy = height * config.center.y;
const maxSize = min(width, height) * 0.9;

noFill();

// Calculate ring sizes
const rings = [];
for (let i = 0; i < config.rings.count; i++) {
  let size;

  if (config.rings.spacing === 'growing') {
    // Exponential spacing
    const t = i / (config.rings.count - 1);
    size = lerp(maxSize * 0.2, maxSize, pow(t, 1.5));
  } else {
    // Equal spacing
    size = map(i, 0, config.rings.count - 1, maxSize * 0.2, maxSize);
  }

  // Determine color
  let colorIndex;
  if (config.colorPattern === 'sequential') {
    colorIndex = i % config.colors.rings.length;
  } else if (config.colorPattern === 'alternating') {
    colorIndex = (i % 2 === 0) ? 0 : 1;
  } else if (config.colorPattern === 'gradient') {
    // Use all colors in gradient order
    colorIndex = floor(map(i, 0, config.rings.count, 0, config.colors.rings.length));
    colorIndex = constrain(colorIndex, 0, config.colors.rings.length - 1);
  }

  rings.push({ size, colorIndex });
}

// Draw rings from largest to smallest (back to front)
for (let i = rings.length - 1; i >= 0; i--) {
  const ring = rings[i];
  const ringColor = color(config.colors.rings[ring.colorIndex]);

  if (config.rings.filled) {
    fill(ringColor);
    noStroke();
  } else {
    stroke(ringColor);
    strokeWeight(config.rings.strokeWeight);
    noFill();
  }

  push();
  translate(cx, cy);

  switch(config.shape) {
    case 'circle':
      circle(0, 0, ring.size);
      break;

    case 'square':
      rectMode(CENTER);
      square(0, 0, ring.size * 0.85);
      break;

    case 'rounded-square':
      rectMode(CENTER);
      const cornerRadius = ring.size * 0.15;
      square(0, 0, ring.size * 0.85, cornerRadius);
      break;

    case 'hexagon':
      drawHexagon(0, 0, ring.size * 0.5);
      break;
  }

  pop();
}

// Helper function to draw hexagon
function drawHexagon(x, y, radius) {
  beginShape();
  for (let i = 0; i < 6; i++) {
    const angle = TWO_PI / 6 * i - PI / 2; // Start from top
    const vx = x + cos(angle) * radius;
    const vy = y + sin(angle) * radius;
    vertex(vx, vy);
  }
  endShape(CLOSE);
}
