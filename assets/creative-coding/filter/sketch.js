let img, filterSelect;
async function setup() {
  createCanvas(400, 300);
  img = await loadImage('IMG_0585.jpeg');

  filterSelect = createSelect();
  noLoop();
  filterSelect.changed(() => redraw());
  filterSelect.position(10, 10);
  filterSelect.option('原圖');
  filterSelect.option('灰階');
  filterSelect.option('負片');
  filterSelect.option('黑白');
  filterSelect.option('模糊');
}

function draw() {
  background(220);

  image(img, 0, 0, width, height);

  let selected = filterSelect.value();

  if(selected == '灰階'){
    filter(GRAY);
  }
  if(selected == '負片'){
    filter(INVERT);
  }
  if(selected == '黑白'){
    filter(THRESHOLD);
  }
  if(selected == '模糊'){
    filter(BLUR);
  }
}