const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let gameOver = false;
let gameWon = false;
let cameraOffset = 0;
const winDistance = 400;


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


