// Abstract Shapes Template
// Bold geometric shapes with depth and shadows

// ===== CUSTOMIZATION =====
const config = {
  // Color palette
  colors: {
    background: '#F5F5F7',
    shapes: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A'],
    shadow: 'rgba(0, 0, 0, 0.15)'
  },

  // Composition
  composition: 'overlapping', // Options: 'overlapping', 'balanced', 'chaotic', 'minimal'

  // Shape count
  shapeCount: 4,

  // Shadow/depth
  shadows: {
    enabled: true,
    blur: 20,
    offsetX: 10,
    offsetY: 10
  },

  // Rotation range
  rotation: {
    min: -30,
    max: 30
  }
};

// ===== IMPLEMENTATION =====

background(config.colors.background);

// Generate shapes based on composition
const shapes = [];

for (let i = 0; i < config.shapeCount; i++) {
  let x, y, size, rotation, shapeType;

  const colorIndex = i % config.colors.shapes.length;

  switch(config.composition) {
    case 'overlapping':
      // Clustered around center with overlap
      x = width / 2 + randomGaussian() * width * 0.15;
      y = height / 2 + randomGaussian() * height * 0.15;
      size = random(width * 0.25, width * 0.45);
      break;

    case 'balanced':
      // Evenly distributed
      const angle = (TWO_PI / config.shapeCount) * i;
      const radius = min(width, height) * 0.25;
      x = width / 2 + cos(angle) * radius;
      y = height / 2 + sin(angle) * radius;
      size = width * 0.3;
      break;

    case 'chaotic':
      // Random placement
      x = random(width * 0.2, width * 0.8);
      y = random(height * 0.2, height * 0.8);
      size = random(width * 0.2, width * 0.5);
      break;

    case 'minimal':
      // Few large shapes, precise placement
      if (i === 0) {
        x = width * 0.35;
        y = height * 0.4;
        size = width * 0.5;
      } else {
        x = width * 0.65;
        y = height * 0.6;
        size = width * 0.35;
      }
      break;

    default:
      x = random(width);
      y = random(height);
      size = random(width * 0.2, width * 0.4);
  }

  rotation = random(config.rotation.min, config.rotation.max);
  shapeType = floor(random(4)); // 0: circle, 1: square, 2: triangle, 3: rounded rect

  shapes.push({ x, y, size, rotation, shapeType, colorIndex });
}

// Draw shadows first (if enabled)
if (config.shadows.enabled) {
  drawingContext.shadowBlur = config.shadows.blur;
  drawingContext.shadowColor = config.colors.shadow;
  drawingContext.shadowOffsetX = config.shadows.offsetX;
  drawingContext.shadowOffsetY = config.shadows.offsetY;
}

// Draw shapes
noStroke();

for (let shape of shapes) {
  fill(config.colors.shapes[shape.colorIndex]);

  push();
  translate(shape.x, shape.y);
  rotate(radians(shape.rotation));

  switch(shape.shapeType) {
    case 0: // Circle
      circle(0, 0, shape.size);
      break;

    case 1: // Square
      rectMode(CENTER);
      square(0, 0, shape.size * 0.85);
      break;

    case 2: // Triangle
      const h = shape.size * 0.5;
      triangle(
        0, -h * 0.67,
        -h * 0.866, h * 0.33,
        h * 0.866, h * 0.33
      );
      break;

    case 3: // Rounded rectangle
      rectMode(CENTER);
      rect(0, 0, shape.size * 0.9, shape.size * 0.6, shape.size * 0.15);
      break;
  }

  pop();
}

// Disable shadow for any additional elements
drawingContext.shadowBlur = 0;
drawingContext.shadowOffsetX = 0;
drawingContext.shadowOffsetY = 0;
