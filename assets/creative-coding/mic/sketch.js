
let forest, baby, adult;
let cocoon, crack, shell;
let butterflies = [];
let butterfly;

// 麥克風與音量分析器
let mic;
let meter;

let gameStarted = false;
let assetsReady = false;

let volume = 0;
let rawVolume = 0;
let energy = 0;
let stage = 0;
let micScale = 1;

let particles = [];
let bornTime = 0;

// =================================
// 可自行調整的參數
// =================================

// 收音門檻：越小越靈敏
let soundThreshold = 0.005;

// 成長速度：越大越快
let growthSpeed = 1.0;

// 成長階段門檻
let adultEnergy = 25;
let cocoonEnergy = 50;
let crackEnergy = 75;
let butterflyEnergy = 100;

// 麥克風圖示大小
let micIconSize = 1.2;

// 麥克風圖示縮放靈敏度
let micSensitivity = 0.02;

// Console 收音測試
let showAudioDebug = false;

// =================================
// 載入圖片與初始化
// =================================

async function setup() {
  createCanvas(windowWidth, windowHeight);

  pixelDensity(1);
  imageMode(CENTER);

  // 載入所有圖片
  forest = await loadImage("forest.PNG");

  baby = await loadImage("baby.PNG");
  adult = await loadImage("adult.PNG");

  cocoon = await loadImage("cocoon.PNG");
  crack = await loadImage("crack.PNG");
  shell = await loadImage("shell.PNG");

  butterflies[0] = await loadImage("pink.PNG");
  butterflies[1] = await loadImage("purple.PNG");
  butterflies[2] = await loadImage("gold.PNG");

  // 使用老師規定的 AudioIn
  mic = new p5.AudioIn();

  // 關閉麥克風聲音回放
  mic.disconnect();

  // 新版 p5.sound 音量分析
  meter = new p5.Amplitude();

  // 將麥克風連接到音量分析器
  mic.connect(meter);

  // 建立森林魔法粒子
  for (let i = 0; i < 60; i++) {
    particles.push(new MagicParticle());
  }

  assetsReady = true;

  console.log("Assets ready");
}

// =================================
// 主畫面
// =================================

function draw() {

  if (!assetsReady) return;

  background(0);

  // 森林背景
  drawForest();

  // 更新收音
  updateMicrophone();

  // 更新成長階段
  updateStage();

  // 森林魔法粒子
  for (let p of particles) {
    p.update();
    p.display();
  }

  // 角色動畫
  drawCharacter();

  // 開始前顯示 START
  if (!gameStarted) {
    drawStartButton();
  }

  // 開始後顯示麥克風
  else {
    drawMicIcon();
  }
}

// =================================
// 麥克風收音與能量累積
// =================================

function updateMicrophone() {

  if (!gameStarted) return;

  // 新版正確的音量讀取方式
  rawVolume = meter.getLevel();

  // 平滑音量變化
  volume = lerp(
    volume,
    rawVolume,
    0.2
  );

  // 有聲音才累積能量
  if (
    volume > soundThreshold &&
    stage < 4
  ) {

    let power = constrain(
      (volume - soundThreshold) * 12,
      0,
      2
    );

    energy += power *
      growthSpeed *
      min(deltaTime / 16.67, 3);
  }

  energy = constrain(
    energy,
    0,
    butterflyEnergy
  );

  // 測試資訊只顯示在 Console
  if (showAudioDebug  && frameCount % 60 === 0) {

    console.log(
      "音量：", rawVolume,
      "能量：", energy,
      "階段：", stage
    );
  }
}

// =================================
// 森林背景
// =================================

function drawForest() {

  let s = max(
    width / forest.width,
    height / forest.height
  );

  image(
    forest,
    width / 2,
    height / 2,
    forest.width * s,
    forest.height * s
  );
}

// =================================
// 生命成長階段
// =================================

function updateStage() {

  if (energy < adultEnergy) {

    stage = 0;

  } else if (energy < cocoonEnergy) {

    stage = 1;

  } else if (energy < crackEnergy) {

    stage = 2;

  } else if (energy < butterflyEnergy) {

    stage = 3;

  } else {

    // 只在破蛹當下隨機選擇蝴蝶
    if (stage !== 4) {

      butterfly = random(butterflies);
      bornTime = millis();

      console.log("Butterfly born");
    }

    stage = 4;
  }
}

// =================================
// 角色動畫
// =================================

function drawCharacter() {

  let t = millis() * 0.001;

  let x = width * 0.5;
  let y = height * 0.68;

  let base = min(
    width,
    height * 1.78
  );

  // 呼吸動畫
  let breath =
    1 + sin(t * 2.5) * 0.025;

  // 角色對聲音的反應
  let reaction =
    1 + constrain(volume * 2, 0, 0.15);

  push();

  // ---------------------------------
  // 01 幼年毛毛蟲
  // ---------------------------------

  if (stage === 0) {

    let s = map(
      energy,
      0,
      adultEnergy,
      0.35,
      0.45
    );

    translate(
      x,
      y + sin(t * 3) * 4
    );

    drawSprite(
      baby,
      0,
      0,
      base * s * breath * reaction
    );
  }

  // ---------------------------------
  // 02 成年毛毛蟲
  // ---------------------------------

  else if (stage === 1) {

    let s = map(
      energy,
      adultEnergy,
      cocoonEnergy,
      0.45,
      0.60
    );

    translate(
      x,
      y + sin(t * 3) * 5
    );

    drawSprite(
      adult,
      0,
      0,
      base * s * breath * reaction
    );
  }

  // ---------------------------------
  // 03 完整的蛹
  // ---------------------------------

  else if (stage === 2) {

    translate(
      x,
      height * 0.45
    );

    // 隨聲音輕微晃動
    rotate(
      sin(t * 3) *
      (0.025 + volume * 0.8)
    );

    // 蛹周圍光暈
    drawGlow(
      0,
      0,
      height * 0.4
    );

    drawSprite(
      cocoon,
      0,
      0,
      height * 0.32 * breath
    );
  }

  // ---------------------------------
  // 04 裂開的蛹
  // ---------------------------------

  else if (stage === 3) {

    translate(
      x,
      height * 0.45
    );

    // 聲音越大，蛹晃動越明顯
    let shake = constrain(
      volume * 100,
      0,
      10
    );

    translate(
      random(-shake, shake),
      random(-shake, shake)
    );

    // 加強光暈
    drawGlow(
      0,
      0,
      height * 0.55
    );

    drawSprite(
      crack,
      0,
      0,
      height * 0.32
    );
  }

  // ---------------------------------
  // 05 破蛹成蝶
  // ---------------------------------

  else if (stage === 4) {

    // 保留破蛹後的空殼
    drawSprite(
      shell,
      x,
      height * 0.45,
      height * 0.32
    );

    let flyTime =
      (millis() - bornTime) / 1000;

    // 蝴蝶逐漸飛離蛹
    let progress = constrain(
      flyTime / 3,
      0,
      1
    );

    // 左右飛舞
    let bx = x +
      sin(flyTime * 0.8) *
      width * 0.28 *
      progress;

    // 上下飛舞
    let by = lerp(
      height * 0.45,
      height * 0.28,
      progress
    ) +
      sin(flyTime * 1.6) *
      height * 0.06 *
      progress;

    translate(bx, by);

    // 飛舞時輕微旋轉
    rotate(
      sin(flyTime * 2) * 0.12
    );

    // 模擬翅膀拍動
    let flap =
      0.65 +
      abs(sin(flyTime * 9)) * 0.35;

    scale(flap, 1);

    // 蝴蝶光暈
    drawGlow(
      0,
      0,
      height * 0.4
    );

    drawSprite(
      butterfly,
      0,
      0,
      base * 0.40
    );
  }

  pop();
}

// =================================
// 保持圖片原始比例
// =================================

function drawSprite(img, x, y, w) {

  if (!img) return;

  let h = w * img.height / img.width;

  image(img, x, y, w, h);
}

// =================================
// 金色魔法光暈
// =================================

function drawGlow(x, y, size) {

  push();

  noStroke();

  for (let i = 15; i > 0; i--) {

    fill(
      255,
      220,
      120,
      5 + volume * 50
    );

    circle(
      x,
      y,
      size * i / 15
    );
  }

  pop();
}

// =================================
// 森林魔法粒子
// =================================

class MagicParticle {

  constructor() {

    this.reset();
    this.y = random(height);
  }

  reset() {

    this.x = random(width);

    this.y =
      height + random(20, 100);

    this.size = random(2, 6);
    this.speed = random(0.3, 1.2);
    this.offset = random(TWO_PI);

    // 金色、粉色、紫色粒子
    this.col = random([
      [255, 220, 130],
      [255, 160, 210],
      [210, 170, 255]
    ]);
  }

  update() {

    // 聲音越大，粒子飄動越快
    this.y -=
      this.speed + volume * 30;

    this.x += sin(
      millis() * 0.001 +
      this.offset
    ) * 0.5;

    if (this.y < -20) {
      this.reset();
    }
  }

  display() {

    // 粒子閃爍
    let particleOpacity = map(
      sin(
        millis() * 0.003 +
        this.offset
      ),
      -1,
      1,
      40,
      200
    );

    noStroke();

    // 外圍光暈
    fill(
      ...this.col,
      particleOpacity * 0.15
    );

    circle(
      this.x,
      this.y,
      this.size * 4
    );

    // 粒子本體
    fill(
      ...this.col,
      particleOpacity
    );

    circle(
      this.x,
      this.y,
      this.size
    );
  }
}

// =================================
// START 按鈕
// =================================

function drawStartButton() {

  push();

  let x = width / 2;
  let y = height * 0.45;

  rectMode(CENTER);

  noStroke();

  // 按鈕光暈
  for (let i = 8; i > 0; i--) {

    fill(255, 220, 150, 8);

    rect(
      x,
      y,
      150 + i * 5,
      48 + i * 5,
      30
    );
  }

  // 半透明按鈕底部
  fill(65, 45, 25, 150);

  stroke(255, 235, 190);
  strokeWeight(1.5);

  rect(
    x,
    y,
    150,
    48,
    24
  );

  // 唯一保留的文字
  noStroke();

  fill(255, 245, 220);

  textAlign(CENTER, CENTER);
  textSize(19);

  text("START", x, y);

  pop();
}

// =================================
// 左上角動態麥克風
// =================================

function drawMicIcon() {

  push();

  // 圖示位置
  translate(70, 70);

  // 聲音大小對應縮放倍率
  let targetScale = map(
    constrain(
      volume,
      0,
      micSensitivity
    ),
    0,
    micSensitivity,
    1,
    1.8
  );

  // 平滑縮放
  micScale = lerp(
    micScale,
    targetScale,
    0.2
  );

  scale(micScale * micIconSize);

  // 金色外圍光暈
  noStroke();

  for (let i = 8; i > 0; i--) {

    fill(
      255,
      220,
      140,
      7 + volume * 50
    );

    circle(
      0,
      0,
      38 + i * 4
    );
  }

  // 半透明圓形底部
  fill(50, 35, 20, 65);

  stroke(255, 235, 190, 130);
  strokeWeight(1);

  circle(0, 0, 40);

  // 麥克風本體
  rectMode(CENTER);

  noStroke();

  fill(255, 245, 220);

  rect(
    0,
    -5,
    9,
    17,
    5
  );

  // 麥克風支架
  noFill();

  stroke(255, 245, 220);
  strokeWeight(2);
  strokeCap(ROUND);

  arc(
    0,
    0,
    17,
    17,
    0,
    PI
  );

  line(0, 8, 0, 13);
  line(-5, 13, 5, 13);

  pop();
}

// =================================
// 開始遊戲
// 使用剛剛測試成功的收音方式
// =================================

function startExperience() {

  if (!assetsReady || gameStarted) return;

  // 啟動音訊
  userStartAudio();

  // 啟動 AudioIn
  mic.start();

  // START 消失
  gameStarted = true;

  console.log("Game started");
}

// =================================
// 滑鼠點擊開始
// =================================

function mousePressed() {

  startExperience();
}

// =================================
// iPad 觸控開始
// =================================

function touchStarted() {

  startExperience();

  return false;
}

// =================================
// 鍵盤控制
// =================================

function keyPressed() {

  // 空白鍵開始
  if (key === " ") {

    startExperience();

    return false;
  }

  // R 鍵重新養成
  if (key === "r" || key === "R") {

    energy = 0;
    stage = 0;
    bornTime = 0;

    volume = 0;
    rawVolume = 0;
    micScale = 1;

    butterfly = null;
  }
}

// =================================
// 視窗尺寸調整
// =================================

function windowResized() {

  resizeCanvas(
    windowWidth,
    windowHeight
  );
}
