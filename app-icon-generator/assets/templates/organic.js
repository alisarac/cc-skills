// Organic Shapes Template
// Creates flowing, organic shapes using Perlin noise

// ===== CUSTOMIZATION =====
const config = {
  // Color palette
  colors: {
    background: '#FFFFFF',
    shapes: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A']
  },

  // Shape configuration
  shapes: {
    count: 3,
    complexity: 8, // Number of vertices (more = smoother)
    noiseScale: 0.1, // How organic/wavy the shapes are (0.05-0.3)
    sizeMin: 0.3, // Minimum size relative to canvas
    sizeMax: 0.7  // Maximum size relative to canvas
  },

  // Style
  style: {
    strokeWeight: 0,
    strokeColor: '#000000',
    fillOpacity: 180,
    blend: true // Enable blend mode for overlapping shapes
  },

  // Animation seed variation
  noiseOffset: 0
};

// ===== IMPLEMENTATION =====

background(config.colors.background);

// Enable blend mode if configured
if (config.style.blend) {
  blendMode(MULTIPLY);
}

// Set stroke style
if (config.style.strokeWeight > 0) {
  stroke(config.style.strokeColor);
  strokeWeight(config.style.strokeWeight);
} else {
  noStroke();
}

// Draw organic shapes
const baseSize = min(width, height);

for (let i = 0; i < config.shapes.count; i++) {
  // Random position within canvas
  const x = random(width * 0.2, width * 0.8);
  const y = random(height * 0.2, height * 0.8);

  // Random size within configured range
  const size = random(
    baseSize * config.shapes.sizeMin,
    baseSize * config.shapes.sizeMax
  );

  // Pick color from palette
  const shapeColor = color(config.colors.shapes[i % config.colors.shapes.length]);
  shapeColor.setAlpha(config.style.fillOpacity);
  fill(shapeColor);

  // Draw organic shape
  drawOrganicShape(x, y, size, i);
}

// Reset blend mode
if (config.style.blend) {
  blendMode(BLEND);
}

// ===== HELPER FUNCTIONS =====

function drawOrganicShape(x, y, size, seed) {
  beginShape();

  const vertices = config.shapes.complexity;
  const angleStep = TWO_PI / vertices;

  for (let i = 0; i <= vertices; i++) {
    const angle = angleStep * i;

    // Use noise to create organic variation in radius
    const noiseValue = noise(
      cos(angle) * config.shapes.noiseScale + seed * 10 + config.noiseOffset,
      sin(angle) * config.shapes.noiseScale + seed * 10 + config.noiseOffset
    );

    // Map noise to radius variation (0.7 to 1.0)
    const radiusVariation = map(noiseValue, 0, 1, 0.7, 1.0);
    const radius = (size / 2) * radiusVariation;

    // Calculate vertex position
    const vx = x + cos(angle) * radius;
    const vy = y + sin(angle) * radius;

    curveVertex(vx, vy);
  }

  // Close the shape smoothly
  const angle0 = 0;
  const noiseValue0 = noise(
    cos(angle0) * config.shapes.noiseScale + seed * 10 + config.noiseOffset,
    sin(angle0) * config.shapes.noiseScale + seed * 10 + config.noiseOffset
  );
  const radiusVariation0 = map(noiseValue0, 0, 1, 0.7, 1.0);
  const radius0 = (size / 2) * radiusVariation0;
  const vx0 = x + cos(angle0) * radius0;
  const vy0 = y + sin(angle0) * radius0;
  curveVertex(vx0, vy0);

  endShape();
}

// Alternative: Blob using metaballs effect
function drawBlobShape(x, y, size) {
  // Create multiple points that form a blob
  const points = [];
  const numPoints = 5;

  for (let i = 0; i < numPoints; i++) {
    const angle = (TWO_PI / numPoints) * i;
    const radius = size / 3;
    const px = x + cos(angle) * radius;
    const py = y + sin(angle) * radius;
    const noiseOffset = noise(i * 10) * 20;
    points.push({
      x: px + noiseOffset,
      y: py + noiseOffset,
      radius: size / 4
    });
  }

  // Draw smooth blob using curve vertices
  beginShape();

  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    const pNext = points[(i + 1) % points.length];

    // Control points for smooth curve
    const controlDist = dist(p.x, p.y, pNext.x, pNext.y) * 0.3;
    const angle = atan2(pNext.y - p.y, pNext.x - p.x);

    curveVertex(p.x, p.y);
  }

  // Close the shape
  curveVertex(points[0].x, points[0].y);
  curveVertex(points[1].x, points[1].y);

  endShape(CLOSE);
}
