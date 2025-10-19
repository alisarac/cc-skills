// Isometric 3D Template
// 3D isometric geometric compositions

// ===== CUSTOMIZATION =====
const config = {
  // Color palette
  colors: {
    background: '#F5F5F7',
    faces: {
      top: '#4ECDC4',
      left: '#45B7D1',
      right: '#3A9FB0'
    },
    accent: '#FF6B6B'
  },

  // Composition
  composition: 'cube', // Options: 'cube', 'stairs', 'blocks', 'pyramid'

  // Size and position
  size: 0.5, // 0-1, relative to canvas

  // Style
  style: {
    strokeWeight: 2,
    strokeColor: '#2C3E50',
    shadows: true
  }
};

// ===== IMPLEMENTATION =====

background(config.colors.background);

// Set isometric angle (30 degrees)
const isoAngle = radians(30);
const cx = width / 2;
const cy = height / 2;
const baseSize = min(width, height) * config.size;

// Isometric projection functions
function isoX(x, y) {
  return (x - y) * cos(isoAngle);
}

function isoY(x, y, z) {
  return (x + y) * sin(isoAngle) - z;
}

// Set stroke style
if (config.style.strokeWeight > 0) {
  stroke(config.style.strokeColor);
  strokeWeight(config.style.strokeWeight);
} else {
  noStroke();
}

push();
translate(cx, cy);

switch(config.composition) {
  case 'cube':
    drawIsoCube(0, 0, 0, baseSize);
    break;

  case 'stairs':
    drawIsoStairs(baseSize);
    break;

  case 'blocks':
    drawIsoBlocks(baseSize);
    break;

  case 'pyramid':
    drawIsoPyramid(baseSize);
    break;
}

pop();

// ===== ISOMETRIC DRAWING FUNCTIONS =====

function drawIsoCube(x, y, z, size) {
  // Top face
  fill(config.colors.faces.top);
  beginShape();
  vertex(isoX(x, y), isoY(x, y, z + size));
  vertex(isoX(x + size, y), isoY(x + size, y, z + size));
  vertex(isoX(x + size, y + size), isoY(x + size, y + size, z + size));
  vertex(isoX(x, y + size), isoY(x, y + size, z + size));
  endShape(CLOSE);

  // Left face
  fill(config.colors.faces.left);
  beginShape();
  vertex(isoX(x, y), isoY(x, y, z + size));
  vertex(isoX(x, y + size), isoY(x, y + size, z + size));
  vertex(isoX(x, y + size), isoY(x, y + size, z));
  vertex(isoX(x, y), isoY(x, y, z));
  endShape(CLOSE);

  // Right face
  fill(config.colors.faces.right);
  beginShape();
  vertex(isoX(x + size, y), isoY(x + size, y, z + size));
  vertex(isoX(x + size, y + size), isoY(x + size, y + size, z + size));
  vertex(isoX(x + size, y + size), isoY(x + size, y + size, z));
  vertex(isoX(x + size, y), isoY(x + size, y, z));
  endShape(CLOSE);
}

function drawIsoStairs(baseSize) {
  const stepSize = baseSize / 4;
  const steps = 4;

  for (let i = 0; i < steps; i++) {
    const x = i * stepSize;
    const y = i * stepSize;
    const z = i * stepSize;
    drawIsoCube(x - baseSize / 2, y - baseSize / 2, z, stepSize);
  }
}

function drawIsoBlocks(baseSize) {
  const blockSize = baseSize / 3;

  // Random blocks composition
  const blocks = [
    { x: -blockSize, y: -blockSize, z: 0, height: blockSize },
    { x: 0, y: -blockSize, z: 0, height: blockSize * 1.5 },
    { x: -blockSize, y: 0, z: 0, height: blockSize * 0.8 },
    { x: 0, y: 0, z: 0, height: blockSize * 2 }
  ];

  for (let block of blocks) {
    drawIsoCube(block.x, block.y, block.z, blockSize);

    // Stack additional blocks
    if (block.height > blockSize) {
      const extraLevels = floor(block.height / blockSize) - 1;
      for (let level = 1; level <= extraLevels; level++) {
        drawIsoCube(block.x, block.y, block.z + level * blockSize, blockSize);
      }
    }
  }
}

function drawIsoPyramid(baseSize) {
  const levels = 4;
  const levelHeight = baseSize / levels;

  for (let level = 0; level < levels; level++) {
    const levelSize = baseSize * (levels - level) / levels;
    const offset = (baseSize - levelSize) / 2;

    drawIsoCube(
      -baseSize / 2 + offset,
      -baseSize / 2 + offset,
      level * levelHeight,
      levelSize
    );
  }
}
