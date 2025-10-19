// Geometric Patterns Template
// Creates clean geometric shapes with customizable colors

// ===== CUSTOMIZATION =====
const config = {
  // Color palette
  colors: {
    primary: '#4ECDC4',
    secondary: '#45B7D1',
    accent: '#FF6B6B',
    background: '#FFFFFF'
  },

  // Shape configuration
  shapes: {
    type: 'circles', // Options: 'circles', 'squares', 'triangles', 'hexagons', 'mixed'
    count: 3,
    rotation: 0, // degrees
    scale: 0.8 // 0-1, size relative to canvas
  },

  // Style
  style: {
    strokeWeight: 0,
    strokeColor: '#000000',
    fillOpacity: 255
  }
};

// ===== IMPLEMENTATION =====

// Draw background
background(config.colors.background);

// Center and scale
translate(width / 2, height / 2);

// Calculate sizes
const maxSize = min(width, height) * config.shapes.scale;
const shapeSize = maxSize / config.shapes.count;

// Set styles
if (config.style.strokeWeight > 0) {
  stroke(config.style.strokeColor);
  strokeWeight(config.style.strokeWeight);
} else {
  noStroke();
}

// Apply rotation
rotate(radians(config.shapes.rotation));

// Color array for shapes
const colors = [
  config.colors.primary,
  config.colors.secondary,
  config.colors.accent
];

// Draw shapes
for (let i = 0; i < config.shapes.count; i++) {
  const size = shapeSize * (config.shapes.count - i);
  const colorIndex = i % colors.length;
  const shapeColor = color(colors[colorIndex]);
  shapeColor.setAlpha(config.style.fillOpacity);
  fill(shapeColor);

  push();

  switch(config.shapes.type) {
    case 'circles':
      circle(0, 0, size);
      break;

    case 'squares':
      rectMode(CENTER);
      square(0, 0, size * 0.85);
      break;

    case 'triangles':
      const triangleSize = size * 0.5;
      triangle(
        0, -triangleSize,
        -triangleSize * 0.866, triangleSize * 0.5,
        triangleSize * 0.866, triangleSize * 0.5
      );
      break;

    case 'hexagons':
      drawHexagon(0, 0, size * 0.5);
      break;

    case 'mixed':
      // Alternate between shapes
      const shapeTypes = ['circle', 'square', 'triangle'];
      const currentShape = shapeTypes[i % shapeTypes.length];
      if (currentShape === 'circle') {
        circle(0, 0, size);
      } else if (currentShape === 'square') {
        rectMode(CENTER);
        square(0, 0, size * 0.85);
      } else {
        const triangleSize = size * 0.5;
        triangle(
          0, -triangleSize,
          -triangleSize * 0.866, triangleSize * 0.5,
          triangleSize * 0.866, triangleSize * 0.5
        );
      }
      break;
  }

  pop();
}

// Helper function to draw hexagon
function drawHexagon(x, y, radius) {
  beginShape();
  for (let i = 0; i < 6; i++) {
    const angle = TWO_PI / 6 * i;
    const vx = x + cos(angle) * radius;
    const vy = y + sin(angle) * radius;
    vertex(vx, vy);
  }
  endShape(CLOSE);
}
