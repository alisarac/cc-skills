// Gradient Backgrounds Template
// Creates smooth gradients with multiple color stops

// ===== CUSTOMIZATION =====
const config = {
  // Gradient type
  type: 'radial', // Options: 'linear', 'radial', 'angular', 'mesh'

  // Color stops (add as many as you want)
  colors: [
    { color: '#667EEA', position: 0 },
    { color: '#764BA2', position: 0.5 },
    { color: '#F093FB', position: 1 }
  ],

  // Linear gradient direction (in degrees, 0 = right, 90 = down)
  angle: 45,

  // Radial gradient center
  centerX: 0.5, // 0-1 (0.5 = center)
  centerY: 0.5, // 0-1 (0.5 = center)

  // Mesh gradient settings (for blob-like gradients)
  mesh: {
    points: 5, // Number of color centers
    smoothness: 2.0 // Higher = smoother
  }
};

// ===== IMPLEMENTATION =====

noStroke();

if (config.type === 'linear') {
  // Linear gradient
  drawLinearGradient();

} else if (config.type === 'radial') {
  // Radial gradient
  drawRadialGradient();

} else if (config.type === 'angular') {
  // Angular/conic gradient
  drawAngularGradient();

} else if (config.type === 'mesh') {
  // Mesh/blob gradient
  drawMeshGradient();
}

// ===== GRADIENT FUNCTIONS =====

function drawLinearGradient() {
  const angleRad = radians(config.angle);
  const cx = width / 2;
  const cy = height / 2;
  const diagonal = sqrt(width * width + height * height);

  // Calculate start and end points
  const x1 = cx - cos(angleRad) * diagonal / 2;
  const y1 = cy - sin(angleRad) * diagonal / 2;
  const x2 = cx + cos(angleRad) * diagonal / 2;
  const y2 = cy + sin(angleRad) * diagonal / 2;

  // Draw gradient line by line
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      // Calculate position along gradient (0-1)
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = sqrt(dx * dx + dy * dy);
      const dotProduct = ((x - x1) * dx + (y - y1) * dy) / (len * len);
      const t = constrain(dotProduct, 0, 1);

      // Get color at this position
      const col = getGradientColor(t);
      set(x, y, col);
    }
  }
  updatePixels();
}

function drawRadialGradient() {
  const cx = width * config.centerX;
  const cy = height * config.centerY;
  const maxDist = sqrt((width - cx) * (width - cx) + (height - cy) * (height - cy));

  loadPixels();
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      // Calculate distance from center (0-1)
      const dx = x - cx;
      const dy = y - cy;
      const dist = sqrt(dx * dx + dy * dy);
      const t = constrain(dist / maxDist, 0, 1);

      // Get color at this position
      const col = getGradientColor(t);
      set(x, y, col);
    }
  }
  updatePixels();
}

function drawAngularGradient() {
  const cx = width / 2;
  const cy = height / 2;

  loadPixels();
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      // Calculate angle from center (0-1)
      const angle = atan2(y - cy, x - cx);
      const t = (angle + PI) / TWO_PI; // Normalize to 0-1

      // Get color at this position
      const col = getGradientColor(t);
      set(x, y, col);
    }
  }
  updatePixels();
}

function drawMeshGradient() {
  loadPixels();

  // Create random color points
  const points = [];
  for (let i = 0; i < config.mesh.points; i++) {
    const colorStop = config.colors[i % config.colors.length];
    points.push({
      x: random(width),
      y: random(height),
      color: color(colorStop.color)
    });
  }

  // For each pixel, blend nearby colors
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let r = 0, g = 0, b = 0;
      let totalWeight = 0;

      // Calculate influence of each point
      for (let point of points) {
        const dx = x - point.x;
        const dy = y - point.y;
        const dist = sqrt(dx * dx + dy * dy);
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
}

// Helper function to get color at position t (0-1) in gradient
function getGradientColor(t) {
  // Find the two color stops we're between
  let color1, color2, localT;

  for (let i = 0; i < config.colors.length - 1; i++) {
    const stop1 = config.colors[i];
    const stop2 = config.colors[i + 1];

    if (t >= stop1.position && t <= stop2.position) {
      color1 = color(stop1.color);
      color2 = color(stop2.color);
      // Calculate local t between these two stops
      localT = (t - stop1.position) / (stop2.position - stop1.position);
      break;
    }
  }

  // If t is before first stop or after last stop
  if (color1 === undefined) {
    if (t < config.colors[0].position) {
      return color(config.colors[0].color);
    } else {
      return color(config.colors[config.colors.length - 1].color);
    }
  }

  // Interpolate between the two colors
  return lerpColor(color1, color2, localT);
}
