// Mesh/Blob Gradient Template
// Modern smooth mesh gradients popular in 2024-2025

// ===== CUSTOMIZATION =====
const config = {
  // Color stops for mesh
  colors: [
    '#667EEA',
    '#764BA2',
    '#F093FB',
    '#4ECDC4'
  ],

  // Mesh configuration
  mesh: {
    points: 4, // Number of color centers (matching colors array works well)
    smoothness: 1.8, // Higher = smoother blending (1.0-3.0)
    animated: false, // Set to true for subtle position variation
    scale: 1.2 // How far points can be from center (>1 allows off-canvas)
  },

  // Optional overlay
  overlay: {
    enabled: false,
    type: 'noise', // 'noise', 'gradient', 'vignette'
    opacity: 20
  }
};

// ===== IMPLEMENTATION =====

loadPixels();

// Create mesh points with colors
const points = [];

if (config.mesh.animated) {
  // Use noise for organic placement
  for (let i = 0; i < config.mesh.points; i++) {
    const angle = (TWO_PI / config.mesh.points) * i;
    const radius = (min(width, height) / 2) * config.mesh.scale;
    const noiseX = noise(i * 10, 0) - 0.5;
    const noiseY = noise(i * 10, 100) - 0.5;

    const x = width / 2 + cos(angle) * radius + noiseX * width * 0.2;
    const y = height / 2 + sin(angle) * radius + noiseY * height * 0.2;

    points.push({
      x: x,
      y: y,
      color: color(config.colors[i % config.colors.length])
    });
  }
} else {
  // Static, evenly distributed placement
  for (let i = 0; i < config.mesh.points; i++) {
    const angle = (TWO_PI / config.mesh.points) * i + random(-0.3, 0.3);
    const radius = (min(width, height) / 2) * config.mesh.scale * random(0.5, 1.0);

    const x = width / 2 + cos(angle) * radius;
    const y = height / 2 + sin(angle) * radius;

    points.push({
      x: x,
      y: y,
      color: color(config.colors[i % config.colors.length])
    });
  }
}

// Generate mesh gradient
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    let r = 0, g = 0, b = 0;
    let totalWeight = 0;

    // Calculate weighted color based on distance to each point
    for (let point of points) {
      const dx = x - point.x;
      const dy = y - point.y;
      const dist = sqrt(dx * dx + dy * dy);

      // Inverse distance weighting with smoothness parameter
      const weight = 1 / (pow(dist, config.mesh.smoothness) + 1);

      r += red(point.color) * weight;
      g += green(point.color) * weight;
      b += blue(point.color) * weight;
      totalWeight += weight;
    }

    // Normalize and set color
    const col = color(r / totalWeight, g / totalWeight, b / totalWeight);
    set(x, y, col);
  }
}

updatePixels();

// Apply overlay if enabled
if (config.overlay.enabled) {
  push();

  if (config.overlay.type === 'noise') {
    // Add subtle noise texture
    loadPixels();
    for (let i = 0; i < pixels.length; i += 4) {
      const noiseVal = random(-config.overlay.opacity, config.overlay.opacity);
      pixels[i] += noiseVal;     // R
      pixels[i + 1] += noiseVal; // G
      pixels[i + 2] += noiseVal; // B
    }
    updatePixels();

  } else if (config.overlay.type === 'gradient') {
    // Subtle white gradient overlay
    noStroke();
    for (let y = 0; y < height; y++) {
      const alpha = map(y, 0, height, config.overlay.opacity, 0);
      fill(255, alpha);
      rect(0, y, width, 1);
    }

  } else if (config.overlay.type === 'vignette') {
    // Darken edges
    const maxDist = dist(0, 0, width / 2, height / 2);
    loadPixels();
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const d = dist(x, y, width / 2, height / 2);
        const vignette = map(d, 0, maxDist, 0, config.overlay.opacity);
        const idx = (y * width + x) * 4;
        pixels[idx] -= vignette;     // R
        pixels[idx + 1] -= vignette; // G
        pixels[idx + 2] -= vignette; // B
      }
    }
    updatePixels();
  }

  pop();
}
