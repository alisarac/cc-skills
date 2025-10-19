// Glassmorphism Template
// Frosted glass effect with transparency and subtle borders

// ===== CUSTOMIZATION =====
const config = {
  // Background
  background: {
    type: 'gradient', // 'gradient', 'solid', 'mesh'
    colors: ['#667EEA', '#764BA2']
  },

  // Glass layers
  glass: {
    count: 2,
    opacity: 60, // 0-255, transparency of glass
    blur: 10, // Note: actual blur requires canvas effects
    borderOpacity: 80,
    borderWeight: 2
  },

  // Layer shapes
  shapes: [
    { type: 'roundedRect', x: 0.3, y: 0.3, width: 0.6, height: 0.4, rotation: -15 },
    { type: 'circle', x: 0.6, y: 0.6, size: 0.35 }
  ],

  // Highlight/shine
  highlight: {
    enabled: true,
    opacity: 40,
    size: 0.3
  }
};

// ===== IMPLEMENTATION =====

// Draw background
if (config.background.type === 'gradient') {
  // Linear gradient background
  const c1 = color(config.background.colors[0]);
  const c2 = color(config.background.colors[1]);

  for (let y = 0; y < height; y++) {
    const t = y / height;
    const c = lerpColor(c1, c2, t);
    stroke(c);
    line(0, y, width, y);
  }
} else if (config.background.type === 'mesh') {
  // Simple mesh gradient background
  const c1 = color(config.background.colors[0]);
  const c2 = color(config.background.colors[1]);

  loadPixels();
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dx = x / width;
      const dy = y / height;
      const c = lerpColor(c1, c2, (dx + dy) / 2);
      set(x, y, c);
    }
  }
  updatePixels();
} else {
  background(config.background.colors[0]);
}

// Draw glass layers
for (let i = 0; i < min(config.glass.count, config.shapes.length); i++) {
  const shape = config.shapes[i];

  // Glass fill
  const glassFill = color(255, config.glass.opacity);
  fill(glassFill);

  // Glass border (lighter, more opaque)
  const glassBorder = color(255, config.glass.borderOpacity);
  stroke(glassBorder);
  strokeWeight(config.glass.borderWeight);

  push();

  // Position and rotate
  const x = width * shape.x;
  const y = height * shape.y;
  translate(x, y);
  rotate(radians(shape.rotation || 0));

  // Draw shape
  if (shape.type === 'roundedRect') {
    const w = width * (shape.width || 0.4);
    const h = height * (shape.height || 0.3);
    const r = min(w, h) * 0.2; // Corner radius
    rectMode(CENTER);
    rect(0, 0, w, h, r);

  } else if (shape.type === 'circle') {
    const size = min(width, height) * (shape.size || 0.3);
    circle(0, 0, size);

  } else if (shape.type === 'square') {
    const size = min(width, height) * (shape.size || 0.3);
    const r = size * 0.2;
    rectMode(CENTER);
    square(0, 0, size, r);
  }

  // Add highlight/shine
  if (config.highlight.enabled && i === 0) {
    noStroke();
    const highlightSize = min(width, height) * config.highlight.size;
    const highlightFill = color(255, config.highlight.opacity);
    fill(highlightFill);

    // Top-left highlight
    ellipse(-highlightSize * 0.3, -highlightSize * 0.3, highlightSize, highlightSize * 0.8);
  }

  pop();
}
