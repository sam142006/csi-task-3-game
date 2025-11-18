const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let gameOver = false;
let gameWon = false;
let cameraOffset = 0;
const winDistance = 1500;


const ball = {
    x: 50,
  y: 300,
  radius: 15,
  speed: 5,
  jumpPower: 12,
  velocityY: 0,
  isJumping: false,
  color: '#E52521'
};


const platforms = [
  { x: 0, y: 350, width: 200, height: 50 },
  { x: 300, y: 350, width: 150, height: 50 },
  { x: 550, y: 350, width: 200, height: 50 },
  { x: 850, y: 350, width: 150, height: 50 },
  { x: 1100, y: 350, width: 200, height: 50 },
  { x: 500, y: 250, width: 100, height: 20 },
  { x: 750, y: 200, width: 100, height: 20 },
  { x: 1000, y: 280, width: 120, height: 20 },
  { x: 1200, y: 220, width: 100, height: 20 },
  { x: 650, y: 150, width: 80, height: 20 },
  { x: 900, y: 180, width: 80, height: 20 }
];


const deathPits = [
  { x: 200, y: 350, width: 100, height: 50 },
  { x: 450, y: 350, width: 100, height: 50 },
  { x: 750, y: 350, width: 100, height: 50 },
  { x: 1000, y: 350, width: 100, height: 50 }
];


const keys = { right: false, left: false, up: false };

document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') keys.right = true;
  if (e.key === 'ArrowLeft') keys.left = true;
  if (e.key === ' ' || e.key === 'ArrowUp') keys.up = true;
});

document.addEventListener('keyup', e => {
  if (e.key === 'ArrowRight') keys.right = false;
  if (e.key === 'ArrowLeft') keys.left = false;
  if (e.key === ' ' || e.key === 'ArrowUp') keys.up = false;
});


function checkBallPlatformCollision(ball, platform) {
  const closestX = Math.max(platform.x, Math.min(ball.x, platform.x + platform.width));
  const closestY = Math.max(platform.y, Math.min(ball.y, platform.y + platform.height));
  const dx = ball.x - closestX;
  const dy = ball.y - closestY;
  return Math.sqrt(dx * dx + dy * dy) < ball.radius;
}

function isOnPlatform() {
  return platforms.some(platform => {
    const p = { x: platform.x - cameraOffset, y: platform.y, width: platform.width, height: platform.height };
    return checkBallPlatformCollision(ball, p) && ball.velocityY > 0;
  });
}

function isInDeathPit() {
  return deathPits.some(pit => {
    const p = { x: pit.x - cameraOffset, y: pit.y, width: pit.width, height: pit.height };
    return (
      ball.x + ball.radius > p.x &&
      ball.x - ball.radius < p.x + p.width &&
      ball.y + ball.radius > p.y &&
      ball.y - ball.radius < p.y + p.height
    );
  });
}


function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);


  ctx.fillStyle = '#6B8CFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  
  ctx.fillStyle = '#8B4513';
  platforms.forEach(p => {
    const x = p.x - cameraOffset;
    if (x + p.width > 0 && x < canvas.width) {
      ctx.fillRect(x, p.y, p.width, p.height);
      ctx.fillStyle = '#7CFC00';
      ctx.fillRect(x, p.y, p.width, 5);
      ctx.fillStyle = '#8B4513';
    }
  });

 
  ctx.fillStyle = '#000';
  deathPits.forEach(p => {
    const x = p.x - cameraOffset;
    if (x + p.width > 0 && x < canvas.width) {
      ctx.fillRect(x, p.y, p.width, p.height);
    }
  });


  ctx.fillStyle = ball.color;
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
  ctx.fill();

  
  ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
  ctx.beginPath();
  ctx.arc(ball.x - ball.radius / 3, ball.y - ball.radius / 3, ball.radius / 3, 0, Math.PI * 2);
  ctx.fill();

 
  if (gameOver || gameWon) {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = gameWon ? 'gold' : 'white';
    ctx.font = '48px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(gameWon ? 'YOU WON!' : 'GAME OVER', canvas.width / 2, canvas.height / 2);
  }
}


function update() {
  if (gameOver || gameWon) return;

  ball.velocityY += 0.5;
  ball.y += ball.velocityY;

  if (isOnPlatform() && ball.velocityY > 0) {
    ball.velocityY = 0;
    ball.isJumping = false;
    const platform = platforms.find(p => checkBallPlatformCollision(ball, { ...p, x: p.x - cameraOffset }));
    if (platform) ball.y = platform.y - ball.radius;
  }

  if (keys.up && !ball.isJumping) {
    ball.velocityY = -ball.jumpPower;
    ball.isJumping = true;
  }

  if (keys.right) {
    ball.x += ball.speed;
    if (ball.x > canvas.width * 0.7) {
      cameraOffset += ball.speed;
      ball.x = canvas.width * 0.7;
    }
  }

  if (keys.left) {
    ball.x -= ball.speed;
    if (ball.x < 0) ball.x = 0;
    if (ball.x < canvas.width * 0.3 && cameraOffset > 0) {
      cameraOffset -= ball.speed;
      ball.x = canvas.width * 0.3;
    }
  }

  if (isInDeathPit() || ball.y > canvas.height) gameOver = true;
  if (cameraOffset + ball.x >= winDistance) gameWon = true;
}


function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop();