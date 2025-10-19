// Letterform/Monogram Template
// Creates stylized letter-based icons

// ===== CUSTOMIZATION =====
const config = {
  // Letter(s) to display (1-2 characters recommended)
  text: 'A',

  // Color palette
  colors: {
    background: '#4ECDC4',
    letter: '#FFFFFF',
    shadow: '#2C9B8F',
    accent: '#FF6B6B'
  },

  // Typography
  typography: {
    fontWeight: 'bold', // 'normal', 'bold'
    fontStyle: 'sans-serif', // 'serif', 'sans-serif', 'monospace'
    size: 0.6 // Size relative to canvas (0-1)
  },

  // Style effects
  style: {
    effect: 'gradient', // Options: 'solid', 'gradient', 'outline', 'shadow', '3d', 'stencil'
    strokeWeight: 8,
    rotation: 0 // degrees
  },

  // Additional decoration
  decoration: {
    enabled: false,
    type: 'circle' // 'circle', 'square', 'underline'
  }
};

// ===== IMPLEMENTATION =====

background(config.colors.background);

// Center and prepare text
textAlign(CENTER, CENTER);
textSize(min(width, height) * config.typography.size);

// Build font string
let fontString = '';
if (config.typography.fontWeight === 'bold') {
  fontString += 'bold ';
}
fontString += textSize() + 'px ';
fontString += config.typography.fontStyle;

textFont(fontString);

// Apply rotation
push();
translate(width / 2, height / 2);
rotate(radians(config.style.rotation));

// Apply style effect
switch(config.style.effect) {
  case 'solid':
    noStroke();
    fill(config.colors.letter);
    text(config.text, 0, 0);
    break;

  case 'gradient':
    // Create vertical gradient effect using multiple draws
    noStroke();
    const steps = 20;
    for (let i = 0; i < steps; i++) {
      const t = i / steps;
      const gradColor = lerpColor(
        color(config.colors.letter),
        color(config.colors.accent),
        t
      );
      fill(gradColor);
      // Draw slightly offset to create gradient
      const offset = map(i, 0, steps, -textSize() / 2, textSize() / 2);
      push();
      // Use clip mask approach
      translate(0, offset);
      text(config.text, 0, 0);
      pop();
    }
    break;

  case 'outline':
    noFill();
    stroke(config.colors.letter);
    strokeWeight(config.style.strokeWeight);
    strokeJoin(ROUND);
    text(config.text, 0, 0);
    break;

  case 'shadow':
    // Draw shadow
    noStroke();
    fill(config.colors.shadow);
    const shadowOffset = textSize() * 0.05;
    text(config.text, shadowOffset, shadowOffset);
    // Draw main letter
    fill(config.colors.letter);
    text(config.text, 0, 0);
    break;

  case '3d':
    // Draw 3D extrusion effect
    noStroke();
    const depth = 10;
    for (let i = depth; i > 0; i--) {
      const extrudeColor = lerpColor(
        color(config.colors.shadow),
        color(config.colors.letter),
        i / depth
      );
      fill(extrudeColor);
      text(config.text, -i * 0.5, -i * 0.5);
    }
    // Draw front face
    fill(config.colors.letter);
    text(config.text, 0, 0);
    break;

  case 'stencil':
    // Stencil effect with cutout
    fill(config.colors.letter);
    noStroke();
    // Draw background shape
    circle(0, 0, min(width, height) * 0.8);
    // "Cut out" the letter using blend mode
    blendMode(REMOVE);
    fill(0);
    text(config.text, 0, 0);
    blendMode(BLEND);
    break;

  default:
    fill(config.colors.letter);
    text(config.text, 0, 0);
}

pop();

// Add decoration if enabled
if (config.decoration.enabled) {
  push();
  noFill();
  stroke(config.colors.accent);
  strokeWeight(4);

  switch(config.decoration.type) {
    case 'circle':
      circle(width / 2, height / 2, min(width, height) * 0.75);
      break;

    case 'square':
      rectMode(CENTER);
      square(width / 2, height / 2, min(width, height) * 0.7);
      break;

    case 'underline':
      strokeWeight(8);
      const underlineY = height * 0.65;
      line(width * 0.25, underlineY, width * 0.75, underlineY);
      break;
  }
  pop();
}
