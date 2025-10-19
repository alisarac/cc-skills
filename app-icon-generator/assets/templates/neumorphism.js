// Neumorphism/Soft UI Template
// Subtle, soft shadows creating extruded or embossed appearance

// ===== CUSTOMIZATION =====
const config = {
  // Base color (should match background for true neumorphism)
  baseColor: '#E0E5EC',

  // Shape configuration
  shape: {
    type: 'circle', // 'circle', 'square', 'roundedRect', 'icon'
    size: 0.6, // 0-1, relative to canvas
    embossed: false // true for inset/embossed, false for raised
  },

  // Shadow configuration
  shadows: {
    lightColor: '#FFFFFF',
    darkColor: '#A3B1C6',
    distance: 15, // Shadow offset distance
    blur: 30 // Shadow blur amount
  },

  // Optional inner icon/symbol
  innerIcon: {
    enabled: false,
    symbol: 'triangle', // 'circle', 'square', 'triangle', 'plus'
    size: 0.3,
    color: '#8B9BB8'
  }
};

// ===== IMPLEMENTATION =====

// Background
background(config.baseColor);

const cx = width / 2;
const cy = height / 2;
const shapeSize = min(width, height) * config.shape.size;

// For neumorphism, we draw the shape multiple times with different shadows

if (config.shape.embossed) {
  // Embossed/inset style

  // Dark shadow (top-left)
  drawingContext.shadowBlur = config.shadows.blur;
  drawingContext.shadowColor = config.shadows.darkColor;
  drawingContext.shadowOffsetX = -config.shadows.distance;
  drawingContext.shadowOffsetY = -config.shadows.distance;

  fill(config.baseColor);
  noStroke();
  drawShape(cx, cy, shapeSize);

  // Light shadow (bottom-right)
  drawingContext.shadowColor = config.shadows.lightColor;
  drawingContext.shadowOffsetX = config.shadows.distance;
  drawingContext.shadowOffsetY = config.shadows.distance;

  drawShape(cx, cy, shapeSize);

  // Inner shape (slightly darker)
  drawingContext.shadowBlur = 0;
  drawingContext.shadowOffsetX = 0;
  drawingContext.shadowOffsetY = 0;

  const innerColor = color(config.baseColor);
  innerColor.setRed(red(innerColor) * 0.95);
  innerColor.setGreen(green(innerColor) * 0.95);
  innerColor.setBlue(blue(innerColor) * 0.95);
  fill(innerColor);

  drawShape(cx, cy, shapeSize * 0.98);

} else {
  // Raised/extruded style

  // Dark shadow (bottom-right)
  drawingContext.shadowBlur = config.shadows.blur;
  drawingContext.shadowColor = config.shadows.darkColor;
  drawingContext.shadowOffsetX = config.shadows.distance;
  drawingContext.shadowOffsetY = config.shadows.distance;

  fill(config.baseColor);
  noStroke();
  drawShape(cx, cy, shapeSize);

  // Light shadow (top-left)
  drawingContext.shadowColor = config.shadows.lightColor;
  drawingContext.shadowOffsetX = -config.shadows.distance;
  drawingContext.shadowOffsetY = -config.shadows.distance;

  drawShape(cx, cy, shapeSize);

  // Final shape (clean)
  drawingContext.shadowBlur = 0;
  drawingContext.shadowOffsetX = 0;
  drawingContext.shadowOffsetY = 0;

  fill(config.baseColor);
  drawShape(cx, cy, shapeSize);
}

// Reset shadows
drawingContext.shadowBlur = 0;
drawingContext.shadowOffsetX = 0;
drawingContext.shadowOffsetY = 0;

// Draw inner icon if enabled
if (config.innerIcon.enabled) {
  fill(config.innerIcon.color);
  noStroke();

  const iconSize = min(width, height) * config.innerIcon.size;

  push();
  translate(cx, cy);

  switch(config.innerIcon.symbol) {
    case 'circle':
      circle(0, 0, iconSize);
      break;

    case 'square':
      rectMode(CENTER);
      const cornerRadius = iconSize * 0.15;
      square(0, 0, iconSize * 0.7, cornerRadius);
      break;

    case 'triangle':
      const h = iconSize * 0.4;
      triangle(
        0, -h * 0.67,
        -h * 0.866, h * 0.33,
        h * 0.866, h * 0.33
      );
      break;

    case 'plus':
      rectMode(CENTER);
      const thickness = iconSize * 0.15;
      rect(0, 0, thickness, iconSize * 0.6); // Vertical
      rect(0, 0, iconSize * 0.6, thickness); // Horizontal
      break;
  }

  pop();
}

// Helper function to draw the configured shape
function drawShape(x, y, size) {
  push();
  translate(x, y);

  switch(config.shape.type) {
    case 'circle':
      circle(0, 0, size);
      break;

    case 'square':
      rectMode(CENTER);
      const cornerRadius = size * 0.15;
      square(0, 0, size * 0.85, cornerRadius);
      break;

    case 'roundedRect':
      rectMode(CENTER);
      rect(0, 0, size, size * 0.7, size * 0.2);
      break;

    case 'icon':
      // Custom icon shape (heart example)
      beginShape();
      // Simplified heart shape
      const s = size * 0.03;
      vertex(0, -s * 5);
      bezierVertex(-s * 8, -s * 12, -s * 15, -s * 6, -s * 8, s * 2);
      vertex(0, s * 12);
      vertex(s * 8, s * 2);
      bezierVertex(s * 15, -s * 6, s * 8, -s * 12, 0, -s * 5);
      endShape(CLOSE);
      break;
  }

  pop();
}
