const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let snake, food, score, d, game, speed;
let record = localStorage.getItem("snakeRecord") || 0;

document.getElementById("record").innerText = "Recorde: " + record;

function startGame() {
  document.getElementById("menu").style.display = "none";
  document.querySelector(".hud").style.display = "flex";
  canvas.style.display = "block";

  snake = [{ x: 9 * 20, y: 10 * 20 }];
  food = randomFood();
  score = 0;
  d = null;
  speed = 150;

  document.getElementById("score").innerText = "Pontuação: " + score;

  document.addEventListener("keydown", direction);
  game = setInterval(draw, speed);
}

function restartGame() {
  document.getElementById("gameOver").style.display = "none";
  startGame();
}

function direction(event) {
  if (event.key === "ArrowLeft" && d !== "RIGHT") d = "LEFT";
  else if (event.key === "ArrowUp" && d !== "DOWN") d = "UP";
  else if (event.key === "ArrowRight" && d !== "LEFT") d = "RIGHT";
  else if (event.key === "ArrowDown" && d !== "UP") d = "DOWN";
}

function randomFood() {
  return {
    x: Math.floor(Math.random() * 19 + 1) * 20,
    y: Math.floor(Math.random() * 19 + 1) * 20
  };
}

function draw() {
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // desenhar cobra
  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? "lime" : "white";
    ctx.fillRect(snake[i].x, snake[i].y, 20, 20);
  }

  // desenhar comida
  ctx.fillStyle = "red";
  ctx.beginPath();
  ctx.arc(food.x + 10, food.y + 10, 10, 0, Math.PI * 2);
  ctx.fill();

  // posição da cabeça
  let snakeX = snake[0].x;
  let snakeY = snake[0].y;

  if (d === "LEFT") snakeX -= 20;
  if (d === "UP") snakeY -= 20;
  if (d === "RIGHT") snakeX += 20;
  if (d === "DOWN") snakeY += 20;

  // comer comida
  if (snakeX === food.x && snakeY === food.y) {
    score++;
    document.getElementById("score").innerText = "Pontuação: " + score;
    food = randomFood();

    // aumentar velocidade conforme cresce
    clearInterval(game);
    speed = Math.max(60, speed - 5);
    game = setInterval(draw, speed);

  } else {
    snake.pop();
  }

  const newHead = { x: snakeX, y: snakeY };

  // colisão
  if (
    snakeX < 0 || snakeY < 0 ||
    snakeX >= canvas.width || snakeY >= canvas.height ||
    collision(newHead, snake)
  ) {
    clearInterval(game);
    gameOver();
  }

  snake.unshift(newHead);
}

function collision(head, array) {
  return array.some(part => head.x === part.x && head.y === part.y);
}

function gameOver() {
  document.getElementById("finalScore").innerText = "Pontuação: " + score;

  if (score > record) {
    record = score;
    localStorage.setItem("snakeRecord", record);
  }
  document.getElementById("record").innerText = "Recorde: " + record;

  document.getElementById("gameOver").style.display = "block";
}
