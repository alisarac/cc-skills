// Particle Systems Template
// Creates dynamic particle-based patterns

// ===== CUSTOMIZATION =====
const config = {
  // Color palette
  colors: {
    background: '#1A1A2E',
    particles: ['#4ECDC4', '#45B7D1', '#FF6B6B', '#FFA07A', '#98D8C8']
  },

  // Particle configuration
  particles: {
    count: 100,
    sizeMin: 2,
    sizeMax: 8,
    opacity: 200
  },

  // Pattern type
  pattern: 'spiral', // Options: 'random', 'grid', 'circle', 'spiral', 'wave', 'explosion'

  // Connection lines between nearby particles
  connections: {
    enabled: true,
    maxDistance: 50, // Maximum distance to draw connection
    opacity: 50,
    strokeWeight: 1
  },

  // Movement/animation parameters (affects particle placement)
  movement: {
    noiseScale: 0.02,
    flowStrength: 50
  }
};

// ===== IMPLEMENTATION =====

background(config.colors.background);

// Generate particles based on pattern
const particles = [];

for (let i = 0; i < config.particles.count; i++) {
  let x, y, size, colorIndex;

  switch(config.pattern) {
    case 'random':
      x = random(width);
      y = random(height);
      break;

    case 'grid':
      const cols = floor(sqrt(config.particles.count));
      const rows = ceil(config.particles.count / cols);
      const col = i % cols;
      const row = floor(i / cols);
      x = map(col, 0, cols - 1, width * 0.1, width * 0.9);
      y = map(row, 0, rows - 1, height * 0.1, height * 0.9);
      // Add slight noise to grid
      x += random(-10, 10);
      y += random(-10, 10);
      break;

    case 'circle':
      const angle = map(i, 0, config.particles.count, 0, TWO_PI * 3); // Multiple rings
      const radius = map(i % 30, 0, 30, width * 0.1, width * 0.4);
      x = width / 2 + cos(angle) * radius;
      y = height / 2 + sin(angle) * radius;
      break;

    case 'spiral':
      const spiralAngle = map(i, 0, config.particles.count, 0, TWO_PI * 5);
      const spiralRadius = map(i, 0, config.particles.count, 0, min(width, height) * 0.4);
      x = width / 2 + cos(spiralAngle) * spiralRadius;
      y = height / 2 + sin(spiralAngle) * spiralRadius;
      break;

    case 'wave':
      x = map(i, 0, config.particles.count, 0, width);
      const waveFreq = 0.05;
      y = height / 2 + sin(i * waveFreq) * height * 0.3;
      // Add multiple wave layers
      y += sin(i * waveFreq * 2) * height * 0.1;
      break;

    case 'explosion':
      const expAngle = random(TWO_PI);
      const expRadius = randomGaussian() * min(width, height) * 0.3;
      x = width / 2 + cos(expAngle) * expRadius;
      y = height / 2 + sin(expAngle) * expRadius;
      break;

    default:
      x = random(width);
      y = random(height);
  }

  // Add flow field displacement
  if (config.movement.flowStrength > 0) {
    const noiseVal = noise(x * config.movement.noiseScale, y * config.movement.noiseScale);
    const flowAngle = noiseVal * TWO_PI * 2;
    x += cos(flowAngle) * config.movement.flowStrength;
    y += sin(flowAngle) * config.movement.flowStrength;
  }

  size = random(config.particles.sizeMin, config.particles.sizeMax);
  colorIndex = floor(random(config.colors.particles.length));

  particles.push({ x, y, size, colorIndex });
}

// Draw connections between nearby particles
if (config.connections.enabled) {
  stroke(255, config.connections.opacity);
  strokeWeight(config.connections.strokeWeight);

  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const d = dist(particles[i].x, particles[i].y, particles[j].x, particles[j].y);

      if (d < config.connections.maxDistance) {
        // Fade line opacity based on distance
        const lineOpacity = map(d, 0, config.connections.maxDistance, config.connections.opacity, 0);
        stroke(255, lineOpacity);
        line(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
      }
    }
  }
}

// Draw particles
noStroke();

for (let particle of particles) {
  const particleColor = color(config.colors.particles[particle.colorIndex]);
  particleColor.setAlpha(config.particles.opacity);
  fill(particleColor);

  // Add slight glow effect
  for (let r = particle.size; r > 0; r -= particle.size / 3) {
    const glowColor = color(config.colors.particles[particle.colorIndex]);
    const alpha = map(r, particle.size, 0, config.particles.opacity, 0);
    glowColor.setAlpha(alpha);
    fill(glowColor);
    circle(particle.x, particle.y, r * 2);
  }

  // Main particle
  fill(particleColor);
  circle(particle.x, particle.y, particle.size);
}

// Optional: Add center focal point
function drawFocalPoint() {
  const centerSize = 40;
  const centerColor = color(config.colors.particles[0]);

  // Outer glow
  for (let r = centerSize * 2; r > 0; r -= 5) {
    const alpha = map(r, centerSize * 2, 0, 0, 150);
    centerColor.setAlpha(alpha);
    fill(centerColor);
    circle(width / 2, height / 2, r);
  }

  // Center
  fill(255);
  circle(width / 2, height / 2, centerSize);
}

// Uncomment to add focal point
// drawFocalPoint();
