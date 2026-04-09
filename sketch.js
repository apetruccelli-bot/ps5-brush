let prevMouseX = 0;
let prevMouseY = 0;
let circleDiameter = 50;
const minDiameter = 20;
const maxDiameter = 120;

function setup() {
  background(220);
  createCanvas(400, 400);
  prevMouseX = mouseX;
  prevMouseY = mouseY;
}

function draw() {

  // Calcola la velocità del mouse
  let dx = mouseX - prevMouseX;
  let dy = mouseY - prevMouseY;
  let speed = sqrt(dx * dx + dy * dy);
  // Mappa la velocità a un diametro
  circleDiameter = map(speed, 0, 50, minDiameter, maxDiameter, true);
  noStroke();
  fill(255, 0, 0);
  circle(mouseX, mouseY, circleDiameter);
  prevMouseX = mouseX;
  prevMouseY = mouseY;
}
