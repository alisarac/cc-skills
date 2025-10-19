// Noise Texture Template
// Subtle noise/grain textures on solid backgrounds

// ===== CUSTOMIZATION =====
const config = {
  colors: {
    base: '#4ECDC4',
    noiseColor: '#FFFFFF',
    noiseOpacity: 30 // 0-255
  },

  noise: {
    type: 'random', // 'random', 'perlin', 'clouds'
    intensity: 0.3, // 0-1
    scale: 100 // For perlin noise
  },

  overlay: {
    enabled: true,
    color: '#000000',
    opacity: 20
  }
};

// ===== IMPLEMENTATION =====
background(config.colors.base);

loadPixels();

if (config.noise.type === 'random') {
  // Random grain
  for (let i = 0; i < pixels.length; i += 4) {
    const variation = (random() - 0.5) * config.noise.intensity * 255;
    pixels[i] += variation;     // R
    pixels[i + 1] += variation; // G
    pixels[i + 2] += variation; // B
  }

} else if (config.noise.type === 'perlin') {
  // Perlin noise
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      const n = noise(x / config.noise.scale, y / config.noise.scale);
      const variation = (n - 0.5) * config.noise.intensity * 255;
      pixels[idx] += variation;
      pixels[idx + 1] += variation;
      pixels[idx + 2] += variation;
    }
  }

} else if (config.noise.type === 'clouds') {
  // Layered Perlin noise for clouds
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      const n1 = noise(x / 100, y / 100);
      const n2 = noise(x / 50, y / 50) * 0.5;
      const combined = (n1 + n2 - 0.5) * config.noise.intensity * 255;
      pixels[idx] += combined;
      pixels[idx + 1] += combined;
      pixels[idx + 2] += combined;
    }
  }
}

updatePixels();

// Add overlay if enabled
if (config.overlay.enabled) {
  fill(config.overlay.color, config.overlay.opacity);
  noStroke();
  rect(0, 0, width, height);
}
