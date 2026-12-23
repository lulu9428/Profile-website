function setup() {
  createCanvas(400, 400);
  // Help blind or low-vision users understand your sketch
  describe("A 400 by 400 pixel gray canvas.");
}

function draw() {
  background(255);

  fill(255, 220 - mouseY, 200 - mouseX);
  ellipse(200, 200, 200);

  let L = dist(mouseX, mouseY, 170, 180);
  let R = dist(mouseX, mouseY, 230, 180);
  let LeftEye = map(L, 0 ,280, 40, 10);
  let RightEye = map(R, 0 ,280, 40, 10);
  fill(0);
  ellipse(170, 180, LeftEye);
  ellipse(230, 180, RightEye);

  let angleL = atan2(mouseY - 180, mouseX - 170);
  let angleR = atan2(mouseY - 180, mouseX - 230);
  
  let moveL = LeftEye * 0.3;
  let moveR = RightEye * 0.3;
  
  fill(255);
  noStroke();
  
  ellipse(
    170 + cos(angleL) * moveL,
    180 + sin(angleL) * moveL,
    LeftEye * 0.3
  );
  
  ellipse(
    230 + cos(angleR) * moveR,
    180 + sin(angleR) * moveR,
    RightEye * 0.3
  );

  noFill();
  stroke(0);
  strokeWeight(3);

  if(mouseIsPressed){
    arc(200, 220, 80, 40, PI, 0);
  }else{
    arc(200, 220, 80, 40, 0, PI);
  }
}