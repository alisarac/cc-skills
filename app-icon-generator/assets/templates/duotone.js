// Duotone Template
// Two-color designs creating bold, graphic impact

// ===== CUSTOMIZATION =====
const config = {
  // Two primary colors
  colors: {
    dark: '#2C3E50',
    light: '#3498DB'
  },

  // Pattern type
  pattern: 'gradient', // Options: 'gradient', 'split', 'radial', 'shapes', 'halftone'

  // Pattern-specific settings
  split: {
    angle: 45, // degrees (for diagonal split)
    type: 'diagonal' // 'diagonal', 'vertical', 'horizontal', 'circle'
  },

  shapes: {
    type: 'circles', // 'circles', 'squares', 'triangles'
    count: 5
  },

  halftone: {
    dotSize: 8,
    spacing: 12
  }
};

// ===== IMPLEMENTATION =====

noStroke();

switch(config.pattern) {
  case 'gradient':
    drawGradient();
    break;

  case 'split':
    drawSplit();
    break;

  case 'radial':
    drawRadial();
    break;

  case 'shapes':
    drawShapes();
    break;

  case 'halftone':
    drawHalftone();
    break;

  default:
    drawGradient();
}

// ===== PATTERN FUNCTIONS =====

function drawGradient() {
  // Simple linear gradient from dark to light
  const c1 = color(config.colors.dark);
  const c2 = color(config.colors.light);

  for (let y = 0; y < height; y++) {
    const t = y / height;
    const c = lerpColor(c1, c2, t);
    stroke(c);
    line(0, y, width, y);
  }
}

function drawSplit() {
  const c1 = color(config.colors.dark);
  const c2 = color(config.colors.light);

  loadPixels();

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let useDark = false;

      switch(config.split.type) {
        case 'vertical':
          useDark = x < width / 2;
          break;

        case 'horizontal':
          useDark = y < height / 2;
          break;

        case 'diagonal':
          const angle = radians(config.split.angle);
          const rotatedX = (x - width / 2) * cos(angle) - (y - height / 2) * sin(angle);
          useDark = rotatedX < 0;
          break;

        case 'circle':
          const d = dist(x, y, width / 2, height / 2);
          useDark = d < min(width, height) * 0.35;
          break;
      }

      const c = useDark ? c1 : c2;
      set(x, y, c);
    }
  }

  updatePixels();
}

function drawRadial() {
  const c1 = color(config.colors.dark);
  const c2 = color(config.colors.light);

  const cx = width / 2;
  const cy = height / 2;
  const maxDist = dist(0, 0, cx, cy);

  loadPixels();

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const d = dist(x, y, cx, cy);
      const t = constrain(d / maxDist, 0, 1);
      const c = lerpColor(c1, c2, t);
      set(x, y, c);
    }
  }

  updatePixels();
}

function drawShapes() {
  // Background in dark color
  background(config.colors.dark);

  // Shapes in light color
  fill(config.colors.light);

  const baseSize = min(width, height);
  const shapeSize = baseSize / config.shapes.count;

  for (let i = 0; i < config.shapes.count; i++) {
    const size = shapeSize * (config.shapes.count - i);

    push();
    translate(width / 2, height / 2);

    switch(config.shapes.type) {
      case 'circles':
        circle(0, 0, size);
        break;

      case 'squares':
        rectMode(CENTER);
        rotate(radians(i * 10)); // Slight rotation for visual interest
        square(0, 0, size * 0.85);
        break;

      case 'triangles':
        rotate(radians(i * 15));
        const h = size * 0.5;
        triangle(
          0, -h * 0.67,
          -h * 0.866, h * 0.33,
          h * 0.866, h * 0.33
        );
        break;
    }

    pop();

    // Alternate colors
    fill(i % 2 === 0 ? config.colors.light : config.colors.dark);
  }
}

function drawHalftone() {
  // Background in dark color
  background(config.colors.dark);

  // Halftone dots in light color
  fill(config.colors.light);

  const spacing = config.halftone.spacing;
  const dotSize = config.halftone.dotSize;

  // Create halftone pattern
  for (let y = 0; y < height + spacing; y += spacing) {
    for (let x = 0; x < width + spacing; x += spacing) {
      // Calculate distance from center for size variation
      const d = dist(x, y, width / 2, height / 2);
      const maxDist = dist(0, 0, width / 2, height / 2);
      const t = d / maxDist;

      // Vary dot size based on distance
      const size = map(t, 0, 1, dotSize * 1.5, dotSize * 0.3);

      circle(x, y, size);
    }
  }
}
