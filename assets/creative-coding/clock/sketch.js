
let s = 140;
let m = 115;
let h = 90;
let clock = 325;

let stars = [];

function setup() {
  createCanvas(400, 400);
  angleMode(DEGREES);

  describe("An animated space-themed orbital clock.");

  for (let i = 0; i < 150; i++) {
    stars.push({
      x: random(width),
      y: random(height),
      size: random(0.8, 2.5),
      speed: random(0.5, 2),
      phase: random(360)
    });
  }
}

function draw() {
  background(17, 22, 41);

  fill(22, 29, 50);
  stroke(182, 161, 124);
  strokeWeight(1.5);
  circle(width / 2, height / 2, clock);

  noStroke();

  for (let star of stars) {
    let starAlpha = map(
      sin(millis() * 0.06 * star.speed + star.phase),
      -1, 1, 40, 210
    );

    fill(235, 241, 255, starAlpha);
    circle(star.x, star.y, star.size);
  }

  translate(width / 2, height / 2);

  let now = new Date();

  let currentsec = now.getSeconds() +
      now.getMilliseconds() / 1000;

  let currentmin = now.getMinutes() + currentsec / 60;
  let currenthr = now.getHours() % 12 + currentmin / 60;

  let sAngle = map(currentsec, 0, 60, 0, 360);
  let mAngle = map(currentmin, 0, 60, 0, 360);
  let hAngle = map(currenthr, 0, 12, 0, 360);

  drawOrbit(h, 213, 161, 132);
  drawOrbit(m, 126, 175, 219);
  drawOrbit(s, 214, 219, 233);

  let roman = [
    "XII", "I", "II", "III",
    "IV", "V", "VI", "VII",
    "VIII", "IX", "X", "XI"
  ];

  noStroke();
  fill(233, 213, 170);
  textSize(16);
  textFont("Georgia");
  textAlign(CENTER, CENTER);

  for (let i = 0; i < 12; i++) {
    let angle = i * 30 - 90;
    let x = cos(angle) * 180;
    let y = sin(angle) * 180;

    text(roman[i], x, y);
  }

  push();

  stroke(182, 161, 124);

  for (let ticks = 0; ticks < 60; ticks++) {
    if (ticks % 5 == 0) {
      strokeWeight(2);
      line(0, -150, 0, -143);
    } else {
      strokeWeight(1);
      point(0, -150);
    }

    rotate(6);
  }

  pop();
  
  drawMarker(hAngle, 155, 9, 213, 161, 132);
  drawMarker(mAngle, 162, 7, 126, 175, 219);
  drawMarker(sAngle, 168, 5, 214, 219, 233);

  push();
  rotate(hAngle);

  glowingSphere(0, -h, 32, 213, 161, 132);

  noFill();
  stroke(232, 201, 165);
  strokeWeight(2.5);
  ellipse(0, -h, 52, 12);

  pop();

  push();
  rotate(mAngle);

  glowingSphere(0, -m, 22, 126, 175, 219);

  noStroke();
  fill(146, 184, 164);
  ellipse(-3, -m - 3, 10, 8);
  ellipse(4, -m + 5, 8, 6);

  pop();

  push();
  rotate(sAngle);

  glowingSphere(0, -s, 10, 214, 219, 233);

  pop();

  let pulse = map(
    sin(millis() * 0.09),
    -1, 1, 60, 68
  );

  noStroke();
  fill(249, 206, 119, 25);
  circle(0, 0, pulse);

  glowingSphere(0, 0, 50, 249, 206, 119);

  noStroke();
  fill(233, 213, 170);
  textSize(12);
  textFont("Georgia");
  textAlign(CENTER, CENTER);

  text(
    nf(now.getHours(), 2) + " : " +
    nf(now.getMinutes(), 2) + " : " +
    nf(now.getSeconds(), 2),
    0, 60
  );
}

function drawOrbit(radius, r, g, b) {
  push();

  noFill();
  stroke(r, g, b, 90);
  strokeWeight(0.8);

  drawingContext.setLineDash([4, 6]);

  circle(0, 0, radius * 2);

  drawingContext.setLineDash([]);

  pop();
}

function drawMarker(angle, radius, size, r, g, b) {
  push();

  rotate(angle);

  glowingSphere(0, -radius, size, r, g, b, 5);

  pop();
}

function glowingSphere(x, y, size, r, g, b, glow = 0) {
  push();

  noStroke();

  drawingContext.shadowBlur = glow;
  drawingContext.shadowColor =
    color(r, g, b).toString();

  let radius = size / 2;

  let gradient = drawingContext.createRadialGradient(
    x - radius * 0.3,
    y - radius * 0.35,
    0,
    x,
    y,
    radius
  );

  gradient.addColorStop(
    0, "rgb(255, 240, 215)"
  );

  gradient.addColorStop(
    0.5, `rgb(${r}, ${g}, ${b})`
  );

  gradient.addColorStop(
    1, `rgb(${r}, ${g}, ${b})`
  );

  drawingContext.fillStyle = gradient;
  drawingContext.beginPath();

  drawingContext.arc(
    x, y, radius, 0, Math.PI * 2
  );

  drawingContext.fill();

  pop();
}

window.addEventListener('message',({source,data})=>{
  if(source!==parent)return;
  if(data==='pause')noLoop();
  if(data==='resume')loop();
});
