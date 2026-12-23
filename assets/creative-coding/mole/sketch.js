let circleX, circleY, circleSize, R, G, B;
let score = 0;
let timeLeft = 15;
let bgColor = 100; 
let gameOver = false;
let timerStarted = false;

function setup() {
  createCanvas(600, 400)
  // Help blind or low-vision users understand your sketch
  describe("Click the shrinking circle to score in 15 seconds.");

  circleSize = 50;

  NewCircle();
  textAlign(CENTER, CENTER);
}

function draw() {
  background(bgColor);

  if(!gameOver){
    fill(R, G, B);
    noStroke();
    ellipse(circleX, circleY, circleSize);

    fill(0);
    textSize(20);
    text("Score : " +  score, width / 2, 30);
    text("Time Left : " + timeLeft + 's', width / 2, 60);
  }
  else{
    fill(0);
    textSize(32);
    text("Game Over!", width / 2, height / 2 - 20);
    textSize(24);
    text("Score : " + score, width / 2, height / 2 + 20);
  }
}

function mousePressed(){
  if(gameOver) return;

  let d = dist(mouseX, mouseY, circleX, circleY);

  if(d < circleSize / 2){
    score ++;
    bgColor += 5;
    circleSize = max(14,circleSize-2);
    R = random(255);
    G = random(255);
    B = random(255);
    NewCircle();
  }

  if(!timerStarted){
    timerStarted = true;
    startCountdown();
  }
}

function NewCircle(){
  circleX = random(50, width - 50);
  circleY = random(100, height - 50);
}

function startCountdown(){
  let timer = setInterval(() => {
    timeLeft --;
    if(timeLeft <= 0){
      clearInterval(timer);
      gameOver = true;
    }
  }, 1000);
}