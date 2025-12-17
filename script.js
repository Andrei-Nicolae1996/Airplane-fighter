const airplane = document.getElementById("airplane");
const gameArea = document.getElementById("gameArea");
const scoreDisplay = document.getElementById("score");
const gameOverDisplay = document.getElementById("gameOver");
const finalScore = document.getElementById("finalScore");

let airplaneX = window.innerWidth / 2 - 20;
let bullets = [];
let enemies = [];
let gameRunning = true;
let score = 0;

// Scor pe bază de timp
let startTime = Date.now();

function updateScore() {
  score = Math.floor((Date.now() - startTime) / 1000);
  scoreDisplay.textContent = "Scor: " + score;
}

function moveAirplane(direction) {
  if (!gameRunning) return;
  const step = 20;
  if (direction === "left") {
    airplaneX = Math.max(0, airplaneX - step);
  } else if (direction === "right") {
    airplaneX = Math.min(window.innerWidth - 40, airplaneX + step);
  }
  airplane.style.left = airplaneX + "px";
}

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") moveAirplane("left");
  if (e.key === "ArrowRight") moveAirplane("right");
  if (e.key === " ") shoot();
});

function shoot() {
  const bullet = document.createElement("div");
  bullet.classList.add("bullet");
  bullet.style.left = airplaneX + 17 + "px";
  bullet.style.bottom = "60px";
  gameArea.appendChild(bullet);
  bullets.push(bullet);
}

function createEnemy() {
  if (!gameRunning) return;
  const enemy = document.createElement("div");
  enemy.classList.add("enemy");
  enemy.style.left = Math.random() * (window.innerWidth - 30) + "px";
  enemy.style.top = "0px";
  gameArea.appendChild(enemy);
  enemies.push(enemy);
}

function detectCollision(a, b) {
  const aRect = a.getBoundingClientRect();
  const bRect = b.getBoundingClientRect();

  return !(
    aRect.bottom < bRect.top ||
    aRect.top > bRect.bottom ||
    aRect.right < bRect.left ||
    aRect.left > bRect.right
  );
}

function endGame() {
  gameRunning = false;
  gameOverDisplay.classList.remove("hidden");
  finalScore.textContent = score;
  enemies.forEach(e => e.remove());
  bullets.forEach(b => b.remove());
}

function gameLoop() {
  if (!gameRunning) return;

  updateScore();

  // Mișcare proiectile
  bullets.forEach((bullet, i) => {
    const currentBottom = parseInt(bullet.style.bottom);
    bullet.style.bottom = currentBottom + 10 + "px";
    if (currentBottom > window.innerHeight) {
      bullet.remove();
      bullets.splice(i, 1);
    }
  });

  // Mișcare inamici
  enemies.forEach((enemy, i) => {
    const currentTop = parseInt(enemy.style.top);
    enemy.style.top = currentTop + 5 + "px";

    // Coliziune cu avionul
    if (detectCollision(enemy, airplane)) {
      endGame();
    }

    // Coliziune cu glonț
    bullets.forEach((bullet, j) => {
      if (detectCollision(enemy, bullet)) {
        enemy.remove();
        bullet.remove();
        enemies.splice(i, 1);
        bullets.splice(j, 1);
        score += 1; // scor pe obiect distrus
      }
    });

    if (currentTop > window.innerHeight) {
      enemy.remove();
      enemies.splice(i, 1);
    }
  });

  requestAnimationFrame(gameLoop);
}

// Generează inamic la intervale
setInterval(() => {
  if (gameRunning) createEnemy();
}, 1000);

// Pornește jocul
gameLoop();