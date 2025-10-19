// Mountains/Landscape Template
// Simplified mountain/landscape silhouettes

// ===== CUSTOMIZATION =====
const config = {
  colors: {
    sky: '#87CEEB',
    mountains: ['#2C3E50', '#34495E', '#95A5A6'],
    sun: '#FFD700'
  },

  mountains: {
    count: 3,
    peakVariation: 0.3 // 0-1, how much peaks vary
  },

  sun: {
    enabled: true,
    size: 80,
    position: { x: 0.7, y: 0.25 } // 0-1
  }
};

// ===== IMPLEMENTATION =====
background(config.colors.sky);

// Draw sun
if (config.sun.enabled) {
  noStroke();
  fill(config.colors.sun);
  circle(width * config.sun.position.x, height * config.sun.position.y, config.sun.size);
}

// Draw mountains from back to front
noStroke();

for (let i = 0; i < config.mountains.count; i++) {
  const mountainColor = config.colors.mountains[i % config.colors.mountains.length];
  fill(mountainColor);

  const baseHeight = map(i, 0, config.mountains.count - 1, height * 0.4, height * 0.7);
  const peakCount = floor(random(3, 6));

  beginShape();
  vertex(0, height);

  // Create mountain peaks
  for (let j = 0; j <= peakCount; j++) {
    const x = map(j, 0, peakCount, 0, width);
    const peakHeight = baseHeight - random(50, 150) * (1 - i * 0.2);
    const y = height - peakHeight + random(-peakHeight * config.mountains.peakVariation, peakHeight * config.mountains.peakVariation);

    if (j === 0) {
      vertex(x, y);
    } else {
      // Add some curves to peaks
      const prevX = map(j - 1, 0, peakCount, 0, width);
      const midX = (prevX + x) / 2;
      const midY = y + random(-30, 30);
      bezierVertex(prevX + 20, midY, x - 20, midY, x, y);
    }
  }

  vertex(width, height);
  endShape(CLOSE);
}
