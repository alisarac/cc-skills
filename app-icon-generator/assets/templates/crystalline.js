// Crystalline/Faceted Template
// Faceted crystal/gem-like shapes with geometric facets

// ===== CUSTOMIZATION =====
const config = {
  colors: {
    background: '#1A1A2E',
    facets: ['#667EEA', '#764BA2', '#F093FB', '#4ECDC4', '#45B7D1']
  },

  crystal: {
    centerSize: 0.3, // 0-1, size of central facet
    facetCount: 8, // Number of outer facets
    depth: true, // Add depth shading
    strokeWeight: 2,
    strokeColor: '#FFFFFF'
  }
};

// ===== IMPLEMENTATION =====
background(config.colors.background);

const cx = width / 2;
const cy = height / 2;
const centerRadius = min(width, height) * config.crystal.centerSize;

if (config.crystal.strokeWeight > 0) {
  stroke(config.crystal.strokeColor);
  strokeWeight(config.crystal.strokeWeight);
} else {
  noStroke();
}

// Draw outer facets
const angleStep = TWO_PI / config.crystal.facetCount;

for (let i = 0; i < config.crystal.facetCount; i++) {
  const angle = angleStep * i;
  const nextAngle = angleStep * (i + 1);

  // Calculate outer points
  const outerRadius = min(width, height) * 0.45;
  const x1 = cx + cos(angle) * outerRadius;
  const y1 = cy + sin(angle) * outerRadius;
  const x2 = cx + cos(nextAngle) * outerRadius;
  const y2 = cy + sin(nextAngle) * outerRadius;

  // Calculate inner points (on center polygon)
  const innerX1 = cx + cos(angle) * centerRadius;
  const innerY1 = cy + sin(angle) * centerRadius;
  const innerX2 = cx + cos(nextAngle) * centerRadius;
  const innerY2 = cy + sin(nextAngle) * centerRadius;

  // Color for this facet
  let facetColor = color(config.colors.facets[i % config.colors.facets.length]);

  // Add depth shading
  if (config.crystal.depth) {
    const brightness = map(sin(angle), -1, 1, 0.6, 1.0);
    facetColor.setRed(red(facetColor) * brightness);
    facetColor.setGreen(green(facetColor) * brightness);
    facetColor.setBlue(blue(facetColor) * brightness);
  }

  fill(facetColor);

  // Draw facet (triangle)
  beginShape();
  vertex(innerX1, innerY1);
  vertex(x1, y1);
  vertex(x2, y2);
  vertex(innerX2, innerY2);
  endShape(CLOSE);
}

// Draw center polygon
const centerColor = color(config.colors.facets[0]);
if (config.crystal.depth) {
  centerColor.setRed(red(centerColor) * 1.2);
  centerColor.setGreen(green(centerColor) * 1.2);
  centerColor.setBlue(blue(centerColor) * 1.2);
}
fill(centerColor);

beginShape();
for (let i = 0; i < config.crystal.facetCount; i++) {
  const angle = angleStep * i;
  const x = cx + cos(angle) * centerRadius;
  const y = cy + sin(angle) * centerRadius;
  vertex(x, y);
}
endShape(CLOSE);

// Add highlights for sparkle effect
if (config.crystal.depth) {
  noStroke();
  fill(255, 255, 255, 150);
  circle(cx - centerRadius * 0.3, cy - centerRadius * 0.3, centerRadius * 0.4);
}
