let cols = 32;
let rows = 32;
let letters = [];
let margin;
let cellSize;

function setup() {
  createCanvas(800, 800);

  margin = width * 0.05;
  cellSize = (width - 2 * margin) / cols;

  // generate row labels: A, B, ..., Z, AA, AB, ...
  for (let j = 0; j < rows; j++) {
    letters.push(numberToLetters(j));
  }

  noLoop();
}

function draw() {
  background(255, 0);
  drawGrid();
  drawLabels();
}

function drawGrid() {
  stroke(0);
  strokeWeight(cellSize * 0.05);
  noFill();

  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      rect(margin + i * cellSize, margin + j * cellSize, cellSize, cellSize);
    }
  }
}

function drawLabels() {
  fill(0);
  noStroke();
  textSize(cellSize / 2);
  textAlign(CENTER, CENTER);

  // letters along left edge
  for (let j = 0; j < rows; j++) {
    text(
      letters[j],
      margin - cellSize * 0.5,
      margin + j * cellSize + cellSize / 2
    );
  }

  // numbers along top edge
  for (let i = 0; i < cols; i++) {
    text(i + 1, margin + i * cellSize + cellSize / 2, margin - cellSize * 0.5);
  }
}

// convert number to letters: 0->A, 25->Z, 26->AA, 27->AB...
function numberToLetters(num) {
  let s = "";
  num += 1; // make 1-based
  while (num > 0) {
    let rem = (num - 1) % 26;
    s = String.fromCharCode(65 + rem) + s;
    num = Math.floor((num - 1) / 26);
  }
  return s;
}
