// Circuit Board Pattern Template
// Tech/circuit board patterns

// ===== CUSTOMIZATION =====
const config = {
  colors: {
    background: '#0A2E36',
    traces: '#00FF00',
    pads: '#FFD700',
    components: '#FF6B6B'
  },

  circuit: {
    traceCount: 20,
    padCount: 10,
    componentCount: 5,
    traceWeight: 2
  }
};

// ===== IMPLEMENTATION =====
background(config.colors.background);

// Draw circuit traces (lines)
stroke(config.colors.traces);
strokeWeight(config.circuit.traceWeight);
noFill();

for (let i = 0; i < config.circuit.traceCount; i++) {
  const startX = random(width);
  const startY = random(height);

  beginShape();
  vertex(startX, startY);

  // Create path with right angles (like circuit board)
  let x = startX;
  let y = startY;

  for (let j = 0; j < floor(random(2, 5)); j++) {
    const direction = floor(random(4)); // 0: right, 1: down, 2: left, 3: up
    const distance = random(30, 100);

    if (direction === 0) {
      x += distance;
    } else if (direction === 1) {
      y += distance;
    } else if (direction === 2) {
      x -= distance;
    } else {
      y -= distance;
    }

    vertex(x, y);
  }

  endShape();
}

// Draw pads (small circles)
noStroke();
fill(config.colors.pads);

for (let i = 0; i < config.circuit.padCount; i++) {
  const x = random(width);
  const y = random(height);
  circle(x, y, 8);
}

// Draw components (rectangles)
fill(config.colors.components);
rectMode(CENTER);

for (let i = 0; i < config.circuit.componentCount; i++) {
  const x = random(width);
  const y = random(height);
  const w = random(20, 40);
  const h = random(10, 20);
  const rotation = random(TWO_PI);

  push();
  translate(x, y);
  rotate(rotation);
  rect(0, 0, w, h, 3);
  pop();
}
