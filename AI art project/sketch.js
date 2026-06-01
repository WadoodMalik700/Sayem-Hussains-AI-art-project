let palette = [];
let shapes = [];

let regenButton;
let colourButton;
let saveButton;

let densitySlider;
let sizeSlider;
let chaosSlider;

let title = "";
let systemStatement = "";

function setup() {

  createCanvas(windowWidth, windowHeight);
  background(20);

  textAlign(CENTER, CENTER);

  // Buttons
  regenButton = createButton("Generate Artwork");
  regenButton.position(20, 20);
  regenButton.mousePressed(generateArt);

  colourButton = createButton("Change Colours");
  colourButton.position(20, 50);
  colourButton.mousePressed(changePalette);

  saveButton = createButton("Save Artwork");
  saveButton.position(20, 80);
  saveButton.mousePressed(() => saveCanvas("abstract-art", "png"));

  // Sliders
  densitySlider = createSlider(5, 100, 30);
  densitySlider.position(20, 120);

  sizeSlider = createSlider(10, 200, 80);
  sizeSlider.position(20, 150);

  chaosSlider = createSlider(0, 100, 30);
  chaosSlider.position(20, 180);

  generatePalette();
  generateArt();
}

function draw() {

  background(15);

  drawShapes();
  drawUI();
}

function generateArt() {

  shapes = [];

  let numShapes = densitySlider.value();

  for (let i = 0; i < numShapes; i++) {

    shapes.push({
      x: random(width),
      y: random(height),
      size: random(sizeSlider.value() * 0.5, sizeSlider.value()),
      type: floor(random(3)),
      rot: random(TWO_PI),
      col: random(palette),
      driftX: random(-1, 1),
      driftY: random(-1, 1)
    });
  }

  title = generateTitle();
  systemStatement = "A non-human generative system produces compositions through stochastic processes.";
}

function drawShapes() {

  let chaos = chaosSlider.value() * 0.05;

  for (let s of shapes) {

    push();

    // subtle motion (animation)
    s.x += s.driftX * chaos;
    s.y += s.driftY * chaos;

    // wrap around screen
    if (s.x > width) s.x = 0;
    if (s.x < 0) s.x = width;
    if (s.y > height) s.y = 0;
    if (s.y < 0) s.y = height;

    translate(s.x, s.y);
    rotate(s.rot + frameCount * 0.002 * chaos);

    noStroke();
    fill(red(s.col), green(s.col), blue(s.col), 180);

    if (s.type === 0) {
      ellipse(0, 0, s.size);
    }

    if (s.type === 1) {
      rectMode(CENTER);
      rect(0, 0, s.size, s.size);
    }

    if (s.type === 2) {
      triangle(
        0, -s.size/2,
        -s.size/2, s.size/2,
        s.size/2, s.size/2
      );
    }

    pop();
  }
}

function drawUI() {

  // bottom info panel
  fill(255);
  rect(0, height - 140, width, 140);

  fill(0);

  textSize(20);
  text(title, width / 2, height - 110);

  textSize(14);
  text(systemStatement, width / 2, height - 75);

  text(
    "Density / Size / Chaos controls system behaviour",
    width / 2,
    height - 40
  );

  // labels for sliders
  fill(255);
  textSize(12);

  text("Density", 90, 110);
  text("Size", 90, 140);
  text("Chaos", 90, 170);
}

function changePalette() {

  generatePalette();
  generateArt();
}

function generatePalette() {

  palette = [];

  let scheme = floor(random(4));

  if (scheme === 0) {
    palette = [
      color(255, 80, 80),
      color(255, 200, 100),
      color(200, 100, 255),
      color(255, 150, 200)
    ];
  }

  else if (scheme === 1) {
    palette = [
      color(50, 150, 255),
      color(100, 220, 200),
      color(120, 120, 255),
      color(40, 80, 200)
    ];
  }

  else if (scheme === 2) {
    palette = [
      color(255),
      color(180),
      color(120),
      color(60)
    ];
  }

  else {
    palette = [
      color(255, 0, 255),
      color(0, 255, 255),
      color(0, 255, 120),
      color(255, 255, 0)
    ];
  }
}

function generateTitle() {

  let words1 = ["Fragmented", "Stochastic", "Emergent", "Synthetic", "Recursive", "Algorithmic"];
  let words2 = ["Composition", "Structure", "System", "Field", "Pattern", "Form"];

  return random(words1) + " " + random(words2) + " #" + floor(random(100));
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
