// Radial/Sunburst Pattern Template
// Creates radiating patterns emanating from center

// ===== CUSTOMIZATION =====
const config = {
  // Color palette
  colors: {
    background: '#FFFFFF',
    rays: ['#FF6B6B', '#4ECDC4'],
    center: '#45B7D1'
  },

  // Ray configuration
  rays: {
    count: 12,
    style: 'alternating', // 'alternating', 'gradient', 'random'
    innerRadius: 0.2, // 0-1, relative to canvas
    outerRadius: 0.5  // 0-1, relative to canvas
  },

  // Center circle
  centerCircle: {
    enabled: true,
    size: 0.3 // 0-1, relative to canvas
  },

  // Rotation
  rotation: 0 // degrees
};

// ===== IMPLEMENTATION =====

background(config.colors.background);

const cx = width / 2;
const cy = height / 2;
const baseSize = min(width, height);

push();
translate(cx, cy);
rotate(radians(config.rotation));

// Draw rays
const angleStep = TWO_PI / config.rays.count;

for (let i = 0; i < config.rays.count; i++) {
  const angle = angleStep * i;
  const nextAngle = angleStep * (i + 1);

  // Determine ray color based on style
  let rayColor;
  if (config.rays.style === 'alternating') {
    rayColor = config.colors.rays[i % config.colors.rays.length];
  } else if (config.rays.style === 'gradient') {
    const t = i / config.rays.count;
    rayColor = lerpColor(
      color(config.colors.rays[0]),
      color(config.colors.rays[config.colors.rays.length - 1]),
      t
    );
  } else if (config.rays.style === 'random') {
    rayColor = random(config.colors.rays);
  }

  fill(rayColor);
  noStroke();

  // Draw triangular ray
  const innerRadius = baseSize * config.rays.innerRadius;
  const outerRadius = baseSize * config.rays.outerRadius;

  beginShape();
  // Inner arc points
  vertex(cos(angle) * innerRadius, sin(angle) * innerRadius);
  vertex(cos(nextAngle) * innerRadius, sin(nextAngle) * innerRadius);
  // Outer arc points
  vertex(cos(nextAngle) * outerRadius, sin(nextAngle) * outerRadius);
  vertex(cos(angle) * outerRadius, sin(angle) * outerRadius);
  endShape(CLOSE);
}

pop();

// Draw center circle
if (config.centerCircle.enabled) {
  fill(config.colors.center);
  noStroke();
  circle(cx, cy, baseSize * config.centerCircle.size);
}
